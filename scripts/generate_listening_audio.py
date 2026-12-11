import asyncio
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SETS_JSON = ROOT / "src" / "data" / "listeningSets.json"
OUT_AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST_TS = ROOT / "src" / "data" / "audioManifest.ts"

# Authentic CET-4 multi-speaker neural voice cast
VOICE_MAP = {
    "Announcer": ("en-US-AriaNeural", "-6%"),
    "News Anchor UK": ("en-GB-RyanNeural", "-4%"),
    "News Anchor US": ("en-US-ChristopherNeural", "-4%"),
    "Woman US": ("en-US-JennyNeural", "-4%"),
    "Man US": ("en-US-GuyNeural", "-4%"),
    "Woman UK": ("en-GB-SoniaNeural", "-4%"),
    "Man UK": ("en-GB-RyanNeural", "-4%"),
    "Narrator US": ("en-US-AndrewNeural", "-6%"),
    "Narrator UK": ("en-GB-SoniaNeural", "-6%"),
}

FFMPEG = shutil.which("ffmpeg") or "ffmpeg"
FFPROBE = shutil.which("ffprobe") or "ffprobe"


async def synth_clip(text: str, speaker: str, out_path: Path) -> None:
    voice, rate = VOICE_MAP.get(speaker, ("en-US-AriaNeural", "-5%"))
    last_err: Exception | None = None
    for attempt in range(1, 7):
        try:
            communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            await communicate.save(str(out_path))
            return
        except Exception as err:
            last_err = err
            wait = attempt * 2.0
            print(f"  [retry {attempt}/6] {speaker} failed ({type(err).__name__}), waiting {wait}s...", flush=True)
            await asyncio.sleep(wait)
    assert last_err is not None
    raise last_err


def get_duration(path: Path) -> float:
    cmd = [FFMPEG, "-i", str(path)]
    res = subprocess.run(cmd, capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", res.stderr)
    if not m:
        raise RuntimeError(f"Could not read duration for {path}: {res.stderr[-200:]}")
    hours, mins, secs = float(m.group(1)), float(m.group(2)), float(m.group(3))
    return hours * 3600 + mins * 60 + secs


def make_silence(duration_sec: float, out_path: Path) -> None:
    cmd = [
        FFMPEG,
        "-y",
        "-f",
        "lavfi",
        "-i",
        "anullsrc=r=24000:cl=mono",
        "-t",
        f"{duration_sec:.2f}",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "96k",
        str(out_path),
    ]
    subprocess.run(cmd, capture_output=True, check=True)


def normalize_clip(in_path: Path, out_path: Path) -> None:
    cmd = [
        FFMPEG,
        "-y",
        "-i",
        str(in_path),
        "-ar",
        "24000",
        "-ac",
        "1",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "96k",
        str(out_path),
    ]
    subprocess.run(cmd, capture_output=True, check=True)


async def build_set(item: dict, tmp_dir: Path) -> dict:
    set_id = item["id"]
    print(f"Synthesizing {set_id} ({item['title']})...", flush=True)
    work_dir = tmp_dir / set_id
    work_dir.mkdir(parents=True, exist_ok=True)

    sil_short = work_dir / "sil_short.mp3"
    sil_mid = work_dir / "sil_mid.mp3"
    sil_q = work_dir / "sil_q.mp3"
    make_silence(0.55, sil_short)
    make_silence(1.15, sil_mid)
    make_silence(2.20, sil_q)

    d_short = get_duration(sil_short)
    d_mid = get_duration(sil_mid)
    d_q = get_duration(sil_q)

    concat_list: list[Path] = []
    cursor = 0.0
    line_timings: dict[int, dict[str, float]] = {}
    question_timings: dict[int, dict[str, float]] = {}

    # 1. Intro announcement
    intro_raw = work_dir / "intro_raw.mp3"
    intro_norm = work_dir / "intro.mp3"
    await synth_clip(item["introAnnouncement"], "Announcer", intro_raw)
    normalize_clip(intro_raw, intro_norm)
    d_intro = get_duration(intro_norm)
    concat_list.extend([intro_norm, sil_mid])
    cursor += d_intro + d_mid

    # 2. Transcript lines
    for line in item["transcript"]:
        lid = int(line["id"])
        raw = work_dir / f"line_{lid}_raw.mp3"
        norm = work_dir / f"line_{lid}.mp3"
        await synth_clip(line["text"], line["speaker"], raw)
        normalize_clip(raw, norm)
        dur = get_duration(norm)
        start = round(cursor, 2)
        end = round(cursor + dur, 2)
        line_timings[lid] = {"start": start, "end": end}
        concat_list.extend([norm, sil_short])
        cursor += dur + d_short

    # Pause before spoken questions
    concat_list.append(sil_mid)
    cursor += d_mid

    # 3. Spoken questions
    for q in item["questions"]:
        qid = int(q["id"])
        raw = work_dir / f"q_{qid}_raw.mp3"
        norm = work_dir / f"q_{qid}.mp3"
        q_prompt = f"Question {qid}. {q['questionText']}"
        await synth_clip(q_prompt, "Announcer", raw)
        normalize_clip(raw, norm)
        dur = get_duration(norm)
        start = round(cursor, 2)
        end = round(cursor + dur, 2)
        question_timings[qid] = {"start": start, "end": end}
        concat_list.extend([norm, sil_q])
        cursor += dur + d_q

    # Concat all clips into public/audio/<set_id>.mp3
    filelist = work_dir / "concat.txt"
    with filelist.open("w", encoding="utf-8") as f:
        for p in concat_list:
            safe_path = p.as_posix().replace("'", "'\\''")
            f.write(f"file '{safe_path}'\n")

    OUT_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    final_mp3 = OUT_AUDIO_DIR / f"{set_id}.mp3"
    cmd = [
        FFMPEG,
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        str(filelist),
        "-c:a",
        "libmp3lame",
        "-b:a",
        "128k",
        str(final_mp3),
    ]
    subprocess.run(cmd, capture_output=True, check=True)
    total_dur = round(get_duration(final_mp3), 2)
    print(f"  -> {final_mp3.name} ({total_dur}s, {final_mp3.stat().st_size // 1024} KB)", flush=True)

    return {
        "audioUrl": f"/audio/{set_id}.mp3",
        "totalDuration": total_dur,
        "lineTimings": line_timings,
        "questionTimings": question_timings,
    }


def load_existing_manifest() -> dict[str, dict]:
    if not MANIFEST_TS.exists():
        return {}
    text = MANIFEST_TS.read_text(encoding="utf-8")
    m = re.search(r"AUDIO_MANIFEST[^=]*=\s*(\{[\s\S]*\})\s*;", text)
    if not m:
        return {}
    try:
        data = json.loads(m.group(1))
        return data if isinstance(data, dict) else {}
    except json.JSONDecodeError:
        return {}


def is_cached_set_valid(set_id: str, item: dict, existing: dict[str, dict]) -> bool:
    meta = existing.get(set_id)
    if not isinstance(meta, dict):
        return False
    mp3_path = OUT_AUDIO_DIR / f"{set_id}.mp3"
    if not mp3_path.exists() or mp3_path.stat().st_size == 0:
        return False
    line_timings = meta.get("lineTimings")
    question_timings = meta.get("questionTimings")
    if not isinstance(line_timings, dict) or not isinstance(question_timings, dict):
        return False
    expected_lines = {str(int(l["id"])) for l in item["transcript"]}
    expected_questions = {str(int(q["id"])) for q in item["questions"]}
    if set(map(str, line_timings.keys())) != expected_lines:
        return False
    if set(map(str, question_timings.keys())) != expected_questions:
        return False
    return True


def write_manifest(manifest: dict[str, dict]) -> None:
    ts_content = (
        "// Auto-generated by scripts/generate_listening_audio.py\n"
        "export interface AudioTimeRange {\n"
        "  start: number;\n"
        "  end: number;\n"
        "}\n\n"
        "export interface ListeningAudioMeta {\n"
        "  audioUrl: string;\n"
        "  totalDuration: number;\n"
        "  lineTimings: Record<number, AudioTimeRange>;\n"
        "  questionTimings: Record<number, AudioTimeRange>;\n"
        "}\n\n"
        f"export const AUDIO_MANIFEST: Record<string, ListeningAudioMeta> = {json.dumps(manifest, indent=2)};\n"
    )
    MANIFEST_TS.write_text(ts_content, encoding="utf-8")


async def main() -> None:
    sets = json.loads(SETS_JSON.read_text(encoding="utf-8"))
    existing = load_existing_manifest()
    manifest: dict[str, dict] = {}
    with tempfile.TemporaryDirectory(prefix="cet4_tts_") as tmp:
        tmp_path = Path(tmp)
        for item in sets:
            set_id = item["id"]
            if is_cached_set_valid(set_id, item, existing):
                mp3_path = OUT_AUDIO_DIR / f"{set_id}.mp3"
                print(
                    f"Skipping {set_id} (cached: {mp3_path.stat().st_size // 1024} KB)",
                    flush=True,
                )
                manifest[set_id] = existing[set_id]
            else:
                manifest[set_id] = await build_set(item, tmp_path)
                # Persist incrementally so completed sets are cached on retry
                merged = {**existing, **manifest}
                write_manifest(merged)

    write_manifest(manifest)
    print(f"Wrote manifest to {MANIFEST_TS}")


if __name__ == "__main__":
    asyncio.run(main())

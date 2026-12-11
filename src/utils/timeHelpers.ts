export function formatCountdown(targetIso: string, nowMs: number): { label: string; urgent: boolean } {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { label: '时间未设', urgent: false };
  }
  const diffSec = Math.floor((targetMs - nowMs) / 1000);
  if (diffSec <= 0) {
    return { label: '已到开考时间', urgent: true };
  }
  const hours = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    label: `${pad(hours)}:${pad(mins)}:${pad(secs)}`,
    urgent: hours < 24,
  };
}

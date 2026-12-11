import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const PROGRESS_FILE = path.join(DATA_DIR, 'user-progress.json');
const PORT = Number(process.env.PORT || 5174);
const MAX_BODY_BYTES = 1024 * 1024; // 1MB guard

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

function loadProgress() {
  try {
    if (!fs.existsSync(PROGRESS_FILE)) return {};
    return JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf-8'));
  } catch {
    return {};
  }
}

/**
 * Atomic write (temp file + rename) prevents JSON corruption on crash or power loss.
 */
function saveProgressAtomic(data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${PROGRESS_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpFile, PROGRESS_FILE);
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  const url = req.url || '/';

  if (req.method === 'GET' && url === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'cet4-sprint-local-api', port: PORT, atomicWrite: true });
    return;
  }

  if (req.method === 'GET' && url === '/api/progress') {
    sendJson(res, 200, { ok: true, data: loadProgress() });
    return;
  }

  if (req.method === 'POST' && url === '/api/progress') {
    try {
      const raw = await readBody(req);
      const parsed = JSON.parse(raw || '{}');
      const current = loadProgress();
      const merged = { ...current, ...parsed, updatedAt: new Date().toISOString() };
      saveProgressAtomic(merged);
      sendJson(res, 200, { ok: true, updatedAt: merged.updatedAt });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: String(err) });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not Found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[cet4-sprint-api] Atomic local backup server running at http://127.0.0.1:${PORT}`);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    server.close(() => process.exit(0));
  });
}

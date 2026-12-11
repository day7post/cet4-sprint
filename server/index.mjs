import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const PROGRESS_FILE = path.join(DATA_DIR, 'user-progress.json');
const PORT = Number(process.env.PORT || 5174);

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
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

function saveProgress(data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(data, null, 2), 'utf-8');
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
    sendJson(res, 200, { ok: true, service: 'cet4-sprint-local-api', port: PORT });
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
      saveProgress(merged);
      sendJson(res, 200, { ok: true, updatedAt: merged.updatedAt });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: String(err) });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not Found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[cet4-sprint-api] Local progress backup server running at http://127.0.0.1:${PORT}`);
});

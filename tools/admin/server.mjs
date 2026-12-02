import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { sections, images, choices, validateSection } from './schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createAdminServer(root) {
  const ticket = crypto.randomBytes(32).toString('hex');
  const session = crypto.randomBytes(32).toString('hex');
  const maxJson = 2 * 1024 * 1024;
  const maxImage = 20 * 1024 * 1024;
  const maxAudio = 30 * 1024 * 1024;
  let origin;
  const locks = new Map();

  function send(res, status, data, type = 'application/json; charset=utf-8') {
    res.writeHead(status, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'; img-src 'self' blob:; media-src 'self' blob:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
    });
    res.end(type.startsWith('application/json') ? JSON.stringify(data) : data);
  }

  function projectPath(file) {
    return path.join(root, ...file.split('/'));
  }

  function revision(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  async function body(req, limit) {
    let length = 0;
    const chunks = [];
    for await (const chunk of req) {
      length += chunk.length;
      if (length <= limit) chunks.push(chunk);
    }
    if (length > limit) throw new Error('File is too large');
    return Buffer.concat(chunks);
  }

  async function replaceFile(file, data) {
    const temporary = `${file}.${crypto.randomUUID()}.tmp`;
    try {
      await fs.writeFile(temporary, data, { flag: 'wx' });
      await fs.rename(temporary, file);
    } finally {
      await fs.rm(temporary, { force: true });
    }
  }

  async function withFileLock(file, operation) {
    const previous = locks.get(file) || Promise.resolve();
    let release;
    const current = new Promise((resolve) => { release = resolve; });
    locks.set(file, current);
    await previous;
    try {
      return await operation();
    } finally {
      if (locks.get(file) === current) locks.delete(file);
      release();
    }
  }

  async function handle(req, res) {
    if (req.headers.host !== new URL(origin).host) return send(res, 403, { error: 'Invalid host' });
    const url = new URL(req.url, origin);
    const cookieName = `rf_admin_${server.address().port}`;
    if (req.method === 'GET' && url.pathname === '/' && url.searchParams.get('ticket') === ticket) {
      res.writeHead(303, {
        Location: '/',
        'Set-Cookie': `${cookieName}=${session}; HttpOnly; SameSite=Strict; Path=/`,
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
      });
      return res.end();
    }
    const authenticated = (req.headers.cookie || '').split(';').some((part) => part.trim() === `${cookieName}=${session}`);
    if (!authenticated) return send(res, 403, { error: 'Open the admin URL printed in your terminal' });
    if (req.method !== 'GET' && req.headers.origin !== origin) return send(res, 403, { error: 'Invalid request origin' });

    if (req.method === 'GET' && ['/','/admin.js','/admin.css'].includes(url.pathname)) {
      const files = { '/': ['index.html', 'text/html; charset=utf-8'], '/admin.js': ['admin.js', 'text/javascript; charset=utf-8'], '/admin.css': ['admin.css', 'text/css; charset=utf-8'] };
      const [file, type] = files[url.pathname];
      return send(res, 200, await fs.readFile(path.join(__dirname, file)), type);
    }
    if (req.method === 'GET' && url.pathname === '/api/schema') {
      return send(res, 200, {
        sections: Object.fromEntries(Object.entries(sections).map(([id, { label, template }]) => [id, { label, template }])),
        images: Object.fromEntries(Object.entries(images).map(([id, { label, format, kind }]) => [id, { label, format, kind }])),
        choices,
      });
    }
    const match = /^\/api\/(sections|images)\/([a-z]+)$/.exec(url.pathname);
    if (!match) return send(res, 404, { error: 'Not found' });
    const [, kind, id] = match;
    const definition = kind === 'sections' ? sections[id] : images[id];
    if (!definition) return send(res, 404, { error: 'Not found' });
    const file = projectPath(definition.file);
    if (req.method === 'GET') {
      const data = await fs.readFile(file);
      if (kind === 'images') {
        res.setHeader('ETag', `"${revision(data)}"`);
        return send(res, 200, data, definition.kind === 'audio' ? 'audio/mpeg' : `image/${definition.format}`);
      }
      return send(res, 200, { data: JSON.parse(data.toString('utf8')), revision: revision(data) });
    }
    if (req.method !== 'PUT') return send(res, 405, { error: 'Method not allowed' });
    return withFileLock(file, async () => {
      const previous = await fs.readFile(file);
      if (req.headers['if-match'] !== revision(previous)) return send(res, 409, { error: 'This file changed since it was opened. Reload it before saving.' });

      if (kind === 'sections') {
        if (req.headers['content-type'] !== 'application/json') return send(res, 415, { error: 'Expected JSON' });
        const value = JSON.parse((await body(req, maxJson)).toString('utf8'));
        validateSection(id, value);
        const output = Buffer.from(`${JSON.stringify(value, null, 2)}\n`);
        await replaceFile(file, output);
        return send(res, 200, { revision: revision(output) });
      }
      if (definition.kind === 'audio') {
        const audio = await body(req, maxAudio);
        const isMp3 = audio.length > 1024 && (audio.subarray(0, 3).toString('latin1') === 'ID3' || (audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0));
        if (!isMp3) return send(res, 400, { error: 'Please select a valid MP3 file' });
        await replaceFile(file, audio);
        return send(res, 200, { revision: revision(audio) });
      }
      const input = await body(req, maxImage);
      const pipeline = sharp(input, { limitInputPixels: 40000000, failOn: 'error' });
      const metadata = await pipeline.metadata();
      if (metadata.format !== definition.format) return send(res, 400, { error: `Please select a valid ${definition.format.toUpperCase()} image` });
      await pipeline.clone().toBuffer();
      await replaceFile(file, input);
      return send(res, 200, { revision: revision(input) });
    });
  }

  const server = http.createServer((req, res) => {
    handle(req, res).catch((error) => {
      console.error('Admin request failed:', error.message);
      if (!res.headersSent) send(res, 400, { error: error.message });
      else res.destroy(error);
    });
    server.requestTimeout = 30000;
    server.headersTimeout = 10000;
  });
  function start() {
    return new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', () => {
        origin = `http://127.0.0.1:${server.address().port}`;
        resolve(`${origin}/?ticket=${ticket}`);
      });
    });
  }
  return { server, start };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { start } = createAdminServer(path.resolve(__dirname, '../..'));
  start().then((url) => {
    console.log(`Open this private URL on this computer:\n${url}\nKeep this terminal open while editing. Press Ctrl+C to stop.`);
  }).catch((error) => {
    console.error('Unable to start admin:', error.message);
    process.exitCode = 1;
  });
}

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import sharp from 'sharp';
import { createAdminServer } from './server.mjs';
import { sections } from './schema.mjs';

test('local editor protects and validates changes', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'rfweb-admin-test-'));
  const newsFile = path.join(root, 'public', 'news', 'news.json');
  const imageFile = path.join(root, 'public', 'Images', 'logo.png');
  const settingsFile = path.join(root, 'app', 'data', 'settings.json');
  await Promise.all([fs.mkdir(path.dirname(newsFile), { recursive: true }), fs.mkdir(path.dirname(imageFile), { recursive: true }), fs.mkdir(path.dirname(settingsFile), { recursive: true })]);
  const png = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#ff0000' } }).png().toBuffer();
  await Promise.all([
    fs.writeFile(newsFile, '[]\n'),
    fs.writeFile(imageFile, png),
    fs.writeFile(settingsFile, JSON.stringify(sections.settings.template)),
  ]);
  const { server, start } = createAdminServer(root);
  const startUrl = await start();
  t.after(async () => {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await fs.rm(root, { recursive: true, force: true });
  });
  const origin = new URL(startUrl).origin;
  const open = await fetch(startUrl, { redirect: 'manual' });
  const cookie = open.headers.get('set-cookie').split(';')[0];
  const headers = { Cookie: cookie, Origin: origin };
  const sectionUrl = `${origin}/api/sections/news`;

  assert.equal(open.status, 303);
  assert.equal((await fetch(sectionUrl)).status, 403);
  const invalidHost = await new Promise((resolve, reject) => {
    http.get(sectionUrl, { headers: { Cookie: cookie, Host: 'attacker.example' } }, (response) => {
      response.resume();
      resolve(response.statusCode);
    }).on('error', reject);
  });
  assert.equal(invalidHost, 403);
  const initial = await (await fetch(sectionUrl, { headers })).json();
  const entry = { id: 1, category: 'NEWS', date: 'TODAY', title: 'Test', summary: 'Summary', details: 'Details' };
  const save = (data, originHeader = origin, version = initial.revision) => fetch(sectionUrl, {
    method: 'PUT',
    headers: { Cookie: cookie, Origin: originHeader, 'Content-Type': 'application/json', 'If-Match': version },
    body: JSON.stringify(data),
  });
  assert.equal((await save([entry], 'https://attacker.example')).status, 403);
  assert.equal((await save([{ ...entry, category: 'INVALID' }])).status, 400);
  assert.equal((await save([entry])).status, 200);
  assert.deepEqual(JSON.parse(await fs.readFile(newsFile)), [entry]);
  assert.equal((await save([])).status, 409);

  const current = await (await fetch(sectionUrl, { headers })).json();
  const concurrent = await Promise.all([save([], origin, current.revision), save([entry], origin, current.revision)]);
  assert.deepEqual(concurrent.map((response) => response.status).sort(), [200, 409]);

  const settingsUrl = `${origin}/api/sections/settings`;
  const settings = await (await fetch(settingsUrl, { headers })).json();
  const invalid = structuredClone(settings.data);
  invalid.links.discord = 'javascript:alert(1)';
  assert.equal((await fetch(settingsUrl, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json', 'If-Match': settings.revision }, body: JSON.stringify(invalid) })).status, 400);
  invalid.links.discord = null;
  invalid.theme.accent = 'not-a-color';
  assert.equal((await fetch(settingsUrl, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json', 'If-Match': settings.revision }, body: JSON.stringify(invalid) })).status, 400);
  invalid.theme.accent = '#0088ff';
  assert.equal((await fetch(settingsUrl, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json', 'If-Match': settings.revision }, body: JSON.stringify(invalid) })).status, 200);
  assert.equal(JSON.parse(await fs.readFile(settingsFile)).theme.accent, '#0088ff');

  const imageUrl = `${origin}/api/images/logo`;
  const image = await fetch(imageUrl, { headers });
  const imageRevision = image.headers.get('etag').replaceAll('"', '');
  const upload = (bytes) => fetch(imageUrl, { method: 'PUT', headers: { ...headers, 'Content-Type': 'image/png', 'If-Match': imageRevision }, body: bytes });
  assert.equal((await upload(Buffer.from('not an image'))).status, 400);
  const replacement = await sharp({ create: { width: 3, height: 3, channels: 3, background: '#0000ff' } }).png().toBuffer();
  assert.equal((await upload(replacement)).status, 200);
  assert.deepEqual(await fs.readFile(imageFile), replacement);
});

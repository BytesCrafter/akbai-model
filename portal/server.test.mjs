import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGuideServer } from './server.mjs';
import { once } from 'node:events';
test('public guide, assets and fixed route boundary', async (t) => {
  const server = createGuideServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const page = await fetch(origin);
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-security-policy'), /default-src 'none'/);
  assert.match(await page.text(), /AkbAI Model Developer Guide/);
  for (const file of ['/guide.css','/search.js','/index.html']) {
    const response = await fetch(origin + file);
    assert.equal(response.status, 200);
    await response.arrayBuffer();
  }
  const head = await fetch(origin, {method:'HEAD'});
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  for (const path of ['/server.mjs','/package.json','/../README.md','/%2e%2e/README.md','/.env','/constructor']) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 404);
    await response.text();
  }
  const post = await fetch(origin, {method:'POST'});
  assert.equal(post.status,405);
  await post.text();
});

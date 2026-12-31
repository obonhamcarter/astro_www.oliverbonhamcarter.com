import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

test('course pages open with and without trailing slashes', { timeout: 30000 }, async (t) => {
  const socket = createServer();
  socket.listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const { port } = socket.address();
  await new Promise((resolve, reject) => socket.close((error) => error ? reject(error) : resolve()));

  const server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'dev', '--ignore-lock', '--host', '127.0.0.1', '--port', String(port)], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  server.stdout.on('data', (chunk) => { output += chunk; });
  server.stderr.on('data', (chunk) => { output += chunk; });
  t.after(() => server.kill());
  const base = `http://127.0.0.1:${port}`;
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`Astro exited early: ${output}`);
    try {
      if ((await fetch(base)).ok) { ready = true; break; }
    } catch (error) {
      if (error.cause?.code !== 'ECONNREFUSED') throw error;
    }
    await delay(150);
  }
  assert.ok(ready, `Astro did not start: ${output}`);

  for (const [slug, title] of [['datascience/datascience', 'Data Science'], ['datastructures/datastructures', 'Data Structures']]) {
    for (const suffix of ['', '/']) {
      const response = await fetch(`${base}/classes/${slug}${suffix}`);
      assert.equal(response.status, 200, `${slug}${suffix}`);
      assert.match(await response.text(), new RegExp(`<h1[^>]*>${title}</h1>`));
    }
  }
});


const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

let server;

before(async () => {
  server = spawn(process.execPath, ['app.js'], {
    env: { ...process.env, PORT: '3123' }
  });

  for (let i = 0; i < 50; i++) {
    try {
      const response = await fetch('http://127.0.0.1:3123');
      if (response.ok) return;
    } catch {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  throw new Error('Server did not start');
});

after(() => {
  if (server) server.kill();
});

test('GET / returns the correct response', async () => {
  const response = await fetch('http://127.0.0.1:3123');
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /Hello from the Node.js demo app/);
});

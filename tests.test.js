
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const PORT = 3123;
const URL = `http://127.0.0.1:${PORT}`;

let server;
let serverOutput = '';

before(async () => {
  server = spawn(process.execPath, ['app.js'], {
    env: {
      ...process.env,
      PORT: String(PORT)
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  server.stdout.on('data', data => {
    serverOutput += data.toString();
  });

  server.stderr.on('data', data => {
    serverOutput += data.toString();
  });

  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error(
        `Server crashed during startup:\n${serverOutput}`
      );
    }

    try {
      await fetch(URL);
      return;
    } catch {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  throw new Error(
    `Server did not start within 5 seconds.\n${serverOutput}`
  );
});

after(async () => {
  if (server && server.exitCode === null && server.signalCode === null) {
    server.kill();

    await new Promise(resolve => {
      server.once('exit', resolve);
    });
  }
});

test('GET / returns the correct response', async () => {
  const response = await fetch(URL);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /Hello from the Node.js demo app/);
});

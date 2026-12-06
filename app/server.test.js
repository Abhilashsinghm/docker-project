const test = require('node:test');
const assert = require('node:assert/strict');
const { createAppServer } = require('./server');

test('GET /healthz returns 200 ok', async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/healthz`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET /api/info returns service metadata', async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/info`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'nextops-service');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

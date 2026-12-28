const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/server');

test('scores API', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}/api`;
  const post = (body) => fetch(`${url}/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const good = { game: 'snake', nickname: 'Player1', score: 120, submissionId: 'a' };

  assert.strictEqual((await fetch(`${url}/health`)).status, 200);

  const first = await post(good);
  assert.strictEqual(first.status, 201);
  const retry = await post(good);
  assert.strictEqual(retry.status, 200);
  assert.strictEqual((await retry.json()).id, (await first.json()).id);

  await post({ ...good, nickname: 'דני', score: 300, submissionId: 'b' });
  const list = await (await fetch(`${url}/scores?game=snake&limit=10`)).json();
  assert.deepStrictEqual(list.scores, [
    { nickname: 'דני', score: 300 },
    { nickname: 'Player1', score: 120 },
  ]);

  for (const bad of [{ ...good, game: 'x' }, { ...good, score: -1 }, { ...good, score: '5' },
    { ...good, nickname: '' }, { ...good, submissionId: 5 }, '{broken']) {
    assert.strictEqual((await post(bad)).status, 400);
  }
  assert.strictEqual((await fetch(`${url}/scores?game=x`)).status, 400);
});

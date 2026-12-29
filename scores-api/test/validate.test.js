const test = require('node:test');
const assert = require('node:assert');
const { validateScore, validateQuery } = require('../src/validate');

const good = { game: 'snake', nickname: 'Player1', score: 120, submissionId: 'a' };

test('validateScore accepts a valid score', () => {
  assert.deepStrictEqual(validateScore(good).value, good);
});

test('validateScore trims the nickname', () => {
  assert.strictEqual(validateScore({ ...good, nickname: '  Dana  ' }).value.nickname, 'Dana');
});

test('validateScore rejects an unknown game', () => {
  assert.strictEqual(validateScore({ ...good, game: 'tetris' }).error, 'Unknown game');
});

test('validateScore rejects a bad nickname', () => {
  for (const nickname of ['', '   ', '<script>', 'a'.repeat(21), 5]) {
    assert.strictEqual(validateScore({ ...good, nickname }).error, 'Invalid nickname');
  }
});

test('validateScore rejects a bad score', () => {
  for (const score of [-1, 1.5, '10', NaN, undefined]) {
    assert.strictEqual(validateScore({ ...good, score }).error, 'Invalid score');
  }
});

test('validateScore rejects a bad submissionId', () => {
  for (const submissionId of ['', 5, 'a'.repeat(101)]) {
    assert.strictEqual(validateScore({ ...good, submissionId }).error, 'Invalid submissionId');
  }
});

test('validateScore rejects a missing body', () => {
  assert.ok(validateScore(undefined).error);
});

test('validateQuery sets the default and maximum limit', () => {
  assert.strictEqual(validateQuery({ game: 'pacman' }).value.limit, 10);
  assert.strictEqual(validateQuery({ game: 'pacman', limit: '500' }).value.limit, 100);
});

test('validateQuery rejects bad input', () => {
  assert.strictEqual(validateQuery({ game: 'x' }).error, 'Unknown game');
  assert.strictEqual(validateQuery({ game: 'snake', limit: '0' }).error, 'Invalid limit');
  assert.strictEqual(validateQuery({ game: 'snake', limit: 'abc' }).error, 'Invalid limit');
});

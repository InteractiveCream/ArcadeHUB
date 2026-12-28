const GAMES = ['snake', 'pacman'];
const NICKNAME = /^[\p{L}\p{N} _-]{1,20}$/u;

function validateScore(body) {
  const { game, nickname, score, submissionId } = body ?? {};
  if (!GAMES.includes(game)) return { error: 'Unknown game' };
  const name = typeof nickname === 'string' ? nickname.trim() : '';
  if (!NICKNAME.test(name)) return { error: 'Invalid nickname' };
  if (!Number.isSafeInteger(score) || score < 0) return { error: 'Invalid score' };
  if (typeof submissionId !== 'string' || !submissionId || submissionId.length > 100) {
    return { error: 'Invalid submissionId' };
  }
  return { value: { game, nickname: name, score, submissionId } };
}

function validateQuery({ game, limit = '10' }) {
  if (!GAMES.includes(game)) return { error: 'Unknown game' };
  const n = Number(limit);
  if (!Number.isInteger(n) || n < 1) return { error: 'Invalid limit' };
  return { value: { game, limit: Math.min(n, 100) } };
}

module.exports = { validateScore, validateQuery };

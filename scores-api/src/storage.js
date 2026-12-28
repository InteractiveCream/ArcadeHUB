// TEMPORARY in-memory storage. The data owner on the team replaces this file
// with the version that writes to /data/scores.json. Keep the same exports.
const scores = [];

// Saves the record and returns it.
// If submissionId already exists, returns the existing record and saves nothing.
async function addScore(record) {
  const existing = scores.find((s) => s.submissionId === record.submissionId);
  if (existing) return existing;
  scores.push(record);
  return record;
}

// Returns up to `limit` records of one game, highest first, earlier wins a tie.
async function getScores(game, limit) {
  return scores
    .filter((s) => s.game === game)
    .sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt))
    .slice(0, limit);
}

module.exports = { addScore, getScores };

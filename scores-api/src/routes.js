const { randomUUID } = require('node:crypto');
const express = require('express');
const storage = require('./storage');
const { validateScore, validateQuery } = require('./validate');

// Nginx forwards the path as is, so the router is mounted under /api.
const router = express.Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));

router.post('/scores', async (req, res) => {
  const { error, value } = validateScore(req.body);
  if (error) return res.status(400).json({ error });

  const record = { id: randomUUID(), userId: null, ...value, createdAt: new Date().toISOString() };
  const saved = await storage.addScore(record);
  // 201 for a new score, 200 for a retry of one that was already saved.
  res.status(saved.id === record.id ? 201 : 200).json({ id: saved.id, score: saved.score });
});

router.get('/scores', async (req, res) => {
  const { error, value } = validateQuery(req.query);
  if (error) return res.status(400).json({ error });

  const rows = await storage.getScores(value.game, value.limit);
  res.json({ scores: rows.map(({ nickname, score }) => ({ nickname, score })) });
});

module.exports = router;

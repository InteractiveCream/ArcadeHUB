const express = require('express');
const routes = require('./routes');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));
app.use('/api', routes);
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Never expose internal error details to the client.
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Internal error' : 'Bad request' });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const server = app.listen(port, '0.0.0.0', () => console.log(`scores-api listening on ${port}`));
  // Exit quickly on `docker compose down`.
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
}

module.exports = app;

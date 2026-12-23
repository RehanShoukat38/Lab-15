import express from 'express';
import cors from 'cors';
import { createBugStore } from './store.js';
import { createBugsRouter } from './routes/bugs.js';

export function createApp({
  store = createBugStore(),
  allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173'
} = {}) {
  const app = express();

  app.use(
    cors({
      origin: allowedOrigin,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      allowedHeaders: ['Content-Type']
    })
  );

  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/bugs', createBugsRouter(store));

  // Handle unknown routes with JSON 404
  app.use((_req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  // Handle invalid JSON & unexpected server errors with JSON
  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({
        message: 'Invalid JSON payload',
        errors: { body: 'Malformed JSON in request body' }
      });
    }
    return res.status(err.status || 500).json({
      message: err.message || 'Internal server error'
    });
  });

  return app;
}

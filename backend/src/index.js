import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRouter from './routes/auth.js';
import messagesRouter from './routes/messages.js';
import portfolioRouter from './routes/portfolio.js';
import contentRouter from './routes/content.js';
import workersRouter from './routes/workers.js';
import settingsRouter from './routes/settings.js';
import documentsRouter from './routes/documents.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/auth', authRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/portfolio', portfolioRouter);
app.use('/api/content', contentRouter);
app.use('/api/workers', workersRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/documents', documentsRouter);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Effah Global backend running on :${PORT}`));

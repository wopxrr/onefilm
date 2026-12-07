import 'dotenv/config';
import express from 'express';
import { moviesRouter } from './routes/movies.js';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/movies', moviesRouter);

app.listen(port, () => {
  console.log(`ONEFILM server listening on http://localhost:${port}`);
});

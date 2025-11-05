import express from "express";
import dotenv from "dotenv";
import newsRoutes from "./routes/news.js";
import { client, httpRequestDuration } from "./metrics.js";
import pool from "./db.js";
import redis from "./redis.js";
import cryptoRoutes from './routes/crypto.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use('/api/crypto', cryptoRoutes);

// timing middleware
app.use((req, res, next) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const delta = process.hrtime(start);
    const seconds = delta[0] + delta[1] / 1e9;
    try {
      httpRequestDuration.labels(req.method, req.route?.path || req.path, String(res.statusCode)).observe(seconds);
    } catch (e) {}
  });
  next();
});

app.use('/api/news', newsRoutes);

app.get('/api/dbtest', async (req, res) => {
  try {
    const r = await pool.query('SELECT NOW()');
    res.json(r.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.get('/', (req, res) => res.send('🚀 FastFeed API'));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Backend listening on ${port}`));

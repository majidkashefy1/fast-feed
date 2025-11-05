import express from 'express';
import axios from 'axios';
import Redis from 'ioredis';
import client from '../redisClient.js';
import { register, Histogram, Counter } from 'prom-client';

const router = express.Router();
const redis = new Redis(process.env.REDIS_URL);

// Prometheus metrics
const apiRequests = new Counter({
  name: 'crypto_api_requests_total',
  help: 'Total number of requests made to Binance API'
});

const cacheHits = new Counter({
  name: 'crypto_cache_hits_total',
  help: 'Total cache hits for Binance API data'
});

const apiLatency = new Histogram({
  name: 'crypto_api_latency_seconds',
  help: 'Time taken to fetch data from Binance API',
  buckets: [0.1, 0.3, 0.5, 1, 2, 5]
});

router.get('/fees', async (req, res) => {
  const cacheKey = 'binance:fees';
  const cached = await redis.get(cacheKey);

  if (cached) {
    cacheHits.inc();
    return res.json(JSON.parse(cached));
  }

  const end = apiLatency.startTimer();
  apiRequests.inc();

  try {
    const { data } = await axios.get('https://api.binance.com/api/v3/exchangeInfo');
    const simplified = data.symbols.slice(0, 10).map(s => ({
      symbol: s.symbol,
      makerCommission: s.makerCommission,
      takerCommission: s.takerCommission
    }));

    const result = { source: 'binance', timestamp: Date.now(), symbols: simplified };
    await redis.set(cacheKey, JSON.stringify(result), 'EX', 30); // 30s cache TTL
    end();
    res.json(result);
  } catch (err) {
    end();
    res.status(500).json({ error: 'Failed to fetch Binance data' });
  }
});

export default router;

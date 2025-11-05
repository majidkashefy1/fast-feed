import express from "express";
import axios from "axios";
import redis from "../redis.js";
import { apiRequestCount, cacheHits, cacheMisses, externalApiFailures } from "../metrics.js";
const router = express.Router();

router.get("/", async (req, res) => {
  // We'll increment counters later depending on result
  try {
    const cached = await redis.get("news");
    if (cached) {
      cacheHits.inc();
      apiRequestCount.inc({ route: "/api/news", method: "GET", status_code: "200" });
      return res.json(JSON.parse(cached));
    }
    cacheMisses.inc();
    const resp = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: { country: 'us', apiKey: process.env.NEWS_API_KEY }
    });
    const data = resp.data;
    await redis.setex("news", 600, JSON.stringify(data));
    apiRequestCount.inc({ route: "/api/news", method: "GET", status_code: "200" });
    res.json(data);
  } catch (err) {
    externalApiFailures.inc();
    apiRequestCount.inc({ route: "/api/news", method: "GET", status_code: "500" });
    console.error(err?.response?.data || err.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

export default router;

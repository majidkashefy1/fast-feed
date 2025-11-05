import client from "prom-client";

client.collectDefaultMetrics();

const httpRequestDuration = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "HTTP request duration in seconds",
  labelNames: ["method", "route", "status_code"],
  buckets: [0.005, 0.01, 0.05, 0.1, 0.3, 0.5, 1, 2, 5]
});

const apiRequestCount = new client.Counter({
  name: "api_request_count_total",
  help: "Total API requests received",
  labelNames: ["route", "method", "status_code"]
});

const cacheHits = new client.Counter({
  name: "cache_hits_total",
  help: "Number of cache hits"
});

const cacheMisses = new client.Counter({
  name: "cache_misses_total",
  help: "Number of cache misses"
});

const externalApiFailures = new client.Counter({
  name: "external_api_failures_total",
  help: "External API failures (e.g., NewsAPI)"
});

export { client, httpRequestDuration, apiRequestCount, cacheHits, cacheMisses, externalApiFailures };

# FastFeed — Full Observability Stack

This project is a demo news feed app focused on performance & scaling fundamentals with observability.
It includes:
- Frontend: React + Vite (served by Nginx in Docker)
- Backend: Node.js + Express with Redis cache and PostgreSQL connectivity
- Observability: prom-client metrics, Redis exporter, Postgres exporter, Prometheus, Grafana
- Docker Compose orchestration for everything

Ports:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001
- Redis exporter (optional): http://localhost:9121
- Postgres exporter (optional): http://localhost:9187

Quick start:
1. Install Docker & Docker Compose.
2. From project root run:
   ```bash
   docker-compose up --build
   ```
3. Visit the services above.

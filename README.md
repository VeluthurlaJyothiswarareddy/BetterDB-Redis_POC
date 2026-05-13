# BetterDB Redis POC

A small proof of concept for running Redis with the BetterDB monitor and generating Redis traffic from a Node.js script.

## Project Files

- `docker-compose.yml` starts Redis and the BetterDB monitor.
- `test.js` connects to Redis on `localhost:6379` and continuously writes, reads, and deletes sample weather keys.

## Prerequisites

- Docker and Docker Compose
- Node.js 18 or newer

## Getting Started

Start Redis and the BetterDB monitor:

```bash
docker compose up -d
```

Install the Redis client dependency:

```bash
npm install redis
```

Run the traffic simulation:

```bash
node test.js
```

Open the BetterDB monitor at:

```text
http://localhost:3001
```

## Stop Services

Stop the Docker services:

```bash
docker compose down
```

Stop the Node.js traffic script with `Ctrl+C`.

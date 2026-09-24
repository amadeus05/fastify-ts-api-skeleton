# Fastify TypeScript API Skeleton

A clean, modern boilerplate for building high-performance REST APIs with Fastify and TypeScript.

## 🚀 Features

- **Fastify** — fast and low-overhead web framework.
- **TypeScript** — strict typing, modern ES2022 setup.
- **Fast reload** — instant development server with `tsx watch`.
- **CORS & Env support** — configured with `@fastify/cors` and `dotenv`.
- **Structured logging** — powered by `pino` and `pino-pretty` for development.

## 📦 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and adjust values as needed:

```bash
cp .env.example .env
```

### 3. Run development server

```bash
npm run dev
```

API will be running at `http://localhost:3000`.

## 🛠 Available Scripts

- `npm run dev` — Run server in development mode with hot-reloading.
- `npm run build` — Build project to JavaScript in the `./dist` folder.
- `npm start` — Run production build from `./dist`.

## 📍 Endpoints

- `GET /health` — Health check endpoint.
- `GET /api/v1/games` — Sample endpoint returning mock data.

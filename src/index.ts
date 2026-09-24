import Fastify from "fastify";
import cors from "@fastify/cors";
import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";

const server = Fastify({
  logger: {
    transport:
      process.env.NODE_ENV === "development"
        ? {
            target: "pino-pretty",
            options: {
              colorize: true,
              translateTime: "HH:MM:ss Z",
              ignore: "pid,hostname",
            },
          }
        : undefined,
  },
});

async function bootstrap() {
  // Register plugins
  await server.register(cors, {
    origin: "*",
  });

  // Healthcheck route
  server.get("/health", async () => {
    return { status: "ok", timestamp: new Date().toISOString() };
  });

  // Example route
  server.get("/api/v1/games", async () => {
    return {
      data: [
        { id: 1, title: "The Witcher 3", genre: "RPG" },
        { id: 2, title: "Cyberpunk 2077", genre: "Action RPG" },
        { id: 3, title: "Elden Ring", genre: "Soulslike" },
      ],
    };
  });

  try {
    await server.listen({ port, host });
    console.log(`🚀 Server running on http://${host}:${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

bootstrap();


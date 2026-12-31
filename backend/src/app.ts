import cors from "@fastify/cors";
import fastifyStatic from "@fastify/static";
import Fastify, { type FastifyInstance } from "fastify";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env } from "./config/env.js";
import { healthRoutes } from "./routes/health.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * In production this Fastify app also serves the built React frontend.
 * - Hostinger deploy: frontend build is copied to <app root>/public
 * - Local dev: the folder does not exist, so Vite serves the UI on :5173 instead
 */
const publicDir = process.env.FRONTEND_DIST ?? path.resolve(currentDir, "../public");
const hasFrontend = fs.existsSync(path.join(publicDir, "index.html"));

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: env.nodeEnv === "production" ? "info" : "debug",
    },
    trustProxy: true,
  });

  await app.register(cors, {
    origin: env.corsOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  });

  await app.register(healthRoutes);

  if (hasFrontend) {
    await app.register(fastifyStatic, {
      root: publicDir,
      prefix: "/",
      index: "index.html",
    });
  } else {
    app.get("/", async () => ({
      name: "Hediyati API",
      version: "0.1.0",
      docs: "/api/health",
    }));
  }

  app.setNotFoundHandler((request, reply) => {
    const isApiRequest = request.url === "/api" || request.url.startsWith("/api/");
    const isPageRequest = request.method === "GET" || request.method === "HEAD";

    // SPA fallback: let the React app handle client-side routes.
    if (hasFrontend && !isApiRequest && isPageRequest) {
      return reply.type("text/html").sendFile("index.html");
    }

    return reply.status(404).send({ status: "error", message: "Not found" });
  });

  return app;
}

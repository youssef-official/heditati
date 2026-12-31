import type { FastifyInstance } from "fastify";
import { pingDatabase } from "../db/pool.js";

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/health", async () => ({
    status: "ok",
    service: "hediyati-api",
    time: new Date().toISOString(),
  }));

  app.get("/api/health/db", async (_request, reply) => {
    try {
      await pingDatabase();
      return { status: "ok", database: "connected" };
    } catch (error) {
      app.log.error({ err: error }, "Database health check failed");
      return reply.status(503).send({ status: "error", database: "unavailable" });
    }
  });
}

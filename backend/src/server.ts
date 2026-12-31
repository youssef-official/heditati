import { buildApp } from "./app.js";
import { env } from "./config/env.js";
import { closeDatabase } from "./db/pool.js";

async function main(): Promise<void> {
  const app = await buildApp();

  let shuttingDown = false;
  async function shutdown(signal: string): Promise<void> {
    if (shuttingDown) return;
    shuttingDown = true;
    app.log.info({ signal }, "Shutting down");
    try {
      await app.close();
      await closeDatabase();
      process.exit(0);
    } catch (error) {
      app.log.error({ err: error }, "Error during shutdown");
      process.exit(1);
    }
  }

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));

  try {
    await app.listen({ host: env.host, port: env.port });
  } catch (error) {
    app.log.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
}

// No top-level await: Hostinger's Node loader may load the entry via require(),
// which rejects ESM graphs that contain top-level await.
void main();

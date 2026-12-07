import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer, type AddressInfo } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";
import type { TestProject } from "vitest/node";

const STARTUP_TIMEOUT_MS = 30_000;

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

async function getFreePort(): Promise<number> {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address() as AddressInfo;
  server.close();
  await once(server, "close");
  return port;
}

// Serves the production build while the tests run, and stops it afterwards.
export default async function setup(project: TestProject) {
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  // Run Next.js directly with Node (no shell or pnpm in between), so that
  // killing this process stops the server itself.
  const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  let output = "";
  let exited = false;
  server.stdout.on("data", (chunk) => (output += chunk));
  server.stderr.on("data", (chunk) => (output += chunk));
  const stopped = once(server, "close").finally(() => (exited = true));

  const kill = () => server.kill();
  process.once("exit", kill);

  async function teardown() {
    kill();
    await stopped;
    process.off("exit", kill);
  }

  const deadline = Date.now() + STARTUP_TIMEOUT_MS;
  while (!exited && Date.now() < deadline) {
    try {
      await fetch(baseUrl, { signal: AbortSignal.timeout(10_000) });
      project.provide("baseUrl", baseUrl);
      return teardown;
    } catch {
      await sleep(200);
    }
  }

  await teardown();
  throw new Error(`Next.js server did not start.\n${output}`);
}

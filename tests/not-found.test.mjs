/** Starts the built app on a free port, so run `npm run build` first. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { after, before, describe, it } from "node:test";
import { setTimeout as wait } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const freePort = () =>
  new Promise((resolve) => {
    const probe = createServer().listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });

describe("unknown project pages", () => {
  let server;
  let origin;

  before(async () => {
    assert.ok(existsSync(new URL("../.next/BUILD_ID", import.meta.url)), "Run `npm run build` first.");
    const port = await freePort();
    origin = `http://127.0.0.1:${port}`;
    // Run Next directly, so that stopping this process stops the server.
    server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { cwd: root, stdio: "ignore" });
    for (let attempt = 0; attempt < 100; attempt++) {
      try {
        await fetch(`${origin}/portfolio`);
        return;
      } catch {
        await wait(100);
      }
    }
    assert.fail("The server did not start.");
  });

  after(() => server?.kill());

  // Twice each: the first visit and a repeat can be served differently.
  for (const path of ["/portfolio/does-not-exist", "/portfolio/tipitaka-nepal"]) {
    it(`answers 404 with a not-found page for ${path}`, async () => {
      for (const visit of ["first", "repeat"]) {
        const response = await fetch(origin + path);
        const body = await response.text();
        assert.equal(response.status, 404, `${visit} visit`);
        assert.match(body, /<title>404: This page could not be found\.<\/title>/, `${visit} visit`);
      }
    });
  }

  it("still serves the listing and the published case study", async () => {
    for (const path of ["/portfolio", "/portfolio/dhamma-digital", "/portfolio/dhamma-digital"]) {
      const response = await fetch(origin + path);
      assert.equal(response.status, 200, path);
    }
  });
});

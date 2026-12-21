import test from "node:test";
import assert from "node:assert/strict";

test("project metadata is valid JSON", async () => {
  const fs = await import("node:fs/promises");
  const pkg = JSON.parse(await fs.readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.name, "bloxd-build-fetcher");
  assert.ok(pkg.scripts.deploy);
});

test("worker source contains scheduled handler and protected manual scan", async () => {
  const fs = await import("node:fs/promises");
  const src = await fs.readFile(new URL("../src/index.js", import.meta.url), "utf8");
  assert.match(src, /async scheduled\(controller, env, ctx\)/);
  assert.match(src, /authorization.*Bearer/);
  assert.match(src, /sha256/);
});

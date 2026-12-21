import { readFile, writeFile } from "node:fs/promises";

const raw = (await readFile("var.txt", "utf8")).trim();
if (!raw) throw new Error("var.txt is empty.");

const values = {};
for (const line of raw.split(/\r?\n/)) {
  const clean = line.trim();
  if (!clean || clean.startsWith("#")) continue;
  const split = clean.indexOf("=");
  if (split > 0) values[clean.slice(0, split).trim()] = clean.slice(split + 1).trim();
  else if (/^https:\/\/discord(?:app)?\.com\/api\/webhooks\//i.test(clean)) values.DISCORD_BUNDLE_WEBHOOK = clean;
}
if (!values.DISCORD_BUNDLE_WEBHOOK) throw new Error("var.txt must contain DISCORD_BUNDLE_WEBHOOK=<Discord webhook URL> or a raw Discord webhook URL.");
const lines = ["DISCORD_BUNDLE_WEBHOOK=" + values.DISCORD_BUNDLE_WEBHOOK];
if (values.ADMIN_TOKEN) lines.push("ADMIN_TOKEN=" + values.ADMIN_TOKEN);
else lines.push("ADMIN_TOKEN=replace-with-a-long-random-secret");
await writeFile(".dev.vars", lines.join("\n") + "\n", { mode: 0o600 });
console.log("Created .dev.vars. It is gitignored; do not share or commit it.");

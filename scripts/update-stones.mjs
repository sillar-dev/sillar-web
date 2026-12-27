// Counts the lines of Rust of every crate in a checkout of sillar-dev/Sillar, for the wall on the front page.
// Usage: node scripts/update-stones.mjs ../Sillar
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repo = process.argv[2];
if (!repo) throw new Error("usage: node scripts/update-stones.mjs PATH_TO_SILLAR");
const git = (...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 1 << 26 }).trim();

const lines = new Map();
for (const file of git("ls-files", "crates/*.rs").split("\n")) {
  const crate = file.split("/")[1];
  const count = readFileSync(join(repo, file)).reduce((n, byte) => n + (byte === 10 ? 1 : 0), 0);
  lines.set(crate, (lines.get(crate) ?? 0) + count);
}
const stones = [...lines].sort((a, b) => b[1] - a[1]);
const data = { commit: git("rev-parse", "HEAD").slice(0, 9), date: git("log", "-1", "--format=%cs"), stones };
writeFileSync(new URL("../content/stones.json", import.meta.url), JSON.stringify(data) + "\n");
console.log(`${stones.length} crates, ${stones.reduce((n, s) => n + s[1], 0)} lines`);

import { chmodSync, copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = join(botDir, "kitten.png");
const destination = join(outputDir, "entry.png");

if (statSync(source).size === 0) {
  throw new Error("kitten.png is empty");
}

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
copyFileSync(source, destination);
chmodSync(destination, 0o644);

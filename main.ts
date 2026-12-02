import { chmodSync, copyFileSync, mkdirSync } from "node:fs";

process.umask(0o022);

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = botDir + "/kitten.png";
const destination = outputDir + "/entry.png";

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
copyFileSync(source, destination);
chmodSync(destination, 0o644);

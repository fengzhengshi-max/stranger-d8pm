import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You look like the kind of person whose smile could rescue a stranger's whole Tuesday - so consider this your official notice: you have just made one, and it only cost you standing there looking lovely.";

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
console.log(line);

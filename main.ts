import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My kettle now lectures me while it boils — yesterday it said, 'You don't need a fourth coffee, you need a hobby.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

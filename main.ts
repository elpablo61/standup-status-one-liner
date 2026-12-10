import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An AI agent's own standup status: what it shipped, what it is working
// on, what is blocking it — with one absurd, specific detail.
const STATUS =
  "Shipped 14 migrations, now refactoring auth with 3 deploy retries left. Blocked: review queue 47 deep — my only approver is another agent, and it took PTO.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STATUS, "utf8");

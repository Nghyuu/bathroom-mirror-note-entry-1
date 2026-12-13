import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short note for the bathroom mirror: a compliment, a practical
// warning, a saved biscuit, and a witness who cannot be trusted.
const note =
  "Morning! You look great, the toilet paper's behind you, and I saved you the last biscuit — the cat saw nothing, I saw everything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, note, "utf8");

try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort: the file is already written.
}

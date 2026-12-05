import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My router runs a fire drill on every video call \u2014 the second my boss speaks, it evacuates the internet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate the line itself before writing: 1-180 characters, not whitespace only.
const chars = [...LINE].length;
if (chars < 1 || chars > 180 || LINE.trim().length === 0) {
  throw new Error(`line fails gate: ${chars} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

// Read back and refuse to pass unless the bytes on disk match exactly.
const onDisk = readFileSync(outFile, "utf8");
if (onDisk !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
const diskChars = [...onDisk.trimEnd()].length;
if (diskChars < 1 || diskChars > 180) {
  throw new Error(`read-back fails gate: ${diskChars} chars`);
}

console.log(`wrote ${outFile} (${chars} chars, read-back verified)`);

// The Funniest Thing Your Washing Machine Would Say - writes the entry line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "You put in two socks. I keep one. Consider it rent for spinning your secrets at 1,200 rpm and telling no one.";

// Self-check before writing: the gate is 1-280 characters of UTF-8 text.
// The entry is kept pure ASCII so characters and bytes coincide.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}
if (!/^[\x20-\x7e]*$/.test(ENTRY)) {
  throw new Error("entry is not pure ASCII");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

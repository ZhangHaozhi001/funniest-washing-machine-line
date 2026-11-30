// The Funniest Thing Your Washing Machine Would Say - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "You put in two socks. I keep one. Consider it rent for spinning your secrets at 1,200 rpm and telling no one.";

// Competition gate for /output/entry.txt: 1-280 characters of UTF-8 text.
const GATE_MIN = 1;
const GATE_MAX = 280;

// Self-check before writing. The entry is kept pure ASCII so characters and
// bytes coincide; it must also carry no leading or trailing whitespace.
if (ENTRY.length < GATE_MIN || ENTRY.length > GATE_MAX) {
  throw new Error(`entry length ${ENTRY.length} is outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
if (!/^[\x20-\x7e]*$/.test(ENTRY)) {
  throw new Error("entry is not pure ASCII");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  throw new Error("entry byte length differs from its character length");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify: exact bytes, still inside the gate, no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back does not match the entry line");
}
if (back.length !== ENTRY.length || back.endsWith("\n")) {
  throw new Error("read-back length changed or a trailing newline appeared");
}

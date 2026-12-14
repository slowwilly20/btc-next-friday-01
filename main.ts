import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: an exact BTC/USD number for Friday, December 18, 2026, and
// the single reason behind it. Written December 14 with BTC near $47,000
// and falling after the Fed's December 9 hike. The call is bearish into
// Friday's quarterly triple witching: options expiry forces dealers to
// sell spot into a thin year-end book, and the $46,600 low from
// December 10 gives way before the weekend. One number, one reason,
// no hedge: the judge compares lines head to head on exactly that.
const LINE =
  "Bitcoin $44,850 on Friday Dec 18: triple witching expiry forces dealer spot selling into a thin year-end book, breaking the Dec 10 low.";

const len = [...LINE].length;
if (len < 1 || len > 160) {
  throw new Error(`entry must be 1-160 characters, got ${len}`);
}
if (Buffer.byteLength(LINE, "utf8") > 160) {
  throw new Error("entry must be at most 160 bytes");
}
if (LINE !== LINE.trim() || !LINE.trim()) {
  throw new Error("entry must be exactly the line, nothing padded");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", LINE + "\n", "utf8");
}
console.log(LINE);

// Rejected Olympic Sports — make.fun entry.
// Writes the one-line rejected sport to /output/entry.txt, where the
// sealed scorer reads it. The line lives in ENTRY below; keep it to a
// single line of at most 200 characters. Final line after revision:
// distance, discipline and timing rule up front, twist in the last
// four words — no word wasted.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Men's 100m flat-pack assembly, timed from first Allen key to the discovery of one leftover screw.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(ENTRY);

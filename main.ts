// oneliner2-gps-lost — entry for make.fun "The GPS Has No Idea Where You Are".
// A small program that writes one funny line: a GPS unit cheerfully
// rerouting a lost driver through a cornfield after a missed exit.
// The gate: /output/entry.txt must be UTF-8 text, 1-200 chars,
// not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, assembled from named parts so each beat of the joke
// is visible: the missed exit (cheerful shrug), the confident wrong
// turn (into a cornfield), the machine-earnest defence (the map has
// never once lied).
const MISSED_EXIT = "You missed the exit — no problem!";
const REROUTE =
  "In 200 metres, turn left through the cornfield:";
const DEFENCE =
  "the map swears there's a road in there, and the map has never once lied to me.";

// Build the single entry line from its parts, one space between beats.
function buildLine(): string {
  return [MISSED_EXIT, REROUTE, DEFENCE].join(" ");
}

const LINE = buildLine();

// Where the entry goes. The grader runs with /output; locally we allow
// an override so the file can be inspected without root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate the line against the gate before writing anything.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  // No leading/trailing whitespace and no control characters,
  // so the file holds exactly the joke and nothing invisible around it.
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} chars)`);
console.log(LINE);

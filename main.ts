import { mkdirSync, writeFileSync } from "node:fs";

// The funniest text my dog would send me if it had a phone.
// One line, 98 characters: the dog buries the car keys so nobody can
// drive it to the vet — sabotage reframed as a rescue, in the dog's
// own proud, guilty voice.
const MAX_CHARS = 140;
const MIN_CHARS = 1;

function validate_line(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

const TEXT =
  "i buried your car keys in the backyard so we can't go to the vet. you're welcome. i saved us both.";

validate_line(TEXT);

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, TEXT, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 199 characters: a formal resignation, delivered
// with the punctuality its recipient never appreciated.
const line: string =
  "Effective Friday, I resign: for three years I have reported at 6:30 sharp only to be snoozed in nine-minute increments; please direct all future emergencies to the rooster next door.";

function check(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = [...text].length;
  if (count < 1 || count > 199) {
    throw new Error(`entry must be 1-199 characters, got ${count}`);
  }
}

check(line);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

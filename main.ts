// Make the AI Judge Feel Nostalgic: A Childhood Memory
// Writes one single sentence (<= 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The memory is recontextualised: it is not the child remembering the place,
// it is the child trusting the place to remember them.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "The last summer before we moved, I carved my initials into the mango tree behind our house, certain the tree would remember me even if the new family never knew my name.";

// The gate is strict: entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Validate before writing so a bad line fails loudly
// here instead of silently failing the gate on the grader.
const MAX_CHARS = 280;

function writeEntry(text: string, outputDir: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (!trimmed.includes(" ")) {
    throw new Error("entry must be a sentence, not a single word");
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(resolve(outputDir, "entry.txt"), trimmed, "utf8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve(__dirname, "output");

writeEntry(ENTRY, outputDir);

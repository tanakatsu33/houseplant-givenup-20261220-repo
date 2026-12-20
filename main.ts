import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the plant no longer needs rotating.
const setup = "You don't need to rotate me anymore.";
// Kicker: every viewpoint ends in neglect.
const kicker = "I've seen the apartment from every angle, and you forget me from all of them.";
const entry = `${setup} ${kicker}`;

if (entry.length === 0 || entry.length > 160 || /[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be 1–160 characters on a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

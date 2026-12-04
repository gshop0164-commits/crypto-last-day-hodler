// The Headline From Crypto's Last Day — variant B (the hodler who stays).
// Writes a single one-line newspaper headline to /output/entry.txt.
//
// Angle: crypto has died, and the last hodler on earth is still doing the
// one thing hodlers do — buying the dip — while reframing the apocalypse
// as a routine market event. The joke lands on the collision between the
// obituary and the denial: the world ends, the hodler calls it a correction.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO'S LAST DAY: FINAL HODLER BUYS THE DIP, CALLS IT 'A HEALTHY CORRECTION'";

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace.
if (HEADLINE.length < 1 || HEADLINE.length > 200 || !HEADLINE.trim()) {
  throw new Error(`headline fails the gate: ${HEADLINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");

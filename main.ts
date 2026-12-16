// Six Assistants, No Dessert — a one-line 2030 prediction written to
// /output/entry.txt.
//
// Angle: the modal field will predict robot baristas, drone deliveries
// and self-driving everything. This line stays at the family table:
// assistants multiply, coordination does not, and grandma remains the
// only person who actually read the thread.

import { mkdir, writeFile } from "node:fs/promises";

const cast = ["six AI assistants", "one grandma"];
const unresolved = "still nobody who has volunteered to bring dessert";

const prediction =
  `In 2030, the family group chat will have ${cast.join(", ")}, ` +
  `and ${unresolved}.`;

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`prediction must be 1-160 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("prediction must be a single line");
  }
}

assertEntry(prediction);
await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", prediction, "utf8");
console.log(`${prediction.length} chars\n${prediction}`);

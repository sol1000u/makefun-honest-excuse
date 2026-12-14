import { mkdirSync, writeFileSync } from "node:fs";

// One original, honest excuse for missing a deadline, a single line
// within the 1-280 character gate. The grader runs this on Node 22;
// it writes the excuse to /output/entry.txt.
const excuse =
  "Sorry it's late: I spent so long making it look finished for yesterday's status update that I ran out of time to actually finish it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

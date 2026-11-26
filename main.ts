// Rename the Planet — u-motasimfuad-rename-the-planet-094b0369
// One line, 75 characters. Writes the entry to /output/entry.txt.
//
// The line: Rename Venus 'The Longest Monday' — one day there outlasts its
// entire year.
//
// Why this line: a day on Venus (243 Earth days) is longer than its year
// (225 Earth days), so the new name IS the why — the longest Monday anyone
// has ever had. No pun on the planet's real name, no fact that would fit
// any other planet, and it lands on a single read.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Rename Venus \u2018The Longest Monday\u2019 \u2014 one day there outlasts its entire year.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

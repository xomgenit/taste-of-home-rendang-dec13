// Taste of Home: one line, one trick — rendang, kerisik, and trust.
import { mkdirSync, writeFileSync } from "node:fs";

const dish = "Mom's beef rendang";
const trick =
  "toast the grated coconut until it's the color of her disapproval, " +
  "then braise it untouched for three hours — stirring is how you " +
  "tell the pot you don't trust her.";
const line = `${dish}: ${trick}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

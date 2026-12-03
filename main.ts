import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one funny line, in the voice of a WiFi router
// explaining why it dropped the connection at the worst possible moment.
const entry =
  "You were about to say 'I love you' for the first time, so I panicked — I've only ever said it to the microwave.";

// The gate requires 1–140 characters of non-whitespace UTF-8 text.
if (entry.trim().length === 0 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "At 3%, I'm doing triage: maps live, your ex's profile goes dark, and those 47 tabs you swore you'd read are on their own.";

const wordCount = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 200 || wordCount > 25) {
  throw new Error(`Entry out of bounds: ${entry.length} chars, ${wordCount} words`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry + "\n", "utf8");

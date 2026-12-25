import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Coat thick sourdough outside edge-to-edge with mayo; fill with grated cheddar + Gruyere + mustard powder; cook low, lidded, 3-4 min/side, scattering cheese at edges for lacy frico skirt; rest 1 min.";

if (line.length > 199 || line.includes("\n")) {
  throw new Error("recipe line exceeds 200 chars or contains a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");

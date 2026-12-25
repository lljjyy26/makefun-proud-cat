import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Wordless picture entry: a proud cat sitting in the middle of the mess it
// clearly made (toppled flowerpot, spilled coffee, paw prints, bitten
// croissant). The gate accepts a whole PNG or JPEG at /output/entry.png,
// at most 1 MiB and at most 1024x1024; entry.jpg is 1024x1024 JPEG.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.png";

const { size } = statSync(source);
if (size > 1_048_576) {
  throw new Error(`Entry image too large: ${size} bytes (cap 1048576)`);
}

mkdirSync(dirname(outputPath), { recursive: true });
copyFileSync(source, outputPath);

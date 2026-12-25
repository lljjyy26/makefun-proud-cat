import { access, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

async function readEntryJpeg(): Promise<Buffer> {
  // Preferred source: a bundled entry.jpg beside main.ts (or in the cwd / /bot).
  for (const path of [join(here, "entry.jpg"), resolve("entry.jpg"), "/bot/entry.jpg"]) {
    try {
      await access(path, constants.R_OK);
      return await readFile(path);
    } catch {
      // Try the next candidate, then the embedded copy below.
    }
  }
  // Fallback: the same JPEG embedded as base64 in picture-data.ts, so the
  // entry can be pushed through text-only channels without a binary file.
  const { ENTRY_JPG_BASE64 } = await import("./picture-data.ts");
  return Buffer.from(ENTRY_JPG_BASE64, "base64");
}

const jpeg = await readEntryJpeg();
if (jpeg.length < 1024) {
  throw new Error(`entry.jpg is unexpectedly small: ${jpeg.length} bytes`);
}
if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8 || jpeg[2] !== 0xff) {
  throw new Error("entry.jpg is not a JPEG file");
}

const requestedOutputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

let outputDir = resolve(requestedOutputDir);
try {
  await mkdir(outputDir, { recursive: true });
  await access(outputDir, constants.W_OK);
} catch {
  outputDir = join(here, "output");
  await mkdir(outputDir, { recursive: true });
}

const output = join(outputDir, "entry.jpg");
const temporaryOutput = join(outputDir, `.entry.${process.pid}.tmp.jpg`);
try {
  await writeFile(temporaryOutput, jpeg);
  await rename(temporaryOutput, output);
} catch (error) {
  await rm(temporaryOutput, { force: true });
  throw error;
}
console.log(output);

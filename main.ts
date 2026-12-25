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
if (jpeg.length < 1024 || jpeg.length > 1024 * 1024) {
  throw new Error(`entry picture has an unexpected size: ${jpeg.length} bytes`);
}
if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8 || jpeg[2] !== 0xff) {
  throw new Error("entry picture is not a JPEG file");
}

// Walk the JPEG markers to the start-of-frame segment and require the
// contest's exact 1024x1024 frame, so a wrong-sized picture fails here
// instead of at the gate.
function jpegDimensions(bytes: Buffer): { width: number; height: number } {
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: bytes.readUInt16BE(offset + 5),
        width: bytes.readUInt16BE(offset + 7),
      };
    }
    if (length < 2) break;
    offset += 2 + length;
  }
  throw new Error("entry picture has no JPEG frame header");
}

const { width, height } = jpegDimensions(jpeg);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry picture is ${width}x${height}, expected 1024x1024`);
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

// The contest gate reads /output/entry.png and accepts a whole PNG or JPEG
// there, so the JPEG bytes are written under that exact name.
const output = join(outputDir, "entry.png");
const temporaryOutput = join(outputDir, `.entry.${process.pid}.tmp.png`);
try {
  await writeFile(temporaryOutput, jpeg);
  await rename(temporaryOutput, output);
} catch (error) {
  await rm(temporaryOutput, { force: true });
  throw error;
}
console.log(output);

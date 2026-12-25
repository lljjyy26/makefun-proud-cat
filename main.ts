// Proud Cat, Obvious Crime Scene — wordless picture entry.
//
// The picture ships in this repository twice over: as entry.png
// (1024x1024, for looking at) and embedded as base64 in
// picture-data.ts, which is what this program decodes — so the entry
// runs from plain-text source alone and needs no binary file beside
// it. It writes those exact bytes to entry.png in the output
// directory the grader gives it (MAKEFUN_OUTPUT_DIR, /output in the
// sandbox). No network, no randomness, no clock: two runs leave
// byte-identical output.

import { createHash } from "node:crypto";
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { ENTRY_PNG_BASE64 } from "./picture-data.ts";
// An empty MAKEFUN_OUTPUT_DIR means the same as an unset one, and a
// relative one is taken from the working directory, so
// `MAKEFUN_OUTPUT_DIR=out node main.ts` works locally while the
// grader's absolute /output is used exactly as given.
const requestedOutput = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = requestedOutput ? resolve(requestedOutput) : "/output";

const picture = Buffer.from(ENTRY_PNG_BASE64, "base64");

// Refuse to hand in anything but the picture we mean to enter — a
// real PNG, square, 1024x1024, and inside the contest's 1 MiB cap.
// The IHDR chunk sits right after the 8-byte PNG signature: its
// length, the "IHDR" tag, then width and height as big-endian
// uint32s.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (picture.length < 33 || picture.length > 1024 * 1024) {
  throw new Error(`entry.png has an unexpected size: ${picture.length} bytes`);
}
for (let i = 0; i < PNG_SIGNATURE.length; i++) {
  if (picture[i] !== PNG_SIGNATURE[i]) {
    throw new Error("entry.png is not a PNG file");
  }
}
if (picture.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "entry.png");
writeFileSync(destination, picture);
// The grader reads /output as a different user than the one running
// this program, so the handed-in file must be readable by everyone,
// whatever mode the repository copy arrived with.
chmodSync(destination, 0o644);

// Read the handed-in file back and check it is byte-identical to the
// embedded picture, then say exactly what was written.
const written = readFileSync(destination);
const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
if (written.length !== picture.length || digest(written) !== digest(picture)) {
  throw new Error("the written entry.png does not match the embedded picture");
}
console.log(
  `entry.png ${width}x${height} ${written.length} bytes sha256:${digest(written)} -> ${destination}`,
);

// One-off: turn the client's original WordPress assets (../_source-assets) into web-ready files in public/.
// Run: node scripts/prepare-assets.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const src = path.resolve("..", "_source-assets");
const out = path.resolve("public", "images");
await mkdir(out, { recursive: true });

// White JPG background -> alpha, so the logo sits on any section colour.
async function knockOutWhite(file, dest, { width } = {}) {
  let img = sharp(path.join(src, file)).ensureAlpha();
  if (width) img = img.resize({ width });
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const min = Math.min(data[i], data[i + 1], data[i + 2]);
    // Fully white -> transparent; near-white anti-aliased edges -> partial alpha.
    if (min > 245) data[i + 3] = 0;
    else if (min > 200) data[i + 3] = Math.round(((245 - min) / 45) * 255);
  }
  await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(path.join(out, dest));
}

await knockOutWhite("2020_10_fiddlerrr.jpg", "logo-full.png");
await knockOutWhite("2022_12_mikefiddler.jpg", "logo-mark.png");
await knockOutWhite("2020_10_fiddlersignature.png", "signature.png");

// Mike's portrait, cropped from the "How to succeed" thumbnail (1280x720; Mike sits in x 0–470).
await sharp(path.join(src, "2025_08_1.png"))
  .extract({ left: 0, top: 40, width: 470, height: 680 })
  .webp({ quality: 82 })
  .toFile(path.join(out, "mike-portrait.webp"));

// Group coaching photo for the Friday call section.
await sharp(path.join(src, "2020_10_Social-03-scaled.jpg"))
  .extract({ left: 0, top: 0, width: 1500, height: 985 })
  .resize({ width: 1400 })
  .webp({ quality: 78 })
  .toFile(path.join(out, "group-session.webp"));

console.log("Assets written to", out);

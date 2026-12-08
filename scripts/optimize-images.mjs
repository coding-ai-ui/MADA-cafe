// Format-only web optimization. Keep original generated imagery outside the public bundle.
import sharp from "sharp";
import { stat } from "node:fs/promises";
import { resolve } from "node:path";
const source = process.argv[2];
if (!source)
  throw new Error(
    "Usage: node scripts/optimize-images.mjs <directory-containing-hero.png-and-products.png>",
  );
for (const name of ["hero", "products"]) {
  const input = resolve(source, `${name}.png`),
    output = resolve("public/images", `${name}.webp`);
  await sharp(input).webp({ quality: 88, effort: 6 }).toFile(output);
  console.log(`${name}: ${(await stat(output)).size} bytes`);
}

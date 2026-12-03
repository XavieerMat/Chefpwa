import sharp from "sharp";
import { readFile } from "node:fs/promises";

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const svg = await readFile(new URL("./icon.svg", import.meta.url));

for (const size of sizes) {
  const out = `public/images/icons/icon-${size}x${size}.png`;
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(out);
  console.log("✔", out);
}

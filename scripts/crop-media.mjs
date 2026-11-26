// Crops the client's ad graphics into clean, text-free photos.
// Coordinates are measured on a 1000px-wide preview and scaled to each original.
import sharp from "sharp";
import path from "node:path";

const SRC = path.resolve("assets-src");
const OUT = path.resolve("public/media");

const crops = [
  // name, source, previewWidth, [x1, y1, x2, y2] in preview px
  ["hero-jar", "five-reasons.jpg", 1000, [540, 110, 1000, 905]],
  ["jar-stone", "one-jar.jpg", 1000, [255, 420, 750, 1100]],
  ["face", "sensitive.jpg", 1000, [480, 0, 1000, 560]],
  ["hands-before", "before-after.jpg", 1000, [0, 290, 440, 815]],
  ["hands-after", "before-after.jpg", 1000, [560, 290, 1000, 815]],
  ["swipe", "vitamins.jpg", 1000, [450, 0, 1000, 575]],
];

for (const [name, file, pw, [x1, y1, x2, y2]] of crops) {
  const src = path.join(SRC, file);
  const meta = await sharp(src).metadata();
  const k = meta.width / pw;
  const box = {
    left: Math.round(x1 * k),
    top: Math.round(y1 * k),
    width: Math.round((x2 - x1) * k),
    height: Math.round((y2 - y1) * k),
  };
  box.width = Math.min(box.width, meta.width - box.left);
  box.height = Math.min(box.height, meta.height - box.top);
  const info = await sharp(src)
    .extract(box)
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 84 })
    .toFile(path.join(OUT, `${name}.webp`));
  console.log(name, `${info.width}x${info.height}`);
}

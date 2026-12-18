// Records each gallery thumbnail's size and most-used color in src/data/thumb-meta.json.
// Run with `npm run thumbs` after adding or changing pieces in src/data/work.ts.
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { workSections } from "../src/data/work.ts";

const hex = (n) => Math.round(n).toString(16).padStart(2, "0");

async function describe(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const image = sharp(Buffer.from(await res.arrayBuffer()));
  const { width: w, height: h } = await image.metadata();
  const pixels = await image.resize(64, 64, { fit: "fill" }).removeAlpha().raw().toBuffer();
  // Group pixels into 16 levels per channel; skip near-black ones, which would glow invisibly on the dark page.
  const groups = new Map();
  for (let i = 0; i < pixels.length; i += 3) {
    const [r, g, b] = [pixels[i], pixels[i + 1], pixels[i + 2]];
    if (0.2126 * r + 0.7152 * g + 0.0722 * b < 40) continue;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const sum = groups.get(key) ?? [0, 0, 0, 0];
    sum[0]++, (sum[1] += r), (sum[2] += g), (sum[3] += b);
    groups.set(key, sum);
  }
  if (!groups.size) return { w, h }; // all near-black: the card keeps the default accent
  const [n, r, g, b] = [...groups.values()].reduce((a, c) => (c[0] > a[0] ? c : a));
  return { w, h, color: `#${hex(r / n)}${hex(g / n)}${hex(b / n)}` };
}

const meta = {};
const items = workSections.flatMap((s) => s.groups.flatMap((g) => g.items));
for (const item of items) meta[item.thumb] = await describe(item.thumb);
assert.ok(items.every((i) => meta[i.thumb].w > 0 && meta[i.thumb].h > 0), "every thumbnail has a size");
await writeFile(new URL("../src/data/thumb-meta.json", import.meta.url), JSON.stringify(meta, null, 2) + "\n");
console.log(`Wrote ${items.length} thumbnails to src/data/thumb-meta.json`);

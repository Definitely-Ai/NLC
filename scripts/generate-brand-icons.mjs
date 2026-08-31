/**
 * Every app icon, favicon and avatar, rendered from the church's real logo mark
 * (`public/logo-mark.png` — the tree, cross and hill inside the gold frame).
 *
 * The icons used to be traced by hand as SVGs, which drifted from the actual
 * mark. Generating them from the one true file is what stops that happening
 * again: change the logo, re-run `node scripts/generate-brand-icons.mjs`.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mark = path.join(root, "public", "logo-mark.png");

/** sand-50 — the mark's greens and golds need a light ground to stay legible. */
const GROUND = { r: 251, g: 250, b: 247, alpha: 1 };

const rounded = (size) =>
  Buffer.from(
    `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(
      size * 0.22,
    )}" fill="#fff"/></svg>`,
  );

/**
 * @param size    output square, in px
 * @param padding share of the square left empty around the mark
 * @param round   rounded-corner icon (false = full-bleed, for maskable icons,
 *                which Android crops to its own shape)
 */
async function render(size, padding, round, output) {
  const inner = Math.round(size * (1 - 2 * padding));
  const glyph = await sharp(mark)
    .resize(inner, inner, { fit: "inside" })
    .toBuffer();
  let icon = sharp({
    create: { width: size, height: size, channels: 4, background: GROUND },
  }).composite([{ input: glyph, gravity: "centre" }]);

  if (round) {
    const flat = await icon.png().toBuffer();
    icon = sharp(flat).composite([
      { input: rounded(size), blend: "dest-in" },
    ]);
  }
  await icon.png({ compressionLevel: 9 }).toFile(output);
}

const appIcons = path.join(root, "public", "icons", "app");
await mkdir(appIcons, { recursive: true });

await Promise.all([
  render(180, 0.14, true, path.join(root, "app", "apple-icon.png")),
  render(192, 0.14, true, path.join(appIcons, "icon-192.png")),
  render(512, 0.14, true, path.join(appIcons, "icon-512.png")),
  // Maskable icons keep the mark inside Android's 80% safe zone.
  render(192, 0.22, false, path.join(appIcons, "icon-maskable-192.png")),
  render(512, 0.22, false, path.join(appIcons, "icon-maskable-512.png")),
  render(1024, 0.12, false, path.join(root, "public", "brand", "nlc-avatar-1024.png")),
]);

console.log("Brand icons rendered from public/logo-mark.png");

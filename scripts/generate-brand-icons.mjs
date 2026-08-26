import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDirectory, "..");
const regularSource = await readFile(
  path.join(root, "public", "brand", "nlc-app-icon.svg"),
);
const maskableSource = await readFile(
  path.join(root, "public", "brand", "nlc-app-icon-maskable.svg"),
);
const microSource = await readFile(
  path.join(root, "public", "brand", "nlc-favicon-micro.svg"),
);

const appIconDirectory = path.join(root, "public", "icons", "app");
await mkdir(appIconDirectory, { recursive: true });

async function render(source, size, output) {
  await sharp(source, { density: 384 })
    .resize(size, size, { fit: "fill" })
    .png({ compressionLevel: 9, palette: true })
    .toFile(output);
}

await Promise.all([
  render(regularSource, 180, path.join(root, "app", "apple-icon.png")),
  render(regularSource, 192, path.join(appIconDirectory, "icon-192.png")),
  render(regularSource, 512, path.join(appIconDirectory, "icon-512.png")),
  render(
    maskableSource,
    192,
    path.join(appIconDirectory, "icon-maskable-192.png"),
  ),
  render(
    maskableSource,
    512,
    path.join(appIconDirectory, "icon-maskable-512.png"),
  ),
  render(
    regularSource,
    1024,
    path.join(root, "public", "brand", "nlc-avatar-1024.png"),
  ),
]);

const faviconSizes = [16, 32, 48, 256];
const faviconPngs = await Promise.all(
  faviconSizes.map((size) =>
    sharp(size === 16 ? microSource : regularSource, { density: 384 })
      .resize(size, size, { fit: "fill" })
      .png({ compressionLevel: 9, palette: size < 256 })
      .toBuffer(),
  ),
);

function createIco(images, sizes) {
  const directorySize = 6 + images.length * 16;
  const header = Buffer.alloc(directorySize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = directorySize;
  images.forEach((image, index) => {
    const entry = 6 + index * 16;
    const size = sizes[index];
    header.writeUInt8(size === 256 ? 0 : size, entry);
    header.writeUInt8(size === 256 ? 0 : size, entry + 1);
    header.writeUInt8(0, entry + 2);
    header.writeUInt8(0, entry + 3);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });

  return Buffer.concat([header, ...images]);
}

await writeFile(
  path.join(root, "app", "favicon.ico"),
  createIco(faviconPngs, faviconSizes),
);

const previewItems = [
  ["ministries/kids.svg", "Kids", "Ministry"],
  ["ministries/students.svg", "Students", "Ministry"],
  ["ministries/women.svg", "Women", "Ministry"],
  ["ministries/men.svg", "Men", "Ministry"],
  ["ministries/groups.svg", "Life Groups", "Ministry"],
  ["ministries/worship.svg", "Worship", "Ministry"],
  ["utility/calendar.svg", "Calendar", "Utility"],
  ["utility/clock.svg", "Clock", "Utility"],
  ["utility/location.svg", "Location", "Utility"],
  ["utility/phone.svg", "Phone", "Utility"],
  ["utility/email.svg", "Email", "Utility"],
  ["utility/giving.svg", "Giving", "Utility"],
];

const previewWidth = 1200;
const previewHeight = 900;
const cardWidth = 260;
const cardHeight = 200;
const horizontalGap = 20;
const verticalGap = 26;
const startX = 50;
const startY = 160;

const cards = previewItems
  .map(([, label, category], index) => {
    const column = index % 4;
    const row = Math.floor(index / 4);
    const x = startX + column * (cardWidth + horizontalGap);
    const y = startY + row * (cardHeight + verticalGap);
    const center = x + cardWidth / 2;

    return `
      <rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight}" rx="24" fill="#FFFFFF" stroke="#DCF2F3" stroke-width="2"/>
      <text x="${center}" y="${y + 145}" text-anchor="middle" fill="#093D47" font-family="Georgia, serif" font-size="24" font-weight="700">${label}</text>
      <text x="${center}" y="${y + 173}" text-anchor="middle" fill="#3F9569" font-family="Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="2">${category.toUpperCase()}</text>`;
  })
  .join("");

const previewBase = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${previewWidth}" height="${previewHeight}" viewBox="0 0 ${previewWidth} ${previewHeight}">
    <rect width="${previewWidth}" height="${previewHeight}" fill="#FDFCFA"/>
    <path d="M50 42v68h2" stroke="#FACA78" stroke-width="5" stroke-linecap="square"/>
    <text x="78" y="78" fill="#093D47" font-family="Georgia, serif" font-size="42" font-weight="700">NLC icon system</text>
    <text x="80" y="110" fill="#3F9569" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="2">LEAF · CROSS · GROWTH</text>
    ${cards}
  </svg>`);

const iconComposites = await Promise.all(
  previewItems.map(async ([relativePath], index) => {
    const column = index % 4;
    const row = Math.floor(index / 4);
    const input = await sharp(
      await readFile(path.join(root, "public", "icons", relativePath)),
      { density: 384 },
    )
      .resize(88, 88, { fit: "contain" })
      .png()
      .toBuffer();

    return {
      input,
      left: startX + column * (cardWidth + horizontalGap) + 86,
      top: startY + row * (cardHeight + verticalGap) + 30,
    };
  }),
);

await sharp(previewBase)
  .composite(iconComposites)
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, "docs", "brand-icon-preview.png"));

console.log(
  "Generated NLC favicon, Apple/PWA icons, social avatar, and icon preview.",
);

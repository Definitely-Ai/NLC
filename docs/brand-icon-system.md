# NLC brand icon system

This icon family translates the church logo into a small-screen system built
from deep teal structure, sage growth leaves, and restrained gold accents. The
assets are hand-authored SVGs so they stay crisp and consistent at 24–48 px.

## App and browser icons

- `app/favicon.ico` contains optimized 16, 32, 48, and 256 px images.
- `app/icon.svg` is the scalable Next.js app icon.
- `app/apple-icon.png` is the 180 px Apple touch icon.
- `public/icons/app/` contains regular and maskable 192/512 px PWA icons.
- `app/manifest.ts` exposes the PWA icons and NLC theme colors.
- `public/brand/nlc-avatar-1024.png` is a square social/profile avatar.

Rebuild all raster exports after changing a source SVG:

```powershell
node scripts/generate-brand-icons.mjs
```

## UI icon library

Ministry icons live in `public/icons/ministries/`; common utility icons live in
`public/icons/utility/`. `app/components/BrandIcon.tsx` provides a typed lookup
for all twelve assets.

Decorative usage:

```tsx
<BrandIcon name="kids" className="h-7 w-7" />
```

Give an icon a label only when the icon itself carries meaning and has no
visible text beside it:

```tsx
<BrandIcon name="location" label="Location" />
```

## Color and accessibility rules

- Deep teal: `#0E3D45` — primary structure.
- Sage: `#619277` — growth and leaf accents.
- Gold: `#D5AB55` — decorative highlights, not small text on white.
- Off-white: `#FCFCFB` — preferred light surface.

Use the icons at 24–28 px inside a 48 px badge. On a gold badge, keep the icon
dark teal; white on logo gold does not provide enough non-text contrast. Keep
official YouTube, Vimeo, Facebook, and Instagram glyphs unchanged.

The shared page and theme files were intentionally left for the developer who
is actively editing them. Suggested first integrations are the six homepage
ministry cards, the matching Life Groups cards, and the visit/contact details.

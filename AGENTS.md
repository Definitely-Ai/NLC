<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# New Life Church Bonita Springs — Agent Guide

Production site for a real church: **https://www.nlcbonita.com** (repo: Definitely-Ai/NLC).
**Every push to `main` deploys to production automatically via Vercel.** There is no staging
environment — treat `main` as live.

## Non-negotiable workflow

1. Make your changes.
2. Run **`npm run check`** (preflight + lint + production build). It must pass. Do not
   commit if it fails — a red build on `main` means a broken deploy attempt on the live site.
3. Commit with a descriptive message and push to `main`. GitHub Actions runs the same
   checks (`.github/workflows/ci.yml`); Vercel deploys.
4. If you can, verify the deploy: `curl -s https://www.nlcbonita.com/ | grep "<something you changed>"`
   (deploys take ~1–2 minutes).

`npm run preflight` alone (fast, no build) checks: EN/ES page parity, broken internal
links, required church facts in the footer, required assets, and the Realm giving link.
Read its output — it tells you exactly what to fix.

## The one rule agents break most: bilingual parity

The site is fully bilingual. Every page exists twice:

- English: `app/<route>/page.tsx`
- Spanish: `app/es/<route>/page.tsx` (same route name, translated content, `/es/...` internal links)

**If you add, remove, or meaningfully change a page or its content, do the same to its
counterpart in the other language.** Preflight fails on missing pages, but it cannot
detect untranslated *content* changes — that's on you. The `Header.tsx` and `Footer.tsx`
components are shared and hold both languages in their `labels` objects; update both.

## Architecture (small on purpose)

- Next.js (App Router) + Tailwind v4. **All pages are static** — no server code, no
  database, no environment variables. Keep it that way unless the user asks otherwise.
- Shared components live in `app/components/`: `Header.tsx` (nav + EN/ES toggle),
  `Footer.tsx`, `PageHero.tsx` (interior page banner).
- Design tokens are CSS variables in `app/globals.css` under `@theme`. The palette is the
  church's **Family Life** brand proof ("FamilyLife — Final Logo proofs and Colors"):
  Warm Black #093D47 (`sea-900`), Light Sea Green #11A3A9 (`sea-500`), Shiny Shamrock
  #52AF82 (`sage-500`), Topaz #FACA78 (`gold-500`), Sapphire Blue #0067A5
  (`sapphire-500`), Light Gray #D3D3D3 (`mist-300`), plus warm neutrals `sand-*`.
  Each brand hex sits on the step marked `BRAND` in globals.css — **never change those
  five values without a new proof from the church.** `gold-600/700` are deliberately dark
  ambers, not Topaz: they carry small text on light backgrounds. `coral-*` is a legacy
  alias for gold — don't use it in new code.
- **Ministry names come from the Family Life system, not from what feels natural in a
  sentence.** The correct names are **Family Life** (the umbrella), **Parent Life**,
  **Little Life**, **Kidz Life**, **Student Life** and **Life Groups** (mark `group`,
  initials **LG**). Earlier copy said "Kids Life" and "Group Life"; the owner confirmed
  the group ministry is called **Life Groups**. They are proper
  nouns — they stay in English on the Spanish pages, exactly like Kidz Klub and YAC.
- Each mark has a fixed badge, initials and colour in `app/components/FamilyMark.tsx`
  (Family = Warm Black square; Parent = Warm Black; Little = Shamrock; Kidz = Light Sea
  Green; Student = Topaz; Life Group = Sapphire, initials LG — all circles). Home-page ministry cards show
  the mark and carry its colour as a top rule; a group that sets `mark` in `groups.ts`
  uses it as its cover when it has no flyer photo.
- **The `/life-groups` route matches the ministry name, Life Groups** —
  the church's printed flyers send people to `nlcbonita.com/lifegroups`. Rename the
  display name, never that path.
- ⚠ **Little Life and Parent Life have unconfirmed details.** They were added because the
  brand proof gives them marks, but the church has not supplied ages, meeting times or
  descriptions. Their `times` deliberately say "ask us" rather than assert an hour. Get
  the real details before anyone leans on those two pages.
- **Gotcha:** Tailwind does not generate a `font-display` utility (name collides with the
  CSS property). The `.font-display` class is defined manually in `globals.css` — that's
  the serif (Playfair Display) heading font. Don't remove it.
- **Brand marks come from `public/logo-mark.png`** — the church's real mark (tree, cross,
  hill in the gold frame). Hero and page-hero watermarks use it directly, and
  `node scripts/generate-brand-icons.mjs` re-renders the apple icon, PWA icons and the
  1024 avatar from it. The hand-traced `nlc-symbol.svg` set was wrong and has been
  deleted — never re-trace the logo, point at the PNG. (`app/favicon.ico` and
  `app/icon.svg` embed the same file and are regenerated by hand when the logo changes.)
- The address is a tap-for-directions link: `app/components/DirectionsLink.tsx` sends
  Android and desktop to the Google Maps universal URL and swaps to maps.apple.com on
  Apple devices, so the built-in Maps app opens.
- Headings are **Playfair Display** (`--font-display-serif`). Fraunces was replaced —
  its wonky, soft-cornered letterforms read as a wobble at display sizes.
- Images are plain `<img>` tags (each needs the eslint-disable comment you'll see nearby).
  Team photos in `public/team/`, logo files `public/logo.png` + `public/logo-mark.png`.
- Life Group cover photos live in `public/groups/<slug>.jpg`, cropped 3:2 from the
  *artwork behind the text* on the church's printed flyers — never the flyer itself, whose
  type is illegible at card size. `GroupCover` uses the photo when the group sets `image`
  and falls back to on-brand illustration otherwise. Any drawn motif must be explicitly
  Christian: the owner rejected the generic ♀/♂ symbols that used to sit on Women's and
  Men's Ministry.

## Student Life (the /students pages)

Both languages render one shared component, `app/components/StudentsPage.tsx`, with all
words supplied as a typed `copy` object from `app/students/page.tsx` and
`app/es/students/page.tsx`. **Add content to the component and to both copy objects** —
that's how the two languages are kept from drifting.

Content and photos come from the church's own student Instagram,
`instagram.com/nlc_bonita_students`, and the printed Student Ministry Calendar:

- **MDWK** is the brand name for Wednesday student night — *Worship - Message - Small
  Groups*, 6th-12th grade, **6:00-8:00 PM** (the family dinner in the gym runs
  6:00-6:30 PM inside that window). Don't rename it "Student Life Wednesdays".
- **S.N.T. (Sunday Night Thang)** is the roughly monthly Sunday-night event: Fiesta Game
  Night, Bonfire & Cookout, Super Bowl Party, Underground Church, Kickball, Worship
  Night, Dodgeball, Pool Party, Pontoon Day, the annual Lock-In.
- **Revolution** is the stated vision — "a spiritual revival among the students of
  Southwest Florida and beyond" — carried by the equation **mass x velocity = momentum**
  and the theme verse **1 Timothy 4:12**. All three are printed on the calendar.
- Annual trip rhythm: Fall Escape (Camp Gilead, FL) - Winter Retreat (Camp Crosspoint,
  Pelham, GA) - June mission trip (Bayamon, Puerto Rico) - Student Life Kids Camp (SEU,
  Lakeland) - Word of Life Youth Camp.
- ⚠ **The page deliberately names seasons, not dates.** The 2025-26 calendar has expired
  and the church has not published 2026-27 dates. Do not invent dates; when the new
  calendar arrives, add real ones to `trips.items` in both languages.
- Photos live in `public/students/` — crops from that Instagram feed (`hero.jpg`,
  `group.jpg`, `baptism.jpg`, `wednesday.jpg`, `camp.jpg`, `retreat.jpg`, `mission.jpg`,
  `bus-rick.jpg`). Source media is in the sibling `NLC-students/` folder, outside the repo.
- Pastor Rick's student-ministry contact is `rick@rickfutch.com` / (615) 202-4580 — that
  is what the calendar prints, and it is different from the church office number.

## Live-data embeds (do not hardcode replacements)

These stay current with zero maintenance — never replace them with a pinned video ID:

- Latest sermon players embed the church's YouTube **uploads playlist**
  `UUtWBqHJ4TH87p1_8zU_gz9w` (newest video always plays first). Used on the home and
  sermons pages, both languages.
- Students page music embeds: Hillsong Young & Free `UUaf7q8YEniBFuoIwxiLK5sw`,
  Elevation Rhythm `UUQkkUENA70kTn495yEj6TwQ`.

## Facts that must never drift (preflight enforces most of these)

- Address: 3971 Via Del Rey, Bonita Springs, FL 34134
- Phone: (239) 992-2952 · Email: communications@nlcbonita.com
- Sundays: Life Groups 9:45–10:30 AM, then Worship 11:00 AM — in that order, everywhere.
  Groups come *before* the service; never write "right after worship".
- Wednesdays: **family-friendly dinner in the gym 6:00–6:30 PM** (state this everywhere
  Wednesday nights appear), then Life Groups 6:00 PM · Student Life (MDWK, 6th–12th) 6:00–8:00 PM ·
  Kidz Klub (K–5th) 6:00–8:00 PM. Wednesday is never kids-only.
- Bus ministry: the church buses K–12 students across Bonita on Wednesday nights —
  call (239) 992-2952 for pickup. Mention it wherever kids/students Wednesdays appear.
- Office: Mon–Thu 9 AM–4 PM
- Online giving: https://onrealm.org/NewLifeChurchBonitaSprings/-/form/give/now
- Socials: facebook.com/nlcbonita · instagram.com/nlcbonita · youtube.com/@NLCBonita
  Students have their own: instagram.com/nlc_bonita_students ·
  facebook.com/NLCBStudents · Kids: facebook.com/newlifekidsbonita
- Footer credit "Website donated with ♥ by aidreambuilders.com" must remain.
- Pastors: James Julian (Senior), Rick Futch (Associate, Worship & Next Gen).
  Team: Amanda (Office Administrator · Pastoral Ministry Team), Christine (Bonita
  Springs Academy Director). Photos in `public/team/` match these names — do not swap them.
- Age bands, used consistently in both languages: Kids Life K–5th · Student Life 6th–12th ·
  YAC (Young Adult Collective) is for **young professionals** — never print an age range.
- Schools: Bonita Springs Academy (infants 6 weeks – VPK, a ministry of the church,
  bonitaspringsacademy.com) and Grace Classical Academy (K–8th, wearegca.com). The age
  split is the point — BSA is a preschool, GCA is not.

- "Find Your Group" sign-up form: https://forms.gle/niy27TnyfFqcC8iZ6 (the URL the printed
  flyers point to). Linked from the groups hub and every group page.
- YAC meets in The Gym — 9:30 AM coffee, donuts and pastries, 9:45 AM Bible study.

## Where events live

Dated events are defined once in `app/lib/events.ts` as `eventsEn` / `eventsEs` (same `id`
in both) and rendered by the `EventsCalendar` client component on `/events`. Dates are plain
ISO strings; "today" is computed in the browser, never at build time, so a static build never
goes stale. The standing weekly rhythm (Wednesday dinner, groups, Sunday) lives in the page
labels, and `wednesdayDinner` / `busMinistry` / `groupSignupForm` in `app/lib/groups.ts` are
the single source for those three facts everywhere they appear.

## Where group content lives

All Life Groups — including the kids and student ones — are defined once in
`app/lib/groups.ts` as `groupsEn` / `groupsEs`, and rendered by the `GroupFinder`
client component on `/life-groups`. Add or edit a group **there**, in both arrays,
and both languages stay in sync. Don't hardcode a group into a page.

## Voice & style decisions the owner has already made (don't relitigate)

- Bright, colorful, logo-derived palette. The owner rejected both a dark theme and a
  washed-out white one — keep sections tinted (`sea-100`, `sage-100`, `gold-100`).
- Humor is welcome but must be **biblical wit, never slang or corny** (e.g. "Psalm 150
  said it, not us", "the fishermen dropped their nets with less notice"). No "pull up",
  no meme-speak, minimal emoji.
- No Facebook timeline embed widgets — the owner explicitly rejected them. Social presence
  is branded follow cards only.
- Do not add cookie banners, popups, or newsletter modals.

## Local dev

`npm run dev` → http://localhost:3000 (a `.claude/launch.json` config named `nlc-dev`
exists for browser preview). Test mobile (375px) and tablet (768px) widths for layout
changes — the site must never scroll horizontally.


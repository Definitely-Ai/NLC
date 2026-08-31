import Link from "next/link";
import BrandIcon, { type BrandIconName } from "./BrandIcon";

/**
 * Bespoke layout for the Kidz Life group page.
 *
 * Kidz Life keeps its `/life-groups/kids-life` URL and its structured data —
 * only the presentation changes. The `[slug]` route swaps GroupDetail for this
 * component for that one slug; every other group still renders GroupDetail.
 *
 * Same shape as `StudentsPage`: both languages render this one component and
 * supply the words through a typed `copy` object, so they cannot drift.
 *
 * `gallery` is optional and deliberately unset today — the church has not
 * supplied Kidz Life media (there is nothing in /public/groups for it, and no
 * export of facebook.com/newlifekidsbonita). It takes both stills and short
 * clips. To switch it on: put the files in /public/kids, add a `gallery` block
 * to both copy objects in `lib/kidsCopy.ts`, and the section appears.
 *
 * Do NOT fill it with photos from the student ministry — Student Life is
 * 6th–12th grade and this page is K–5th; a parent reading it would be misled
 * about who is actually in the room.
 */

export type KidsCopy = {
  backHref: string;
  imNewHref: string;
  back: string;
  hero: {
    kicker: string;
    line1: string;
    line2: string;
    lead: string;
    ctaVisit: string;
    ctaFacebook: string;
  };
  ticker: string[];
  verse: { text: string; ref: string; tagline: string; body: string };
  rhythm: {
    heading: string;
    intro: string;
    klub: {
      badge: string;
      title: string;
      when: string;
      body: string;
      pills: string[];
    };
    sunday: { badge: string; title: string; when: string; body: string };
    dinner: { badge: string; title: string; body: string };
    bus: { badge: string; title: string; body: string; call: string };
  };
  night: { kicker: string; title: string; body: string; beats: string[] };
  vibesHeading: string;
  vibes: Array<{ icon: BrandIconName; title: string; text: string }>;
  bigNights: { kicker: string; title: string; body: string; items: string[] };
  parents: {
    kicker: string;
    title: string;
    intro: string;
    points: string[];
    phoneLabel: string;
  };
  gallery?: {
    kicker: string;
    title: string;
    body: string;
    /**
     * A still, or a short clip. A clip needs `poster` (a frame to show before
     * it loads) and plays muted, looping and inline — no sound fires at a
     * parent unprompted, and it degrades to the poster if it cannot autoplay.
     */
    shots: Array<{
      src: string;
      alt: string;
      video?: boolean;
      poster?: string;
    }>;
  };
  cta: { title: string; body: string; button: string; facebook: string };
};

const FACEBOOK = "https://www.facebook.com/newlifekidsbonita";

/** The cross-and-paper-planes motif Kidz Life already uses on its group card. */
function KidsMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 220"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g>
        <path
          d="M200 36v128M164 92h72"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <ellipse
          cx="130"
          cy="82"
          rx="26"
          ry="14"
          fill="currentColor"
          opacity="0.45"
          transform="rotate(-32 130 82)"
        />
        <ellipse
          cx="106"
          cy="132"
          rx="26"
          ry="14"
          fill="currentColor"
          opacity="0.3"
          transform="rotate(18 106 132)"
        />
        <ellipse
          cx="272"
          cy="92"
          rx="26"
          ry="14"
          fill="currentColor"
          opacity="0.4"
          transform="rotate(28 272 92)"
        />
        <ellipse
          cx="296"
          cy="142"
          rx="26"
          ry="14"
          fill="currentColor"
          opacity="0.25"
          transform="rotate(-20 296 142)"
        />
        <path
          d="M110 192c32-28 62-28 90-28s58 0 90 28z"
          fill="currentColor"
          opacity="0.25"
        />
      </g>
    </svg>
  );
}

export default function KidsPage({ copy }: { copy: KidsCopy }) {
  const { hero, verse, rhythm, night, bigNights, parents, gallery, cta } = copy;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-sea-950">
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(46rem 28rem at 88% -10%, rgba(82,175,130,0.65) 0%, transparent 60%), radial-gradient(40rem 26rem at -6% 108%, rgba(17,163,169,0.6) 0%, transparent 60%), linear-gradient(160deg, #062a31 0%, #0b4c57 50%, #0d6470 100%)",
          }}
        />
        <KidsMotif className="animate-float absolute top-1/2 right-[-4rem] hidden w-[34rem] -translate-y-1/2 text-sea-300/25 lg:block" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-36 pb-24">
          <Link
            href={copy.backHref}
            className="animate-fade-up text-sm font-semibold text-sea-200 hover:text-white"
          >
            ← {copy.back}
          </Link>
          <p className="animate-fade-up delay-100 mt-6 text-sm font-bold tracking-[0.3em] text-sage-300 uppercase">
            {hero.kicker}
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 font-display text-6xl leading-[0.9] font-bold text-white sm:text-8xl">
            {hero.line1}
            <br />
            <span className="text-sage-400">{hero.line2}</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-xl leading-relaxed text-sea-50/90">
            {hero.lead}
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-4">
            <Link
              href={copy.imNewHref}
              className="rounded-full bg-sage-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-sage-500/30 transition-all hover:scale-105 hover:bg-sage-400"
            >
              {hero.ctaVisit}
            </Link>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              {hero.ctaFacebook}
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Ticker ---------- */}
      <div className="overflow-hidden border-y-4 border-sea-950 bg-sage-500 py-3">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          {[0, 1].map((pass) => (
            <div key={pass} className="flex gap-8" aria-hidden={pass === 1}>
              {copy.ticker.map((word) => (
                <span
                  key={word}
                  className="text-sm font-black tracking-[0.25em] text-white uppercase"
                >
                  {word} <span className="text-sea-900">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- The verse this ministry is built on ---------- */}
      <section className="bg-sea-950 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <figure>
                <blockquote className="font-display text-4xl leading-tight font-bold text-white sm:text-5xl">
                  &ldquo;{verse.text}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold tracking-widest text-sage-300 uppercase">
                  {verse.ref}
                </figcaption>
              </figure>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/5 p-8">
              <p className="font-display text-2xl font-semibold text-sage-300">
                {verse.tagline}
              </p>
              <p className="mt-3 leading-relaxed text-sea-50/85">
                {verse.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Weekly rhythm ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-sea-900">
          {rhythm.heading}
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-sea-800/75">
          {rhythm.intro}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl bg-sea-600 p-9">
            <KidsMotif className="absolute right-[-3rem] bottom-[-3rem] w-72 text-white/15" />
            <div className="relative">
              <p className="text-xs font-bold tracking-[0.3em] text-sage-200 uppercase">
                {rhythm.klub.badge}
              </p>
              <p className="mt-3 font-display text-5xl leading-none font-bold tracking-tight text-white sm:text-6xl">
                {rhythm.klub.title}
              </p>
              <p className="mt-4 text-lg font-bold text-sage-200">
                {rhythm.klub.when}
              </p>
              <p className="mt-3 max-w-md leading-relaxed text-white/90">
                {rhythm.klub.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {rhythm.klub.pills.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-white/35 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl bg-sage-100 p-8">
              <p className="text-xs font-bold tracking-widest text-sage-700 uppercase">
                {rhythm.sunday.badge}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {rhythm.sunday.title}
              </p>
              <p className="mt-1 text-sm font-bold text-sage-700">
                {rhythm.sunday.when}
              </p>
              <p className="mt-2 leading-relaxed text-sea-800/80">
                {rhythm.sunday.body}
              </p>
            </div>
            <div className="rounded-3xl bg-gold-100 p-8">
              <p className="text-xs font-bold tracking-widest text-gold-700 uppercase">
                {rhythm.dinner.badge}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {rhythm.dinner.title}
              </p>
              <p className="mt-2 leading-relaxed text-sea-800/80">
                {rhythm.dinner.body}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-sapphire-700 p-9">
          <p className="text-xs font-bold tracking-widest text-gold-300 uppercase">
            {rhythm.bus.badge}
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-white">
            {rhythm.bus.title}
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed text-white/85">
            {rhythm.bus.body}
          </p>
          <a
            href="tel:+12399922952"
            className="mt-5 inline-block font-bold text-gold-300 hover:text-gold-200"
          >
            {rhythm.bus.call}
          </a>
        </div>
      </section>

      {/* ---------- What a Wednesday holds ---------- */}
      <section className="bg-sea-100 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-sea-700 uppercase">
                {night.kicker}
              </p>
              <h2 className="mt-3 font-display text-4xl leading-tight font-bold text-sea-900">
                {night.title}
              </h2>
              <p className="mt-4 leading-relaxed text-sea-800/80">
                {night.body}
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {night.beats.map((n, i) => (
                <li
                  key={n}
                  className={`flex items-center gap-3 rounded-2xl px-5 py-4 font-bold text-sea-900 shadow-sm transition-transform hover:-translate-y-0.5 ${
                    ["bg-white", "bg-sage-100", "bg-gold-100", "bg-sand-100"][
                      i % 4
                    ]
                  }`}
                >
                  <span className="font-display text-lg text-sage-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Vibe cards ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-sea-900">
          {copy.vibesHeading}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {copy.vibes.map((v, i) => (
            <div
              key={v.title}
              className={`rounded-3xl p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                ["bg-sage-100", "bg-sea-100", "bg-gold-100", "bg-sand-100"][
                  i % 4
                ]
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-200/70 bg-white/70">
                <BrandIcon name={v.icon} size={29} />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-sea-900">
                {v.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sea-800/75">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Optional photo gallery (see file header) ---------- */}
      {gallery && (
        <section className="bg-sea-950 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-xs font-bold tracking-[0.3em] text-sage-300 uppercase">
              {gallery.kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold text-white">
              {gallery.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sea-50/80">{gallery.body}</p>
            <div className="mt-10 grid auto-rows-[14rem] gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.shots.map((s, i) => {
                // The first tile is the anchor: two columns and two rows on
                // desktop, so the rest tile around it without leaving a hole.
                const tile = `h-full w-full rounded-2xl object-cover shadow-lg transition-transform duration-300 hover:scale-[1.02] ${
                  i === 0 ? "row-span-2 sm:col-span-2" : ""
                }`;
                return s.video ? (
                  <video
                    key={s.src}
                    src={s.src}
                    poster={s.poster}
                    aria-label={s.alt}
                    className={tile}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={s.src}
                    src={s.src}
                    alt={s.alt}
                    loading="lazy"
                    className={tile}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ---------- The big Wednesday nights ---------- */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-widest text-gold-600 uppercase">
            {bigNights.kicker}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-sea-900">
            {bigNights.title}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-sea-800/75">
            {bigNights.body}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {bigNights.items.map((item, i) => (
              <div
                key={item}
                className={`rounded-2xl p-7 shadow-sm ${
                  ["bg-gold-100", "bg-sage-100", "bg-sea-100"][i % 3]
                }`}
              >
                <p className="font-display text-xl font-semibold text-sea-900">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Parents ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="rounded-3xl bg-sea-900 p-10">
          <p className="text-xs font-bold tracking-widest text-sage-300 uppercase">
            {parents.kicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {parents.title}
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-sea-50/85">
            {parents.intro}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {parents.points.map((p) => (
              <li
                key={p}
                className="flex gap-3 rounded-2xl bg-white/5 p-5 leading-relaxed text-sea-50/90"
              >
                <span aria-hidden="true" className="font-bold text-sage-300">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a
            href="tel:+12399922952"
            className="mt-8 inline-block font-bold text-sage-300 hover:text-sage-200"
          >
            {parents.phoneLabel}
          </a>
        </div>

        <div className="mt-6 flex flex-col justify-center rounded-3xl bg-gradient-to-br from-sage-500 to-sea-700 p-10 text-center">
          <p className="font-display text-3xl font-bold text-white sm:text-4xl">
            {cta.title}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">{cta.body}</p>
          <div className="mx-auto mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href={copy.imNewHref}
              className="rounded-full bg-white px-8 py-3.5 font-bold text-sea-900 transition-all hover:scale-105"
            >
              {cta.button}
            </Link>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/60 px-8 py-3.5 font-bold text-white transition-colors hover:bg-white/10"
            >
              {cta.facebook}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

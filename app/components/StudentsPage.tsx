import Link from "next/link";
import BrandIcon, { type BrandIconName } from "./BrandIcon";

/**
 * Shared layout for /students and /es/students.
 *
 * Content comes from the church's own Student Ministry Instagram
 * (instagram.com/nlc_bonita_students): the MDWK Wednesday brand, S.N.T.
 * (Sunday Night Thang), the "Revolution — mass × velocity = momentum" vision
 * with 1 Timothy 4:12 as the theme verse, and the annual trip/camp rhythm off
 * the printed Student Ministry Calendar. Photos in /public/students are crops
 * from that same feed.
 *
 * Both languages render this one component so the two pages can never drift
 * structurally — only the words in `copy` change.
 */

export type StudentsCopy = {
  locale: "en" | "es";
  hero: {
    kicker: string;
    line1: string;
    line2: string;
    lead: string;
    ctaVisit: string;
    ctaInstagram: string;
    ctaFacebook: string;
    heroAlt: string;
  };
  ticker: string[];
  revolution: {
    kicker: string;
    equation: string;
    title: string;
    body: string;
    verse: string;
    verseRef: string;
  };
  rhythm: {
    heading: string;
    intro: string;
    mdwk: {
      badge: string;
      title: string;
      when: string;
      body: string;
      pills: string[];
      alt: string;
    };
    sunday: { badge: string; title: string; when: string; body: string };
    dinner: { badge: string; title: string; body: string };
    bus: { badge: string; title: string; body: string; call: string; alt: string };
  };
  snt: {
    kicker: string;
    title: string;
    body: string;
    nights: string[];
    note: string;
  };
  vibesHeading: string;
  vibes: Array<{ icon: BrandIconName; title: string; text: string }>;
  trips: {
    kicker: string;
    title: string;
    intro: string;
    items: Array<{ when: string; name: string; where: string }>;
    tbaHeading: string;
    tba: string[];
    datesNote: string;
    photoAlt: string;
  };
  gallery: {
    kicker: string;
    title: string;
    body: string;
    cta: string;
    shots: Array<{ src: string; alt: string }>;
  };
  music: { kicker: string; title: string; body: string; hy: string; er: string };
  parents: {
    kicker: string;
    title: string;
    body: string;
    phoneLabel: string;
    contactKicker: string;
    contactRole: string;
  };
  cta: { title: string; body: string; button: string };
  links: { imNew: string };
};

const INSTAGRAM = "https://www.instagram.com/nlc_bonita_students/";
const FACEBOOK = "https://www.facebook.com/NLCBStudents";
const RICK_EMAIL = "rick@rickfutch.com";
const RICK_PHONE = "(615) 202-4580";
const RICK_TEL = "+16152024580";

export default function StudentsPage({ copy }: { copy: StudentsCopy }) {
  const { hero, revolution, rhythm, snt, trips, gallery, music, parents, cta } =
    copy;

  return (
    <>
      {/* ---------- Hero: real students, not a stock gradient ---------- */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-sea-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/students/hero.jpg"
          alt={hero.heroAlt}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(45rem 26rem at 88% -8%, rgba(250,202,120,0.55) 0%, transparent 60%), radial-gradient(40rem 26rem at -6% 108%, rgba(82,175,130,0.5) 0%, transparent 60%), linear-gradient(160deg, rgba(6,42,49,0.92) 0%, rgba(9,61,71,0.72) 45%, rgba(6,42,49,0.95) 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-36 pb-24">
          <p className="animate-fade-up text-sm font-bold tracking-[0.3em] text-gold-400 uppercase">
            {hero.kicker}
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 font-display text-6xl leading-[0.9] font-bold text-white sm:text-8xl">
            {hero.line1}
            <br />
            <span className="text-gold-500">{hero.line2}</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-xl leading-relaxed text-sea-50/90">
            {hero.lead}
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-4">
            <Link
              href={copy.links.imNew}
              className="rounded-full bg-gold-500 px-8 py-4 text-lg font-bold text-sea-950 shadow-lg shadow-gold-500/30 transition-all hover:scale-105 hover:bg-gold-400"
            >
              {hero.ctaVisit}
            </Link>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
            >
              {hero.ctaInstagram}
            </a>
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
      <div className="overflow-hidden border-y-4 border-sea-950 bg-gold-500 py-3">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          {[0, 1].map((pass) => (
            <div key={pass} className="flex gap-8" aria-hidden={pass === 1}>
              {copy.ticker.map((word) => (
                <span
                  key={word}
                  className="text-sm font-black tracking-[0.25em] text-sea-950 uppercase"
                >
                  {word} <span className="text-sea-700">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Revolution: the vision, straight off the calendar ---------- */}
      <section className="bg-sea-950 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">
                {revolution.kicker}
              </p>
              <p className="mt-4 font-display text-4xl leading-tight font-bold text-white sm:text-5xl">
                {revolution.equation}
              </p>
              <h2 className="mt-6 font-display text-2xl font-semibold text-gold-300">
                {revolution.title}
              </h2>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-sea-50/85">
                {revolution.body}
              </p>
            </div>
            <figure className="rounded-3xl border border-white/15 bg-white/5 p-8">
              <blockquote className="font-display text-xl leading-relaxed text-white italic">
                &ldquo;{revolution.verse}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-bold tracking-widest text-gold-300 uppercase">
                {revolution.verseRef}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- The weekly rhythm: MDWK + Sunday + dinner + bus ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-sea-900">
          {rhythm.heading}
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-sea-800/75">
          {rhythm.intro}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* MDWK — the headline night */}
          <div className="relative overflow-hidden rounded-3xl bg-sea-950 p-9">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/students/wednesday.jpg"
              alt={rhythm.mdwk.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-sea-950 via-sea-950/80 to-sea-950/30"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">
                {rhythm.mdwk.badge}
              </p>
              <p className="mt-3 font-display text-6xl leading-none font-bold tracking-tight text-white sm:text-7xl">
                {rhythm.mdwk.title}
              </p>
              <p className="mt-4 text-lg font-bold text-gold-300">
                {rhythm.mdwk.when}
              </p>
              <p className="mt-3 max-w-md leading-relaxed text-sea-50/85">
                {rhythm.mdwk.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {rhythm.mdwk.pills.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase"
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

        {/* Bus ministry */}
        <div className="mt-6 grid overflow-hidden rounded-3xl bg-sapphire-700 md:grid-cols-[1fr_1fr]">
          <div className="p-9">
            <p className="text-xs font-bold tracking-widest text-gold-300 uppercase">
              {rhythm.bus.badge}
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-white">
              {rhythm.bus.title}
            </p>
            <p className="mt-3 leading-relaxed text-white/85">
              {rhythm.bus.body}
            </p>
            <a
              href="tel:+12399922952"
              className="mt-5 inline-block font-bold text-gold-300 hover:text-gold-200"
            >
              {rhythm.bus.call}
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/students/bus-rick.jpg"
            alt={rhythm.bus.alt}
            className="h-64 w-full object-cover md:h-full"
          />
        </div>
      </section>

      {/* ---------- S.N.T. ---------- */}
      <section className="bg-sea-100 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-sea-700 uppercase">
                {snt.kicker}
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none font-bold text-sea-900">
                S.N.T.
              </h2>
              <p className="mt-2 font-display text-xl text-sea-700 italic">
                {snt.title}
              </p>
              <p className="mt-4 leading-relaxed text-sea-800/80">{snt.body}</p>
              <p className="mt-4 text-sm font-semibold text-sea-700">
                {snt.note}
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {snt.nights.map((n, i) => (
                <li
                  key={n}
                  className={`flex items-center gap-3 rounded-2xl px-5 py-4 font-bold text-sea-900 shadow-sm transition-transform hover:-translate-y-0.5 ${
                    ["bg-white", "bg-gold-100", "bg-sage-100", "bg-sand-100"][
                      i % 4
                    ]
                  }`}
                >
                  <span className="font-display text-lg text-sea-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- What it's actually like ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-sea-900">
          {copy.locale === "es"
            ? "Cómo es en realidad"
            : "What it's actually like"}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {copy.vibes.map((v, i) => (
            <div
              key={v.title}
              className={`rounded-3xl p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                ["bg-sea-100", "bg-gold-100", "bg-sage-100", "bg-sand-100"][i % 4]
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

      {/* ---------- Trips, camps and retreats ---------- */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-widest text-gold-600 uppercase">
            {trips.kicker}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-sea-900">
            {trips.title}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-sea-800/75">
            {trips.intro}
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
            <ul className="divide-y divide-sea-200 overflow-hidden rounded-3xl bg-white shadow-sm">
              {trips.items.map((t) => (
                <li
                  key={t.name}
                  className="flex flex-wrap items-baseline gap-x-4 gap-y-1 p-6"
                >
                  <span className="w-full text-xs font-bold tracking-widest text-gold-600 uppercase sm:w-40">
                    {t.when}
                  </span>
                  <span className="font-display text-xl font-semibold text-sea-900">
                    {t.name}
                  </span>
                  <span className="text-sm text-sea-800/70">{t.where}</span>
                </li>
              ))}
            </ul>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/students/retreat.jpg"
                  alt={trips.photoAlt}
                  className="h-44 w-full rounded-2xl object-cover shadow-sm"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/students/camp.jpg"
                  alt={trips.photoAlt}
                  className="h-44 w-full rounded-2xl object-cover shadow-sm"
                />
              </div>
              <div className="rounded-2xl border border-dashed border-sea-300 bg-white/70 p-7">
                <h3 className="font-display text-xl font-semibold text-sea-900">
                  {trips.tbaHeading}
                </h3>
                <ul className="mt-3 space-y-2 text-sea-800/75">
                  {trips.tba.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm font-semibold text-sea-700">
                  {trips.datesNote}{" "}
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sapphire-600 underline underline-offset-2"
                  >
                    @nlc_bonita_students
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Gallery straight off the feed ---------- */}
      <section className="bg-sea-950 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">
            {gallery.kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white">
            {gallery.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sea-50/80">{gallery.body}</p>

          {/* The first shot is the anchor — two columns wide and two rows tall
              on desktop, so the rest tile in around it without leaving a hole. */}
          <div className="mt-10 grid auto-rows-[14rem] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.shots.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                loading="lazy"
                className={`h-full w-full rounded-2xl object-cover shadow-lg transition-transform duration-300 hover:scale-[1.02] ${
                  i === 0 ? "row-span-2 sm:col-span-2" : ""
                }`}
              />
            ))}
          </div>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-gold-500 px-8 py-4 font-bold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
          >
            {gallery.cta}
          </a>
        </div>
      </section>

      {/* ---------- Music ---------- */}
      <section className="bg-sea-900 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">
            {music.kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white">
            {music.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sea-50/80">{music.body}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-display text-xl font-semibold text-gold-300">
                {music.hy}
              </p>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <iframe
                  title="Hillsong Young &amp; Free"
                  src="https://www.youtube.com/embed/videoseries?list=UUaf7q8YEniBFuoIwxiLK5sw"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <p className="mb-3 font-display text-xl font-semibold text-gold-300">
                {music.er}
              </p>
              <div className="aspect-video overflow-hidden rounded-2xl shadow-xl">
                <iframe
                  title="Elevation Rhythm"
                  src="https://www.youtube.com/embed/videoseries?list=UUQkkUENA70kTn495yEj6TwQ"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Parents + Pastor Rick + CTA ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="text-xs font-bold tracking-widest text-gold-600 uppercase">
              {parents.kicker}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-sea-900">
              {parents.title}
            </h3>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              {parents.body}{" "}
              <a href="tel:+12399922952" className="font-semibold text-gold-600">
                {parents.phoneLabel}
              </a>
              .
            </p>
          </div>

          <div className="rounded-3xl bg-sea-900 p-9">
            <p className="text-xs font-bold tracking-widest text-gold-300 uppercase">
              {parents.contactKicker}
            </p>
            <div className="mt-4 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/team/rick.jpg"
                alt="Rick Futch"
                className="h-20 w-20 rounded-full object-cover ring-2 ring-gold-400"
              />
              <div>
                <p className="font-display text-2xl font-semibold text-sand-50">
                  Rick Futch
                </p>
                <p className="text-sm text-sand-100/70">
                  {parents.contactRole}
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={`mailto:${RICK_EMAIL}`}
                className="font-semibold text-gold-300 hover:text-gold-200"
              >
                {RICK_EMAIL}
              </a>
              <a
                href={`tel:${RICK_TEL}`}
                className="font-semibold text-gold-300 hover:text-gold-200"
              >
                {RICK_PHONE}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-center rounded-3xl bg-gradient-to-br from-sea-700 to-sea-900 p-10 text-center">
          <p className="font-display text-3xl font-bold text-white sm:text-4xl">
            {cta.title}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sea-50/85">{cta.body}</p>
          <Link
            href={copy.links.imNew}
            className="mx-auto mt-6 w-fit rounded-full bg-gold-500 px-8 py-3.5 font-bold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
          >
            {cta.button}
          </Link>
        </div>
      </section>
    </>
  );
}

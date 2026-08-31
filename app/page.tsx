import Link from "next/link";
import Image from "next/image";
import BrandIcon, { type BrandIconName } from "./components/BrandIcon";
import FamilyMark, { type FamilyMarkName } from "./components/FamilyMark";
import DirectionsLink from "./components/DirectionsLink";
import { createPageMetadata } from "./lib/metadata";
import jamesPhoto from "../public/team/james.jpg";

export const metadata = createPageMetadata({
  title: "New Life Church Bonita Springs, FL | Sundays 9:45 & 11 AM",
  description:
    "New Life Church in Bonita Springs, FL: Sundays Life Groups 9:45–10:30 AM, then Worship at 11:00 AM, at 3971 Via Del Rey. Come as you are — English and Spanish site.",
  path: "/",
  locale: "en",
});

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://nlc-rust.vercel.app/#webpage",
      url: "https://nlc-rust.vercel.app/",
      name: "New Life Church Bonita Springs, FL | Sundays 9:45 & 11 AM",
      inLanguage: "en-US",
      isPartOf: { "@id": "https://nlc-rust.vercel.app/#church" },
      about: { "@id": "https://nlc-rust.vercel.app/#church" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://nlc-rust.vercel.app/",
        },
      ],
    },
  ],
};

/**
 * The ministries, in Family Life order. The five that carry a Family Life mark
 * show it in place of the line icon; the rest keep their brand icon and take a
 * supporting colour from the same palette.
 */
const ministries: Array<{
  title: string;
  text: string;
  icon: BrandIconName;
  accent: string;
  mark?: FamilyMarkName;
}> = [
  {
    title: "Little Life",
    text: "Infants through Pre-K. A calm, clean, well-staffed room, and screened volunteers who will learn your child's name and yours.",
    icon: "kids",
    accent: "bg-sage-500",
    mark: "little",
  },
  {
    title: "Kidz Life",
    text: "K–5th grade. A safe, fun place where kids discover Jesus at their level — Sundays at 9:45 AM, plus Kidz Klub on Wednesday nights.",
    icon: "kids",
    accent: "bg-sea-500",
    mark: "kidz",
  },
  {
    title: "Student Life",
    text: "6th–12th grade. Middle and high schoolers growing in faith and friendship, led by leaders who genuinely care.",
    icon: "students",
    accent: "bg-gold-500",
    mark: "student",
  },
  {
    title: "Life Groups",
    text: "Sundays 9:45–10:30 AM and Wednesdays at 6 PM — where the sermon becomes a conversation and rows become relationships.",
    icon: "groups",
    accent: "bg-sapphire-500",
    mark: "group",
  },
  {
    title: "Parent Life",
    text: "Parenting is discipleship nobody gets to opt into. Parents at every stage, working it out together around Scripture.",
    icon: "groups",
    accent: "bg-sea-900",
    mark: "parent",
  },
  {
    title: "Women's Ministry",
    text: "Bible study, prayer, and real community — women encouraging women in every season of life.",
    icon: "women",
    accent: "bg-sage-600",
  },
  {
    title: "Men's Ministry",
    text: "Iron sharpening iron. Men gathering around the Word, breakfast, and honest conversation.",
    icon: "men",
    accent: "bg-sea-700",
  },
  {
    title: "Worship & Music",
    text: "Christ-centered worship led by Pastor Rick Futch and a team that loves pointing people to Jesus.",
    icon: "worship",
    accent: "bg-sea-600",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(56rem 34rem at 88% -6%, #3ebac0 0%, transparent 58%), radial-gradient(46rem 30rem at -6% 106%, #faca78 0%, transparent 56%), radial-gradient(52rem 34rem at 54% 116%, #74c29b 0%, transparent 55%), linear-gradient(158deg, #f0fafa 0%, #b3e5e7 52%, #f6f2ea 100%)",
          }}
        />
        <Image
          src="/logo-mark.png"
          alt=""
          aria-hidden="true"
          width={320}
          height={543}
          unoptimized
          className="animate-float absolute right-[-4rem] top-1/2 hidden w-[26rem] -translate-y-1/2 opacity-[0.14] lg:block"
        />

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-20">
          <p className="animate-fade-up text-xs font-semibold tracking-[0.22em] text-sage-600 uppercase">
            New Life Church · Bonita Springs, Florida
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 max-w-3xl font-display text-5xl leading-[1.05] font-semibold text-sea-900 sm:text-7xl">
            We Love{" "}
            <span className="text-sage-600">Bonita</span>
            <span className="text-gold-500">.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-relaxed text-sea-800/80">
            We exist to make disciples of Jesus Christ in Bonita and beyond —
            loving God wholeheartedly, learning His Word faithfully, and living
            for His glory every day.
          </p>
          <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/im-new"
              className="rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Plan Your Visit
            </Link>
            <Link
              href="/sermons"
              className="rounded-full border border-sea-300 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              Watch a Sermon
            </Link>
          </div>

          <div className="animate-fade-up delay-300 mt-14 inline-flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-sea-100 bg-white/80 px-6 py-4 shadow-sm backdrop-blur-sm">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Sundays
              </p>
              <p className="mt-0.5 font-display text-xl text-sea-900">
                Life Groups 9:45 AM · Worship 11:00 AM
              </p>
            </div>
            <div className="hidden h-10 w-px bg-sea-100 sm:block" />
            <DirectionsLink
              label="Get directions to 3971 Via Del Rey, Bonita Springs, FL"
              className="group text-sm text-sea-800/75 underline decoration-sea-300 decoration-dotted underline-offset-4 transition-colors hover:text-sea-900 hover:decoration-gold-500"
            >
              3971 Via Del Rey, Bonita Springs, FL
              <span className="ml-1.5 whitespace-nowrap font-semibold text-gold-600 group-hover:text-sea-900">
                Directions →
              </span>
            </DirectionsLink>
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div className="overflow-hidden bg-gold-500 py-3" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center">
              {[
                "We Love Bonita",
                "Sundays · 11:00 AM",
                "Come as you are",
                "The coffee's ready",
                "Kids love it here",
                "We'll save you a seat",
              ].map((m) => (
                <span
                  key={m}
                  className="flex items-center font-display text-lg font-semibold text-sea-950"
                >
                  <span className="px-6">{m}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-sea-900/60">
                    <path d="M12 2c1 5 4 8 10 10-6 2-9 5-10 10-1-5-4-8-10-10 6-2 9-5 10-10z" />
                  </svg>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Our Mission
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-semibold text-sea-900 sm:text-5xl">
              Disciples of Jesus, in Bonita and beyond.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-sea-800/80">
              &ldquo;Him we proclaim, warning everyone and teaching everyone
              with all wisdom, that we may present everyone mature in
              Christ.&rdquo;
              <span className="mt-1 block font-display text-sea-600 italic">
                — Colossians 1:28
              </span>
            </p>
            <p className="mt-5 leading-relaxed text-sea-800/80">
              Everything we do flows from that one mission. Whether it&apos;s
              Sunday worship, a Life Group table, or serving our
              neighbors across Bonita Springs — we&apos;re here to help people
              know Jesus and grow to be like Him.
            </p>
            <p className="mt-5 leading-relaxed text-sea-800/80">
              We meet at 3971 Via Del Rey in Bonita Springs, FL, and this site
              is written in English and Spanish — visit{" "}
              <Link href="/es" className="font-semibold text-gold-600 hover:text-gold-500">
                nlc-rust.vercel.app/es
              </Link>{" "}
              for Nueva Vida en español.
            </p>
            <Link
              href="/who-we-are"
              className="mt-7 inline-block font-semibold text-gold-600 hover:text-gold-500"
            >
              Meet our church →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            {[
              ["Love God", "wholeheartedly — worship that centers on Christ, not us."],
              ["Learn His Word", "faithfully — verse by verse, Sunday by Sunday."],
              ["Live for His Glory", "every day — at home, at work, across Bonita."],
            ].map(([t, d], i) => (
              <div
                key={t}
                className={`rounded-2xl p-6 shadow-sm ${["bg-sea-100","bg-gold-100","bg-sage-100"][i]} ${
                  i === 1 ? "sm:translate-x-6" : ""
                }`}
              >
                <p className="font-display text-2xl font-semibold text-sea-800">
                  {t}
                </p>
                <p className="mt-1.5 text-sea-800/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section className="bg-sea-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Ministries
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              A place for every person, every age.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((m) => (
              <div
                key={m.title}
                className="group overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
              >
                <div className={`h-1.5 w-full ${m.accent}`} />
                <div className="p-7">
                {m.mark ? (
                  <FamilyMark
                    name={m.mark}
                    size={48}
                    className="shadow-sm transition-transform group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-100 bg-sand-50 shadow-sm transition-all group-hover:scale-105 group-hover:border-gold-300 group-hover:bg-gold-100">
                    <BrandIcon name={m.icon} size={28} />
                  </div>
                )}
                <p className="mt-5 font-display text-xl font-semibold text-sea-900">
                  {m.title}
                </p>
                <p className="mt-2 leading-relaxed text-sea-800/75">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/life-groups"
              className="rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Find Your Group
            </Link>
            <Link
              href="/events"
              className="rounded-full border-2 border-sea-700/30 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:bg-white"
            >
              See What&apos;s Coming Up
            </Link>
            <Link
              href="/schools"
              className="rounded-full border-2 border-sea-700/30 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:bg-white"
            >
              Meet the Schools
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 text-sea-800/75">
            <p>
              Two Christian schools call this campus home —{" "}
              <span className="font-semibold text-sea-900">
                Bonita Springs Academy
              </span>{" "}
              (infants – VPK) and{" "}
              <span className="font-semibold text-sea-900">
                Grace Classical Academy
              </span>{" "}
              (K – 8th).
            </p>
          </div>
        </div>
      </section>

      {/* Pastor quote */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="overflow-hidden rounded-3xl bg-sea-900 px-8 py-14 text-center sm:px-16">
          <p className="mx-auto max-w-3xl font-display text-3xl leading-snug text-sand-50 sm:text-4xl">
            &ldquo;Church isn&apos;t a building you visit — it&apos;s a family
            you belong to. Come as you are. We&apos;ll save you a seat.&rdquo;
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <Image
              src={jamesPhoto}
              alt="Pastor James Julian"
              placeholder="blur"
              sizes="56px"
              className="h-14 w-14 rounded-full border-2 border-gold-500 object-cover object-top"
            />
            <p className="font-display text-sage-300 italic">
              Pastor James Julian · Senior Pastor
            </p>
          </div>
          <Link
            href="/who-we-are"
            className="mt-8 inline-block rounded-full bg-sand-50 px-7 py-3 font-semibold text-sea-900 transition-transform hover:scale-105"
          >
            Meet Our Pastors
          </Link>
        </div>
      </section>

      {/* Latest sermon + social */}
      <section className="bg-sea-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Sermons Online
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
                Missed a Sunday? Watch it here.
              </h2>
              <p className="mt-4 leading-relaxed text-sea-800/75">
                Every message is on YouTube — verse-by-verse teaching you can
                watch, share, and revisit all week long.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/sermons"
                  className="rounded-full bg-sea-700 px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:bg-sea-800"
                >
                  All Sermons
                </Link>
                <a
                  href="https://www.youtube.com/@NLCBonita?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
                >
                  Subscribe
                </a>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <p className="text-sm font-semibold text-sea-800">Follow us:</p>
                {[
                  ["Facebook", "https://www.facebook.com/nlcbonita", "M13.5 21v-7h2.5l.5-3h-3V9.1c0-.9.3-1.6 1.7-1.6H17V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4 1.5-4 4.1V11H8v3h2.5v7h3z"],
                  ["Instagram", "https://www.instagram.com/nlcbonita", "M12 8.7a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6zm4.2-1.1a.8.8 0 11-1.6 0 .8.8 0 011.6 0zM12 5c-1.9 0-2.1 0-2.8.1-2.5.1-3.9 1.5-4 4C5 9.8 5 10 5 12s0 2.2.1 2.9c.1 2.5 1.5 3.9 4 4 .7.1.9.1 2.9.1s2.2 0 2.9-.1c2.5-.1 3.9-1.5 4-4 .1-.7.1-.9.1-2.9s0-2.2-.1-2.9c-.1-2.5-1.5-3.9-4-4C14.2 5 14 5 12 5z"],
                  ["YouTube", "https://www.youtube.com/@NLCBonita", "M21.6 8.2a2.4 2.4 0 00-1.7-1.7C18.4 6 12 6 12 6s-6.4 0-7.9.4a2.4 2.4 0 00-1.7 1.8C2 9.7 2 12.9 2 12.9s0 3.1.4 4.6a2.4 2.4 0 001.7 1.7c1.5.5 7.9.5 7.9.5s6.4 0 7.9-.4a2.4 2.4 0 001.7-1.7c.4-1.5.4-4.7.4-4.7s0-3.1-.4-4.7zM10 15.6V10.1l5.3 2.8-5.3 2.7z"],
                ].map(([label, href, d]) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-sea-700 text-white transition-colors hover:bg-gold-500 hover:text-sea-950"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d={d} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-sea-900/20 lg:col-span-3">
              <div className="aspect-video w-full">
                <iframe
                  title="New Life Church — latest sermons"
                  src="https://www.youtube.com/embed/videoseries?list=UUtWBqHJ4TH87p1_8zU_gz9w"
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

      {/* Visit CTA */}
      <section className="bg-sage-100 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              This Sunday
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Your first visit, made easy.
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                ["9:45 AM", "Life Groups — coffee in hand, Bible open, real conversation. Wraps at 10:30."],
                ["11:00 AM", "Worship — singing, prayer, and Bible teaching (about 75 minutes)."],
                ["Come as you are", "Flip-flops or Sunday best — you'll fit right in either way."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xs font-bold text-white">
                    ✓
                  </span>
                  <p className="text-sea-800/80">
                    <span className="font-semibold text-sea-900">{t}</span> — {d}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/im-new"
              className="mt-8 inline-block rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              What to Expect
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg shadow-sea-900/10">
            <iframe
              title="Map to New Life Church, 3971 Via Del Rey, Bonita Springs FL"
              src="https://www.google.com/maps?q=3971+Via+Del+Rey,+Bonita+Springs,+FL+34134&output=embed"
              className="h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

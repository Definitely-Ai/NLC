import Link from "next/link";
import BrandIcon from "../components/BrandIcon";
import GroupFinder, { type GroupFinderLabels } from "../components/GroupFinder";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";
import {
  busMinistry,
  groupHref,
  groupSignupForm,
  groupsEn,
  wednesdayDinner,
} from "../lib/groups";

const siteUrl = "https://nlc-rust.vercel.app";

export const metadata = createPageMetadata({
  title: "Life Groups",
  description:
    "Find your Life Group at New Life Church Bonita Springs. Sundays 9:45–10:30 AM and Wednesdays at 6 PM — Kidz Life, Student Life, YAC for young professionals, and adult Bible studies.",
  path: "/life-groups",
  locale: "en",
});

const finderLabels: GroupFinderLabels = {
  stageQuestion: "Who's coming?",
  stageHint: "Pick whichever sounds most like you. You can change it — nothing here is a commitment.",
  whenQuestion: "When can you come?",
  anyone: "Show me everything",
  anytime: "Either night",
  stages: {
    new: "I'm brand new",
    parents: "I have kids",
    teens: "I'm in 6th–12th",
    youngPro: "I'm a young professional",
    couples: "Married or single adult",
    women: "Women",
    men: "Men",
  },
  meetings: {
    sunday: "Sunday mornings",
    wednesday: "Wednesday nights",
    ask: "Ask us",
  },
  countOne: "1 group for you.",
  countMany: "{n} groups for you.",
  empty: "No groups match that combination yet — but there is still a seat for you.",
  reset: "Show all groups",
  meetsIn: "Meets in",
  seeGroup: "See this group",
};

const times = [
  {
    when: "Sunday mornings",
    time: "9:45 – 10:30 AM",
    text: "Every age has a room at the same hour — Kidz Life (K–5th), Student Life (6th–12th), YAC for young professionals, and adult studies. Worship follows at 11:00 AM, so you can do both in one trip.",
    icon: "calendar" as const,
    tint: "bg-sage-100",
  },
  {
    when: "Wednesday nights",
    time: "6:00 PM",
    text: "Kidz Life meets as Kidz Klub (K–5th) until 8:00 PM, Student Life (6th–12th) meets at 6, and the adult studies run alongside them. Come straight from work — nobody is checking what you are wearing.",
    icon: "clock" as const,
    tint: "bg-gold-100",
  },
];

const dinner = wednesdayDinner.en;
const bus = busMinistry.en;
const signUp = groupSignupForm.en;

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Life Groups at New Life Church Bonita Springs",
  inLanguage: "en-US",
  itemListElement: groupsEn.map((g, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: g.name,
    url: `${siteUrl}${groupHref(g, "en")}`,
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Life Groups",
      item: `${siteUrl}/life-groups`,
    },
  ],
};

export default function LifeGroups() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Life Groups"
        title="Find your people."
        subtitle="Circles are better than rows. Every group below is Life Groups — including the ones for kids and students — and each one has its own page so you know exactly what you are walking into."
      />

      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {times.map((t) => (
            <div key={t.when} className={`rounded-2xl p-7 shadow-sm ${t.tint}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sea-200/70 bg-white/70">
                  <BrandIcon name={t.icon} size={25} />
                </span>
                <div>
                  <p className="font-display text-xl font-semibold text-sea-900">
                    {t.when}
                  </p>
                  <p className="text-sm font-semibold tracking-wide text-gold-700">
                    {t.time}
                  </p>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-sea-800/75">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The Wednesday rhythm: dinner first, then a bus for anyone who needs one */}
      <section className="mx-auto max-w-6xl px-5 pt-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-gold-100 p-7">
            <p className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
              {dinner.time} · {dinner.where}
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-sea-900">
              {dinner.title}
            </p>
            <p className="mt-2 leading-relaxed text-sea-800/80">{dinner.text}</p>
          </div>
          <div className="rounded-2xl bg-sea-900 p-7">
            <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
              Wednesdays · K–12th
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-sand-50">
              {bus.title}
            </p>
            <p className="mt-2 leading-relaxed text-sand-100/80">{bus.text}</p>
            <a
              href="tel:+12399922952"
              className="mt-4 inline-block font-semibold text-gold-300 hover:text-gold-200"
            >
              {bus.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-semibold text-sea-900">
          Let&apos;s narrow it down.
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-sea-800/75">
          Two questions and you&apos;ll have a short list. Nothing here is a
          closed circle — visitors are the point.
        </p>
        <div className="mt-8">
          <GroupFinder groups={groupsEn} labels={finderLabels} locale="en" />
        </div>

        <div className="mt-10 grid gap-5 rounded-3xl bg-sea-900 p-8 sm:grid-cols-[1.6fr_1fr] sm:items-center sm:p-10">
          <div>
            <p className="font-display text-2xl font-semibold text-sand-50">
              Not sure where you fit?
            </p>
            <p className="mt-3 text-sand-100/80">
              Fill out the Find Your Group form and we&apos;ll connect you to the
              right room — it takes about a minute. Or just show up Sunday and ask
              anyone wearing a name tag; we&apos;ll walk you there ourselves.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <a
              href={groupSignupForm.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              {signUp.cta}
            </a>
            <Link
              href="/contact"
              className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

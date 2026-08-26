import Link from "next/link";
import BrandIcon from "../components/BrandIcon";
import GroupFinder, { type GroupFinderLabels } from "../components/GroupFinder";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";
import { groupsEn } from "../lib/groups";

export const metadata = createPageMetadata({
  title: "Life Groups",
  description:
    "Find your Life Group at New Life Church Bonita Springs. Sundays 9:45–10:30 AM and Wednesdays at 6 PM — Kids Life, Student Life, YAC for young professionals, and adult Bible studies.",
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
    text: "Every age has a room at the same hour — Kids Life (K–5th), Student Life (6th–12th), YAC for young professionals, and adult studies. Worship follows at 11:00 AM, so you can do both in one trip.",
    icon: "calendar" as const,
    tint: "bg-sage-100",
  },
  {
    when: "Wednesday nights",
    time: "6:00 PM",
    text: "Kids Life meets as Kidz Klub (K–5th) until 8:00 PM, Student Life (6th–12th) meets at 6, and the adult studies run alongside them. Come straight from work — nobody is checking what you are wearing.",
    icon: "clock" as const,
    tint: "bg-gold-100",
  },
];

export default function LifeGroups() {
  return (
    <>
      <PageHero
        kicker="Life Groups"
        title="Find your people."
        subtitle="Circles are better than rows. Every group below is a Life Group — including the ones for kids and students — and each one has its own page so you know exactly what you are walking into."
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
              Show up Sunday and ask anyone wearing a name tag — we&apos;ll walk
              you to the right room ourselves. Or send a note first and we&apos;ll
              have someone watching for you.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <Link
              href="/contact"
              className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              Ask a Question
            </Link>
            <Link
              href="/im-new"
              className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../components/BrandIcon";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "Life Groups",
  description:
    "Life Groups at New Life Church Bonita Springs meet Sundays at 11:15 AM — children, students, women, men, and adult Bible study groups for every age and stage.",
  path: "/life-groups",
  locale: "en",
});

const groups: Array<{
  title: string;
  who: string;
  icon: BrandIconName;
  tint: string;
  text: string;
  href?: string;
  linkLabel?: string;
}> = [
  {
    title: "NLC Kids",
    who: "Babies – 5th grade",
    icon: "kids",
    tint: "bg-sage-100",
    text: "Jesus said \"let the little children come to me\" — we just add goldfish crackers and craft glitter. Bible stories at their level, songs with motions, and screened volunteers who genuinely love your kids.",
  },
  {
    title: "Student Life",
    who: "Middle & High School",
    icon: "students",
    tint: "bg-gold-100",
    text: "Real questions, loud worship, and food — the Acts 2 formula. Students dig into Scripture, ask the hard stuff, and build friendships that point to Christ.",
    href: "/students",
    linkLabel: "Visit the Student Life page →",
  },
  {
    title: "Women's Ministry",
    who: "Women of all ages",
    icon: "women",
    tint: "bg-sea-100",
    text: "Mary and Elizabeth got it: some things you can only walk through together. Bible study, honest prayer, and friendship for every season — coffee always included.",
  },
  {
    title: "Men's Ministry",
    who: "Men of all ages",
    icon: "men",
    tint: "bg-sand-100",
    text: "Iron sharpens iron (Proverbs 27:17) — and so does breakfast. Men around the Word and honest conversation, becoming who God calls them to be. Yes, there's bacon.",
  },
  {
    title: "Adult Bible Study",
    who: "Adults & couples",
    icon: "groups",
    tint: "bg-sage-100",
    text: "The Bereans examined the Scriptures daily to see if it was true (Acts 17:11) — we aim for at least Sundays. Verse-by-verse study where the sermon becomes a conversation and rows become relationships.",
  },
];

export default function LifeGroups() {
  return (
    <>
      <PageHero
        kicker="Life Groups"
        title="Circles are better than rows."
        subtitle="Sundays at 11:15 AM, right after worship. Life Groups are where New Life stops being a place you attend and starts being a family you belong to."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div
              key={g.title}
              className={`rounded-2xl p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10 ${g.tint}`}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                  {g.who}
                </p>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sea-200/70 bg-white/70">
                  <BrandIcon name={g.icon} size={27} />
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {g.title}
              </h2>
              <p className="mt-3 leading-relaxed text-sea-800/75">{g.text}</p>
              {g.href && (
                <Link
                  href={g.href}
                  className="mt-4 inline-block font-semibold text-gold-700 hover:text-gold-600"
                >
                  {g.linkLabel}
                </Link>
              )}
            </div>
          ))}
          <div className="flex flex-col justify-center rounded-2xl bg-sea-900 p-7">
            <p className="font-display text-2xl font-semibold text-sand-50">
              Not sure where you fit?
            </p>
            <p className="mt-3 text-sand-100/80">
              Just show up Sunday and ask anyone wearing a name tag — we&apos;ll
              walk you to the right room ourselves.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-block w-fit rounded-full bg-gold-500 px-6 py-2.5 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

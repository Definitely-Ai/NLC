import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Life Groups",
  description:
    "Life Groups at New Life Church Bonita Springs meet Sundays at 11:15 AM — children, students, women, men, and adult Bible study groups for every age and stage.",
};

const groups = [
  {
    title: "NLC Kids",
    who: "Babies – 5th grade",
    text: "Age-appropriate Bible teaching, worship, and fun in a safe, secure environment with loving, screened volunteers.",
  },
  {
    title: "Student Life",
    who: "Middle & High School",
    text: "Students digging into Scripture together, asking honest questions, and building friendships that point to Christ.",
  },
  {
    title: "Women's Ministry",
    who: "Women of all ages",
    text: "Bible study, prayer, and genuine friendship — women walking with God and with each other through every season.",
  },
  {
    title: "Men's Ministry",
    who: "Men of all ages",
    text: "Iron sharpens iron. Men gathering around the Word and honest conversation, becoming the men God calls them to be.",
  },
  {
    title: "Adult Bible Study",
    who: "Adults & couples",
    text: "Verse-by-verse study and discussion where the Sunday sermon becomes a conversation — and rows become relationships.",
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
              className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
            >
              <p className="text-xs font-semibold tracking-widest text-coral-600 uppercase">
                {g.who}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {g.title}
              </p>
              <p className="mt-3 leading-relaxed text-sea-800/70">{g.text}</p>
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
              className="mt-5 inline-block w-fit rounded-full bg-coral-500 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-coral-600"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

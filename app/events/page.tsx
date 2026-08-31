import Link from "next/link";
import EventsCalendar, {
  type CalendarLabels,
} from "../components/EventsCalendar";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";
import { eventsEn } from "../lib/events";
import { wednesdayDinner } from "../lib/groups";

const siteUrl = "https://nlc-rust.vercel.app";
const churchId = `${siteUrl}/#church`;

export const metadata = createPageMetadata({
  title: "Events",
  description:
    "The event calendar for New Life Church Bonita Springs — Back to Church Sunday, Trunk-or-Treat, the Thanksgiving dinner, Christmas services, YAC outings, and student events.",
  path: "/events",
  locale: "en",
});

const labels: CalendarLabels = {
  monthView: "Month",
  listView: "List",
  filter: "Who is it for?",
  all: "Everything",
  audiences: {
    everyone: "Whole church",
    kids: "Kids",
    students: "Students",
    youngAdults: "YAC",
    women: "Women",
  },
  weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  prevMonth: "Previous month",
  nextMonth: "Next month",
  today: "Today",
  nothingThisMonth: "Nothing special on the calendar this month — but Sunday and Wednesday still stand.",
  nothingMatches: "No events match that filter.",
  reset: "Show everything",
  upcoming: "Upcoming",
  past: "Past",
  allDay: "All day",
  jumpToNext: "Jump to next",
  countOne: "1 event",
  countMany: "{n} events",
  weeklyTitle: "Every week, without fail",
  weeklyItems: [
    { when: "Wednesdays · 6:00 – 6:30 PM", what: "Family-friendly dinner in the gym" },
    { when: "Wednesdays · 6:00 PM", what: "Life Groups, Student Life and Kidz Klub until 8:00" },
    { when: "Sundays · 9:45 AM", what: "Life Groups, then worship at 11:00" },
  ],
};

const dinner = wednesdayDinner.en;
const t = {
  kicker: "Events",
  title: "What's coming up.",
  subtitle:
    "Everything on the calendar, plus the weekly rhythm that never changes. Filter by who it's for, or switch to the list if you just want what's next.",
  ask: "Ask a Question",
  askText: "Don't see what you're looking for, or need details on an event? Call or write — we answer.",
  plan: "Plan Your Visit",
  groups: "Browse Life Groups",
};

const eventsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Upcoming events at New Life Church Bonita Springs",
  inLanguage: "en-US",
  itemListElement: eventsEn.map((e, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Event",
      name: e.title,
      startDate: e.start,
      ...(e.end ? { endDate: e.end } : {}),
      ...(e.text ? { description: e.text } : {}),
      location: e.where
        ? { "@type": "Place", name: e.where }
        : { "@id": churchId },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
    },
  })),
};

export default function Events() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

      {/* The standing Wednesday dinner, called out before anything dated */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 rounded-3xl bg-gold-100 p-7 sm:p-8">
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl font-semibold text-sea-900">
              {dinner.title}
            </p>
            <p className="mt-2 leading-relaxed text-sea-800/80">{dinner.text}</p>
          </div>
          <div className="shrink-0">
            <p className="font-display text-3xl font-semibold text-sea-900">
              {dinner.time}
            </p>
            <p className="text-sm font-semibold tracking-wide text-gold-700">
              {dinner.where}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <EventsCalendar events={eventsEn} labels={labels} />

        <div className="mt-10 grid gap-5 rounded-3xl bg-sea-900 p-8 sm:grid-cols-[1.6fr_1fr] sm:items-center sm:p-10">
          <div>
            <p className="font-display text-2xl font-semibold text-sand-50">
              {t.ask}
            </p>
            <p className="mt-3 text-sand-100/80">{t.askText}</p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <Link
              href="/contact"
              className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              {t.ask}
            </Link>
            <Link
              href="/life-groups"
              className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.groups}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

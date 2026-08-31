import Link from "next/link";
import EventsCalendar, {
  type CalendarLabels,
} from "../../components/EventsCalendar";
import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";
import { eventsEs } from "../../lib/events";
import { wednesdayDinner } from "../../lib/groups";

const siteUrl = "https://nlc-rust.vercel.app";
const churchId = `${siteUrl}/#church`;

export const metadata = createPageMetadata({
  title: "Eventos",
  description:
    "Calendario de eventos de New Life Church Bonita Springs — Domingo de Regreso a la Iglesia, Trunk-or-Treat, cena de Acción de Gracias, servicios de Navidad, salidas de YAC y eventos de estudiantes.",
  path: "/es/events",
  locale: "es",
});

const labels: CalendarLabels = {
  monthView: "Mes",
  listView: "Lista",
  filter: "¿Para quién es?",
  all: "Todo",
  audiences: {
    everyone: "Toda la iglesia",
    kids: "Niños",
    students: "Estudiantes",
    youngAdults: "YAC",
    women: "Mujeres",
  },
  weekdays: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
  months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  prevMonth: "Mes anterior",
  nextMonth: "Mes siguiente",
  today: "Hoy",
  nothingThisMonth: "No hay eventos especiales este mes — pero el domingo y el miércoles siguen en pie.",
  nothingMatches: "No hay eventos que coincidan con ese filtro.",
  reset: "Ver todo",
  upcoming: "Próximos",
  past: "Pasados",
  allDay: "Todo el día",
  jumpToNext: "Ir a lo próximo",
  countOne: "1 evento",
  countMany: "{n} eventos",
  weeklyTitle: "Cada semana, sin falta",
  weeklyItems: [
    { when: "Miércoles · 6:00 – 6:30 PM", what: "Cena familiar en el gimnasio" },
    { when: "Miércoles · 6:00 PM", what: "Life Groups, Student Life y Kidz Klub hasta las 8:00" },
    { when: "Domingos · 9:45 AM", what: "Life Groups, y adoración a las 11:00" },
  ],
};

const dinner = wednesdayDinner.es;
const t = {
  kicker: "Eventos",
  title: "Lo que viene.",
  subtitle:
    "Todo lo que está en el calendario, más el ritmo semanal que nunca cambia. Filtra por a quién le toca, o cambia a la lista si prefieres solo lo próximo.",
  ask: "Haz una Pregunta",
  askText: "¿No ves lo que buscas, o necesitas detalles de un evento? Llámanos o escríbenos — te respondemos.",
  plan: "Planifica tu Visita",
  groups: "Ver Life Groups",
};

const eventsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Próximos eventos en New Life Church Bonita Springs",
  inLanguage: "es-US",
  itemListElement: eventsEs.map((e, i) => ({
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

export default function EventsEs() {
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
        <EventsCalendar events={eventsEs} labels={labels} />

        <div className="mt-10 grid gap-5 rounded-3xl bg-sea-900 p-8 sm:grid-cols-[1.6fr_1fr] sm:items-center sm:p-10">
          <div>
            <p className="font-display text-2xl font-semibold text-sand-50">
              {t.ask}
            </p>
            <p className="mt-3 text-sand-100/80">{t.askText}</p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <Link
              href="/es/contact"
              className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              {t.ask}
            </Link>
            <Link
              href="/es/life-groups"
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

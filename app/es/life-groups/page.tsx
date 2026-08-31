import Link from "next/link";
import BrandIcon from "../../components/BrandIcon";
import GroupFinder, {
  type GroupFinderLabels,
} from "../../components/GroupFinder";
import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";
import {
  busMinistry,
  groupHref,
  groupSignupForm,
  groupsEs,
  wednesdayDinner,
} from "../../lib/groups";

const siteUrl = "https://nlc-rust.vercel.app";

export const metadata = createPageMetadata({
  title: "Life Groups",
  description:
    "Encuentra tu Life Group en New Life Church Bonita Springs. Domingos de 9:45 a 10:30 AM y miércoles a las 6 PM — Kidz Life, Student Life, YAC para jóvenes profesionales y estudios bíblicos para adultos.",
  path: "/es/life-groups",
  locale: "es",
});

const finderLabels: GroupFinderLabels = {
  stageQuestion: "¿Quién viene?",
  stageHint: "Elige lo que más se parezca a ti. Puedes cambiarlo — nada de esto es un compromiso.",
  whenQuestion: "¿Cuándo puedes venir?",
  anyone: "Muéstrame todo",
  anytime: "Cualquier día",
  stages: {
    new: "Soy completamente nuevo",
    parents: "Tengo hijos",
    teens: "Estoy en 6.º–12.º",
    youngPro: "Soy joven profesional",
    couples: "Adulto casado o soltero",
    women: "Mujeres",
    men: "Hombres",
  },
  meetings: {
    sunday: "Domingos por la mañana",
    wednesday: "Miércoles por la noche",
    ask: "Pregúntanos",
  },
  countOne: "1 grupo para ti.",
  countMany: "{n} grupos para ti.",
  empty:
    "Todavía no hay grupos con esa combinación — pero sigue habiendo un lugar para ti.",
  reset: "Ver todos los grupos",
  meetsIn: "Se reúne en",
  seeGroup: "Ver este grupo",
};

const times = [
  {
    when: "Domingos por la mañana",
    time: "9:45 – 10:30 AM",
    text: "Cada edad tiene su salón a la misma hora — Kidz Life (K–5.º), Student Life (6.º–12.º), YAC para jóvenes profesionales y estudios para adultos. La adoración sigue a las 11:00 AM, así que puedes hacer ambas cosas en un solo viaje.",
    icon: "calendar" as const,
    tint: "bg-sage-100",
  },
  {
    when: "Miércoles por la noche",
    time: "6:00 PM",
    text: "Kidz Life se reúne como Kidz Klub (K–5.º) hasta las 8:00 PM, Student Life (6.º–12.º) se reúne a las 6, y los estudios de adultos corren junto a ellos. Ven directo del trabajo — nadie está revisando cómo vienes vestido.",
    icon: "clock" as const,
    tint: "bg-gold-100",
  },
];

const dinner = wednesdayDinner.es;
const bus = busMinistry.es;
const signUp = groupSignupForm.es;

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Life Groups en New Life Church Bonita Springs",
  inLanguage: "es-US",
  itemListElement: groupsEs.map((g, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: g.name,
    url: `${siteUrl}${groupHref(g, "es")}`,
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/es` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Life Groups",
      item: `${siteUrl}/es/life-groups`,
    },
  ],
};

export default function LifeGroupsEs() {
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
        title="Encuentra a tu gente."
        subtitle="Los círculos son mejores que las filas. Cada grupo de abajo es parte de Life Groups — incluidos los de niños y estudiantes — y cada uno tiene su propia página para que sepas exactamente a qué llegas."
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

      {/* El ritmo del miércoles: primero la cena, y autobús para quien lo necesite */}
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
              Miércoles · K–12.º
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
          Vamos a reducirlo.
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-sea-800/75">
          Dos preguntas y tendrás una lista corta. Ninguno de estos es un círculo
          cerrado — los visitantes son justamente el punto.
        </p>
        <div className="mt-8">
          <GroupFinder groups={groupsEs} labels={finderLabels} locale="es" />
        </div>

        <div className="mt-10 grid gap-5 rounded-3xl bg-sea-900 p-8 sm:grid-cols-[1.6fr_1fr] sm:items-center sm:p-10">
          <div>
            <p className="font-display text-2xl font-semibold text-sand-50">
              ¿No sabes dónde encajas?
            </p>
            <p className="mt-3 text-sand-100/80">
              Llena el formulario Encuentra tu Grupo y te conectamos con el salón
              correcto — toma como un minuto. O simplemente ven el domingo y
              pregúntale a cualquiera con gafete; nosotros te llevamos.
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
              href="/es/contact"
              className="rounded-full border-2 border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Haz una Pregunta
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

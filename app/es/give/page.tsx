import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Ofrendas y Diezmos en Línea",
  description:
    "Da en línea o diezma de forma segura por Realm en New Life Church Bonita Springs. Da en persona los domingos a las 11 AM, o por correo — cada ofrenda impulsa el ministerio en Bonita y más allá.",
  path: "/es/give",
  locale: "es",
});

const giveJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://nlc-rust.vercel.app/es/give#webpage",
      name: "Ofrendar en New Life Church Bonita Springs",
      url: "https://nlc-rust.vercel.app/es/give",
      inLanguage: "es-US",
      isPartOf: { "@id": "https://nlc-rust.vercel.app/#church" },
      about: { "@id": "https://nlc-rust.vercel.app/#church" },
      potentialAction: {
        "@type": "DonateAction",
        target:
          "https://onrealm.org/NewLifeChurchBonitaSprings/-/form/give/now",
        recipient: { "@id": "https://nlc-rust.vercel.app/#church" },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://nlc-rust.vercel.app/es",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Ofrendar",
          item: "https://nlc-rust.vercel.app/es/give",
        },
      ],
    },
  ],
};

export default function GiveEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(giveJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Ofrendar"
        title="La generosidad es adoración."
        subtitle='"Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre." — 2 Corintios 9:7'
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="overflow-hidden rounded-3xl bg-sea-900 px-8 py-12 text-center sm:px-16">
          <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
            La Manera Más Fácil
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
            Da en línea en segundos.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/80">
            Da o diezma en línea de forma segura a través de Realm, nuestra
            plataforma de ofrendas — una sola vez o recurrente, desde
            cualquier dispositivo.
          </p>
          <a
            href="https://onrealm.org/NewLifeChurchBonitaSprings/-/form/give/now"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-full bg-gold-500 px-10 py-4 font-display text-xl font-semibold text-sea-950 shadow-lg shadow-gold-500/30 transition-all hover:scale-105 hover:bg-gold-400"
          >
            Ofrenda Ahora →
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="font-display text-2xl font-semibold text-sea-900">
              Da en persona
            </p>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Acompáñanos cualquier domingo y da durante el servicio de
              adoración — también hay una caja de ofrendas en el vestíbulo.
            </p>
            <p className="mt-5 font-display text-lg text-sea-700">
              Domingos · 11:00 AM
            </p>
          </div>
          <div className="rounded-3xl border border-sea-100 bg-white p-9 shadow-sm">
            <p className="font-display text-2xl font-semibold text-sea-900">
              Da por correo
            </p>
            <p className="mt-3 leading-relaxed text-sea-800/75">
              Los cheques pueden hacerse a nombre de{" "}
              <span className="font-semibold">New Life Church</span> y enviarse
              a:
            </p>
            <address className="mt-5 font-display text-lg text-sea-700 not-italic">
              3971 Via Del Rey
              <br />
              Bonita Springs, FL 34134
            </address>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {[
            ["Local", "Ministerio en Bonita — niños, estudiantes, familias y vecinos servidos cada semana."],
            ["Fiel", "Cada dólar es administrado con integridad y responsabilidad por nuestro liderazgo."],
            ["Más Allá", "Misiones y alianzas llevando el evangelio mucho más allá de Bonita Springs."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-sea-50 p-7">
              <p className="font-display text-xl font-semibold text-sea-800">{t}</p>
              <p className="mt-2 leading-relaxed text-sea-800/75">{d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sea-800/75">
          ¿Preguntas sobre las ofrendas? Llama a la oficina al{" "}
          <a href="tel:+12399922952" className="font-semibold text-gold-600 hover:text-gold-500">
            (239) 992-2952
          </a>{" "}
          — de lunes a jueves, de 9 AM a 4 PM.
        </p>
      </section>
    </>
  );
}

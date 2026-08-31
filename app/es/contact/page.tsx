import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Contáctanos",
  description:
    "Contacta a New Life Church en Bonita Springs, FL — 3971 Via Del Rey, 34134. Llama al (239) 992-2952 o escribe a communications@nlcbonita.com. Oficina lun–jue, 9 AM–4 PM.",
  path: "/es/contact",
  locale: "es",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  inLanguage: "es-US",
  name: "Contacta a New Life Church Bonita Springs",
  about: { "@id": "https://nlc-rust.vercel.app/#church" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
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
      name: "Contacto",
      item: "https://nlc-rust.vercel.app/es/contact",
    },
  ],
};

export default function ContactEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Contacto"
        title="Nos encantaría saber de ti."
        subtitle="Preguntas, peticiones de oración, o solo quieres saludar — comunícate de la manera que te sea más fácil."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 *:min-w-0 md:grid-cols-2">
          <div className="space-y-5">
            {[
              {
                label: "Llámanos",
                value: "(239) 992-2952",
                href: "tel:+12399922952",
                note: "Horario de oficina: lunes a jueves, 9 AM – 4 PM",
              },
              {
                label: "Escríbenos",
                value: "communications@nlcbonita.com",
                href: "mailto:communications@nlcbonita.com",
                note: "Leemos cada mensaje y respondemos tan pronto como podemos.",
              },
              {
                label: "Visítanos",
                value: "3971 Via Del Rey, Bonita Springs, FL 34134",
                href: "https://maps.google.com/?q=3971+Via+Del+Rey,+Bonita+Springs,+FL+34134",
                note: "Domingos — Life Groups 9:45 AM · Adoración 11:00 AM",
              },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="block rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                  {c.label}
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold break-words text-sea-900">
                  {c.value}
                </p>
                <p className="mt-1.5 text-sm text-sea-800/75">{c.note}</p>
              </a>
            ))}
          </div>

          <div className="overflow-hidden rounded-3xl shadow-lg shadow-sea-900/10">
            <iframe
              title="Mapa a New Life Church, 3971 Via Del Rey, Bonita Springs FL"
              src="https://www.google.com/maps?q=3971+Via+Del+Rey,+Bonita+Springs,+FL+34134&output=embed"
              className="h-full min-h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

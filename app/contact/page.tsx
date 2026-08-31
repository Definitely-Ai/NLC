import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact New Life Church, a church near me in Bonita Springs, FL — 3971 Via Del Rey, 34134. Call (239) 992-2952 or email communications@nlcbonita.com. Office hours Mon–Thu, 9 AM–4 PM.",
  path: "/contact",
  locale: "en",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  inLanguage: "en-US",
  name: "Contact New Life Church Bonita Springs",
  about: { "@id": "https://nlc-rust.vercel.app/#church" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://nlc-rust.vercel.app/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Contact",
      item: "https://nlc-rust.vercel.app/contact",
    },
  ],
};

export default function Contact() {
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
        kicker="Contact"
        title="We'd love to hear from you."
        subtitle="Questions, prayer requests, or just want to say hello — reach out any way that's easiest for you."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 *:min-w-0 md:grid-cols-2">
          <div className="space-y-5">
            {[
              {
                label: "Call us",
                value: "(239) 992-2952",
                href: "tel:+12399922952",
                note: "Office hours: Monday–Thursday, 9 AM – 4 PM",
              },
              {
                label: "Email us",
                value: "communications@nlcbonita.com",
                href: "mailto:communications@nlcbonita.com",
                note: "We read every message and reply as soon as we can.",
              },
              {
                label: "Visit us",
                value: "3971 Via Del Rey, Bonita Springs, FL 34134",
                href: "https://maps.google.com/?q=3971+Via+Del+Rey,+Bonita+Springs,+FL+34134",
                note: "Sundays — Life Groups 9:45 AM · Worship 11:00 AM",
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
              title="Map to New Life Church, 3971 Via Del Rey, Bonita Springs FL"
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

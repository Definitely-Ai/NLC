import BrandIcon from "../components/BrandIcon";
import PageHero from "../components/PageHero";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "Christian Schools in Bonita Springs",
  description:
    "Bonita Springs Academy, a Christian preschool for infants 6 weeks through VPK and a ministry of New Life Church, and Grace Classical Academy, a K–8 classical Christian school.",
  path: "/schools",
  locale: "en",
});

const schoolsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://nlc-rust.vercel.app/schools#bonita-springs-academy",
      name: "Bonita Springs Academy",
      description:
        "A Christian preschool serving infants 6 weeks through VPK, and a ministry of New Life Church Bonita Springs.",
      url: "https://www.bonitaspringsacademy.com/",
      telephone: "+12399491845",
      parentOrganization: { "@id": "https://nlc-rust.vercel.app/#church" },
      areaServed: "Bonita Springs, FL",
      inLanguage: "en-US",
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://nlc-rust.vercel.app/schools#grace-classical-academy",
      name: "Grace Classical Academy",
      description:
        "A classical Christian school for kindergarten through 8th grade, in partnership with New Life Church Bonita Springs.",
      url: "https://wearegca.com/",
      areaServed: "Bonita Springs, FL",
      inLanguage: "en-US",
    },
    {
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
          name: "Schools",
          item: "https://nlc-rust.vercel.app/schools",
        },
      ],
    },
  ],
};

const schools = [
  {
    id: "bonita-springs-academy",
    name: "Bonita Springs Academy",
    tagline: "Learn, Develop, Grow!",
    ages: "6 weeks – VPK",
    agesLong: "Infants through Pre-K",
    relationship: "A ministry of New Life Church",
    accent: "bg-sage-100",
    band: "from-sage-700 to-sage-600",
    paragraphs: [
      "Bonita Springs Academy is a Christian preschool and a ministry of New Life Church Bonita Springs. The Academy strives to offer high-quality care and a developmentally appropriate program for children of families in the community and in the church. It is our goal to work in partnership with parents to best meet the needs of the child.",
      "We respect each child as an individual and use teaching techniques that are relevant to the child's learning. We seek to promote a positive self-concept within each child, so that the child develops respect for self and others.",
      "Here at Bonita Springs Academy we offer childcare to infants all the way up to VPK students, plus before/after care and great camp programs. Stop by and take a peek at all the exciting things happening — we look forward to helping you invest in one of the most important parts of your child's life: their education.",
    ],
    highlights: [
      "Infants from 6 weeks",
      "VPK",
      "Before & after care",
      "Camp programs",
    ],
    phone: "(239) 949-1845",
    tel: "+12399491845",
    href: "https://www.bonitaspringsacademy.com/",
    hrefLabel: "bonitaspringsacademy.com",
    cta: "Visit Bonita Springs Academy",
  },
  {
    id: "grace-classical-academy",
    name: "Grace Classical Academy",
    tagline: "Classical in method. Christian in core values.",
    ages: "K – 8th grade",
    agesLong: "Kindergarten through 8th grade",
    relationship: "A school we gladly partner with",
    accent: "bg-gold-100",
    band: "from-gold-700 to-gold-600",
    paragraphs: [
      "At Grace Classical Academy we are classical in our teaching method and Christian in our core values. We strive to educate our children to reflect the model of Jesus Christ, while also becoming productive citizens of society.",
      "Grace Classical Academy is a kindergarten through 8th grade school with small class sizes, allowing better teacher-to-student ratios. The curriculum has a biblical focus integrated into each subject, and encompasses a traditional liberal arts program including history, science, art, literature, the Bible, and Latin.",
    ],
    highlights: [
      "Grades K–8",
      "Small class sizes",
      "Classical liberal arts",
      "Latin",
    ],
    href: "https://wearegca.com/",
    hrefLabel: "wearegca.com",
    cta: "Visit Grace Classical Academy",
  },
];

export default function Schools() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schoolsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Schools"
        title="Two schools. One conviction."
        subtitle="Train up a child in the way he should go (Proverbs 22:6) — that starts long before a diploma. Bonita Springs Academy takes the youngest years; Grace Classical Academy carries it through eighth grade."
      />

      {/* Which one fits your child */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="font-display text-3xl font-semibold text-sea-900">
          Which one fits your child?
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-sea-800/75">
          Bonita Springs Academy is a Christian preschool and a ministry of
          New Life Church, serving infants 6 weeks through VPK. Grace
          Classical Academy is an independent K–8 classical Christian school
          the church partners with. The simplest way to tell them apart is
          age — they pick up almost exactly where the other leaves off.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {schools.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`group rounded-2xl p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10 ${s.accent}`}
            >
              <p className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                {s.relationship}
              </p>
              <p className="mt-3 font-display text-4xl leading-none font-semibold text-sea-900">
                {s.ages}
              </p>
              <p className="mt-3 font-display text-xl font-semibold text-sea-800">
                {s.name}
              </p>
              <p className="mt-1 text-sea-800/75">{s.agesLong}</p>
              <p className="mt-4 font-semibold text-gold-700 group-hover:text-gold-600">
                Read more ↓
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* School detail */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="space-y-10">
          {schools.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-28 overflow-hidden rounded-3xl border border-sea-100 bg-white shadow-sm"
            >
              <div
                className={`bg-gradient-to-r px-8 py-7 sm:px-10 ${s.band}`}
              >
                <p className="text-xs font-semibold tracking-widest text-white uppercase">
                  {s.relationship}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                  {s.name}
                </h2>
                <p className="mt-1 font-display text-lg text-white italic">
                  {s.tagline}
                </p>
              </div>

              <div className="grid gap-8 px-8 py-9 sm:px-10 lg:grid-cols-[1.7fr_1fr]">
                <div>
                  {s.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 40)}
                      className="mt-4 leading-relaxed text-sea-800/80 first:mt-0"
                    >
                      {p}
                    </p>
                  ))}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full border border-sea-200 bg-sand-50 px-3 py-1 text-xs font-semibold text-sea-800"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-sand-50 p-6">
                  <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                    Ages served
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                    {s.ages}
                  </p>
                  <p className="mt-1 text-sm text-sea-800/75">{s.agesLong}</p>

                  {s.phone && (
                    <>
                      <p className="mt-6 text-xs font-semibold tracking-widest text-gold-600 uppercase">
                        Call the Academy
                      </p>
                      <p className="mt-2 flex items-center gap-2">
                        <BrandIcon name="phone" size={18} />
                        <a
                          href={`tel:${s.tel}`}
                          className="font-semibold text-sea-900 hover:text-gold-700"
                        >
                          {s.phone}
                        </a>
                      </p>
                    </>
                  )}

                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block rounded-full bg-sea-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-sea-700"
                  >
                    {s.cta}
                  </a>
                  <p className="mt-3 text-sm font-semibold text-gold-700">
                    {s.hrefLabel} →
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

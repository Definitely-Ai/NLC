import BrandIcon from "../../components/BrandIcon";
import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Escuelas Cristianas en Bonita Springs",
  description:
    "Bonita Springs Academy, preescolar cristiano para bebés de 6 semanas hasta VPK y ministerio de New Life Church, y Grace Classical Academy, escuela cristiana clásica de K a 8.º grado.",
  path: "/es/schools",
  locale: "es",
});

const schoolsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://nlc-rust.vercel.app/schools#bonita-springs-academy",
      name: "Bonita Springs Academy",
      description:
        "Preescolar cristiano para bebés de 6 semanas hasta VPK, y un ministerio de New Life Church Bonita Springs.",
      url: "https://www.bonitaspringsacademy.com/",
      telephone: "+12399491845",
      parentOrganization: { "@id": "https://nlc-rust.vercel.app/#church" },
      areaServed: "Bonita Springs, FL",
      inLanguage: "es-US",
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://nlc-rust.vercel.app/schools#grace-classical-academy",
      name: "Grace Classical Academy",
      description:
        "Escuela cristiana clásica de kínder a 8.º grado, en colaboración con New Life Church Bonita Springs.",
      url: "https://wearegca.com/",
      areaServed: "Bonita Springs, FL",
      inLanguage: "es-US",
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
          name: "Escuelas",
          item: "https://nlc-rust.vercel.app/es/schools",
        },
      ],
    },
  ],
};

const schools = [
  {
    id: "bonita-springs-academy",
    name: "Bonita Springs Academy",
    tagline: "¡Aprender, desarrollarse, crecer!",
    ages: "6 semanas – VPK",
    agesLong: "De bebés hasta Pre-K",
    relationship: "Un ministerio de New Life Church",
    accent: "bg-sage-100",
    band: "from-sage-700 to-sage-600",
    paragraphs: [
      "Bonita Springs Academy es un preescolar cristiano y un ministerio de New Life Church Bonita Springs. La Academia se esfuerza por ofrecer cuidado de alta calidad y un programa apropiado para el desarrollo de los niños de las familias de la comunidad y de la iglesia. Nuestra meta es trabajar en asociación con los padres para atender mejor las necesidades de cada niño.",
      "Respetamos a cada niño como individuo y usamos técnicas de enseñanza relevantes para su forma de aprender. Buscamos promover un concepto positivo de sí mismo en cada niño, para que desarrolle respeto por sí mismo y por los demás.",
      "Aquí en Bonita Springs Academy ofrecemos cuidado infantil desde bebés hasta estudiantes de VPK, además de cuidado antes y después de clases y excelentes programas de campamento. Pasa a visitarnos y echa un vistazo a todo lo emocionante que está sucediendo — esperamos ayudarte a invertir en una de las partes más importantes de la vida de tu hijo: su educación.",
    ],
    highlights: [
      "Bebés desde 6 semanas",
      "VPK",
      "Cuidado antes y después",
      "Campamentos",
    ],
    phone: "(239) 949-1845",
    tel: "+12399491845",
    href: "https://www.bonitaspringsacademy.com/",
    hrefLabel: "bonitaspringsacademy.com",
    cta: "Visita Bonita Springs Academy",
  },
  {
    id: "grace-classical-academy",
    name: "Grace Classical Academy",
    tagline: "Clásica en el método. Cristiana en sus valores.",
    ages: "K – 8.º grado",
    agesLong: "De kínder a octavo grado",
    relationship: "Una escuela con la que colaboramos con gusto",
    accent: "bg-gold-100",
    band: "from-gold-700 to-gold-600",
    paragraphs: [
      "En Grace Classical Academy somos clásicos en nuestro método de enseñanza y cristianos en nuestros valores fundamentales. Nos esforzamos por educar a nuestros niños para que reflejen el modelo de Jesucristo, y a la vez lleguen a ser ciudadanos productivos de la sociedad.",
      "Grace Classical Academy es una escuela de kínder a octavo grado con clases pequeñas, lo que permite una mejor proporción entre maestros y estudiantes. El plan de estudios tiene un enfoque bíblico integrado en cada materia y abarca un programa tradicional de artes liberales que incluye historia, ciencias, arte, literatura, la Biblia y latín.",
    ],
    highlights: [
      "Grados K–8",
      "Clases pequeñas",
      "Artes liberales clásicas",
      "Latín",
    ],
    href: "https://wearegca.com/",
    hrefLabel: "wearegca.com",
    cta: "Visita Grace Classical Academy",
  },
];

export default function SchoolsEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schoolsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Escuelas"
        title="Dos escuelas. Una convicción."
        subtitle="Instruye al niño en su camino (Proverbios 22:6) — eso empieza mucho antes de un diploma. Bonita Springs Academy toma los primeros años; Grace Classical Academy lo lleva hasta octavo grado."
      />

      {/* Cuál le queda a tu hijo */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="font-display text-3xl font-semibold text-sea-900">
          ¿Cuál le queda a tu hijo?
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-sea-800/75">
          Bonita Springs Academy es un preescolar cristiano y un ministerio de
          New Life Church, que atiende desde bebés de 6 semanas hasta VPK.
          Grace Classical Academy es una escuela cristiana clásica
          independiente de K a 8.º grado con la que la iglesia colabora. La
          forma más sencilla de distinguirlas es la edad — una empieza casi
          exactamente donde la otra termina.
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
                Leer más ↓
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Detalle de cada escuela */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="space-y-10">
          {schools.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-28 overflow-hidden rounded-3xl border border-sea-100 bg-white shadow-sm"
            >
              <div className={`bg-gradient-to-r px-8 py-7 sm:px-10 ${s.band}`}>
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
                    Edades que atiende
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                    {s.ages}
                  </p>
                  <p className="mt-1 text-sm text-sea-800/75">{s.agesLong}</p>

                  {s.phone && (
                    <>
                      <p className="mt-6 text-xs font-semibold tracking-widest text-gold-600 uppercase">
                        Llama a la Academia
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

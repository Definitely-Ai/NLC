import Image from "next/image";
import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../../components/BrandIcon";
import PageHero from "../../components/PageHero";
import { busMinistry, groupSignupForm, wednesdayDinner } from "../../lib/groups";
import { createPageMetadata } from "../../lib/metadata";
import amandaPhoto from "../../../public/team/amanda.jpg";
import jamesPhoto from "../../../public/team/james.jpg";
import rickPhoto from "../../../public/team/rick.jpg";

export const metadata = createPageMetadata({
  title: "Planifica tu Visita",
  description:
    "¿Planificas tu primera visita? Iglesia cristiana en Bonita Springs, FL — Life Groups domingo 9:45 AM, Adoración 11:00 AM, qué esperar y qué vestir. 3971 Via Del Rey, (239) 992-2952.",
  path: "/es/im-new",
  locale: "es",
});

const MAPS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=3971+Via+Del+Rey%2C+Bonita+Springs%2C+FL+34134";

/** La mañana en el orden en que de verdad la vivirás. */
const arrival: { when: string; title: string; text: string; icon: BrandIconName }[] = [
  {
    when: "Lo primero",
    title: "Llega y estaciónate",
    text: "Estacionamiento gratuito en 3971 Via Del Rey. Nuestros anfitriones están en la entrada, y prefieren explicar de más antes que verte dar vueltas — pregúntales lo que sea.",
    icon: "location",
  },
  {
    when: "9:45 – 10:30 AM",
    title: "Life Groups",
    text: "Café, conversación y estudio bíblico en salones más pequeños, según la etapa de vida. Los grupos van antes del servicio, no después — y no venir tu primera semana está perfectamente bien.",
    icon: "groups",
  },
  {
    when: "11:00 AM",
    title: "Servicio de Adoración",
    text: "Unos 75 minutos: música centrada en Cristo, oración y un sermón fiel, versículo por versículo. Sin trucos, y nadie te pedirá que te pongas de pie, levantes la mano ni des dinero.",
    icon: "worship",
  },
];

const faces = [
  {
    name: "James Julian",
    role: "Pastor Principal",
    photo: jamesPhoto,
    line: "Predica versículo por versículo los domingos por la mañana.",
  },
  {
    name: "Rick Futch",
    role: "Pastor Asociado · Adoración y Nueva Generación",
    photo: rickPhoto,
    line: "Dirige la adoración y todo lo de estudiantes y niños.",
  },
  {
    name: "Amanda",
    role: "Administradora de Oficina · Equipo de Ministerio Pastoral",
    photo: amandaPhoto,
    line: "Si llamas a la oficina de lunes a jueves, Amanda es quien te atiende.",
  },
];

const wednesday = [
  { time: "6:00 – 6:30 PM", label: "Cena en el gimnasio", note: "Todos comen, nadie cocina" },
  { time: "6:00 PM", label: "Life Groups", note: "Adultos" },
  { time: "6:00 PM", label: "Student Life", note: "6.º – 12.º grado" },
  { time: "6:00 – 8:00 PM", label: "Kidz Klub", note: "K – 5.º grado" },
];

const faqs = [
  {
    q: "¿Qué debo vestir?",
    a: "La Escritura dice que Dios mira el corazón, no la ropa (1 Samuel 16:7) — y nosotros seguimos Su ejemplo. Cualquier domingo verás sandalias junto a ropa de gala, y ambas son igual de bienvenidas. Esto es Florida; hasta Juan el Bautista se habría vestido para la humedad.",
  },
  {
    q: "¿Cómo es el servicio?",
    a: "Unos 75 minutos: música de adoración centrada en Cristo, oración y un sermón fiel, versículo por versículo, de la Biblia. Sin presión, sin trucos.",
  },
  {
    q: "¿Tengo que ir primero a un grupo?",
    a: "Para nada. Los grupos son de 9:45 a 10:30 AM y la adoración empieza a las 11:00 — ven a uno, a los dos, o empieza por el que te resulte más fácil. Mucha gente se anima al grupo meses después de su primer servicio.",
  },
  {
    q: "¿Y mis hijos?",
    a: "Kidz Life ofrece un ambiente seguro y alegre donde los niños aprenden de Jesús a su nivel. Voluntarios amables te ayudarán con el registro — llega unos minutos antes en tu primera visita.",
  },
  {
    q: "¿Me pondrán en evidencia?",
    a: "Nunca. No te pediremos que te pongas de pie, levantes la mano ni des dinero. Solo relájate y conoce cómo es New Life.",
  },
  {
    q: "¿Dónde me estaciono?",
    a: "Hay bastante estacionamiento gratuito en 3971 Via Del Rey. Busca a nuestros anfitriones en la entrada — te indicarán a donde necesites ir.",
  },
  {
    q: "¿Qué son los Life Groups?",
    a: "Antes de la adoración, de 9:45 a 10:30 AM, nos dividimos en grupos para café, conversación y estudio bíblico más profundo — y lo repetimos los miércoles a las 6 PM. Es la mejor manera de pasar de visitar a pertenecer.",
  },
  {
    q: "¿Qué pasa los miércoles por la noche?",
    a: "Una cena familiar en el gimnasio es de 6:00 a 6:30 PM, y luego cada quien a su salón: Life Groups para adultos a las 6:00 PM, Student Life (6.º–12.º) a las 6:00 PM, y Kidz Klub (K–5.º) de 6:00 a 8:00 PM. La iglesia lleva en autobús a estudiantes de K–12 por toda Bonita los miércoles — llama al (239) 992-2952 para el punto de recogida. Ven con hambre y trae a toda la familia.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "es-US",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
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
      name: "Soy Nuevo",
      item: "https://nlc-rust.vercel.app/es/im-new",
    },
  ],
};

export default function ImNewEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        kicker="Soy Nuevo"
        title="Te guardamos un asiento."
        subtitle="Entrar a una iglesia nueva puede intimidar. No debería. Aquí está exactamente lo que puedes esperar en tu primer domingo en New Life."
      />

      {/* Cómo transcurre la mañana, junto a todo lo necesario para llegar. */}
      <section id="plan-your-visit" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Tu primer domingo
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-semibold text-sea-900">
              Así transcurre la mañana.
            </h2>
            <ol className="mt-10">
              {arrival.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sea-100 bg-white shadow-sm">
                      <BrandIcon name={step.icon} size={26} />
                    </span>
                    {i < arrival.length - 1 && (
                      <span className="my-2 w-0.5 flex-1 rounded-full bg-gold-300" />
                    )}
                  </div>
                  <div className={i < arrival.length - 1 ? "pb-9" : ""}>
                    <p className="font-display text-xl font-semibold text-gold-700">
                      {step.when}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-sea-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-sea-800/75">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-sea-100 bg-sea-100 p-8 shadow-sm sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-sea-900">
              Todo lo que necesitas para llegar
            </h3>
            <dl className="mt-7 space-y-6">
              <div className="flex gap-4">
                <BrandIcon name="location" size={24} className="mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    Dirección
                  </dt>
                  <dd className="mt-1 leading-relaxed text-sea-900">
                    3971 Via Del Rey
                    <br />
                    Bonita Springs, FL 34134
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <BrandIcon name="clock" size={24} className="mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    Domingos
                  </dt>
                  <dd className="mt-1 leading-relaxed text-sea-900">
                    Life Groups 9:45 – 10:30 AM
                    <br />
                    Adoración 11:00 AM
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <BrandIcon name="phone" size={24} className="mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    ¿Preguntas antes de venir?
                  </dt>
                  <dd className="mt-1 leading-relaxed text-sea-900">
                    <a className="hover:text-gold-700" href="tel:+12399922952">
                      (239) 992-2952
                    </a>
                    <br />
                    <span className="text-sm text-sea-800/75">
                      Oficina abierta lun – jue, 9 AM – 4 PM
                    </span>
                  </dd>
                </div>
              </div>
            </dl>
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Cómo Llegar
            </a>
          </div>
        </div>
      </section>

      {/* Caras, para que nadie llegue sin saber a quién buscar. */}
      <section className="bg-sea-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Caras conocidas
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Te recibirán personas, no un procedimiento.
            </h2>
            <p className="mt-4 leading-relaxed text-sea-800/75">
              Zaqueo se subió a un árbol porque nadie le hizo lugar. Nosotros
              preferimos aprendernos tu nombre. Estas son algunas de las personas
              que probablemente conocerás un domingo por la mañana.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {faces.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
              >
                <Image
                  src={p.photo}
                  alt={p.name}
                  placeholder="blur"
                  sizes="80px"
                  className="h-20 w-20 rounded-full border-2 border-gold-500 object-cover object-top"
                />
                <h3 className="mt-5 font-display text-xl font-semibold text-sea-900">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-600">{p.role}</p>
                <p className="mt-3 leading-relaxed text-sea-800/75">{p.line}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-sea-200 bg-sand-50 p-7">
            <p className="leading-relaxed text-sea-900">
              <span className="font-semibold">
                No te pondremos en evidencia.
              </span>{" "}
              Nadie te pedirá que te pongas de pie, ni que levantes la mano, ni
              dinero al entrar. Ven, siéntate, escucha — eso es todo lo que
              pedimos.
            </p>
          </div>
        </div>
      </section>

      {/* Las familias necesitan saber a dónde van los niños antes de entrar. */}
      <section className="bg-sage-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Vienes con la familia
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
              Tus hijos ya tienen salón antes de que llegues.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr_0.9fr]">
            <div className="rounded-2xl border border-sage-200 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-100 bg-sand-50 shadow-sm">
                <BrandIcon name="kids" size={28} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-sea-900">
                Kidz Life
              </h3>
              <p className="mt-1 text-sm font-medium text-gold-600">
                K – 5.º grado
              </p>
              <p className="mt-3 leading-relaxed text-sea-800/75">
                Historias bíblicas a su nivel, canciones con movimientos y
                voluntarios que aprenden sus nombres la primera semana.
                Regístrate en el mostrador de niños y un líder los llevará al
                salón correcto.
              </p>
            </div>

            <div className="rounded-2xl border border-sage-200 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sea-100 bg-sand-50 shadow-sm">
                <BrandIcon name="students" size={28} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-sea-900">
                Student Life
              </h3>
              <p className="mt-1 text-sm font-medium text-gold-600">
                6.º – 12.º grado
              </p>
              <p className="mt-3 leading-relaxed text-sea-800/75">
                Preguntas reales, adoración a todo volumen y comida, con líderes
                que se toman en serio tanto la Biblia como a los adolescentes.
                Domingos por la mañana y otra vez los miércoles.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-sm">
              {/* Estudiantes en el viaje misionero a Puebla — el muro detrás dice Mateo 5:16. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/groups/student-life.jpg"
                alt="Estudiantes de New Life en un viaje misionero"
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
              <p className="p-6 leading-relaxed text-sea-800/75">
                Cada voluntario pasa por verificación de antecedentes, siempre.
                Llega unos minutos antes en tu primera visita y te ayudamos con
                todo sin prisas.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-sage-200 bg-white p-7 shadow-sm sm:p-8">
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Miércoles por la noche
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {wednesdayDinner.es.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sea-800/75">
                {wednesdayDinner.es.text}
              </p>
              <ul className="mt-6 divide-y divide-sea-100 border-t border-sea-100">
                {wednesday.map((w) => (
                  <li
                    key={w.label}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3"
                  >
                    <span className="w-32 shrink-0 font-semibold text-sea-900">
                      {w.time}
                    </span>
                    <span className="text-sea-900">{w.label}</span>
                    <span className="text-sm text-sea-800/60">{w.note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-2xl bg-sea-900 p-7 shadow-sm sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-sand-50">
                {busMinistry.es.title}
              </h3>
              <p className="mt-3 leading-relaxed text-sand-100/80">
                {busMinistry.es.text}
              </p>
              <p className="mt-5 font-semibold text-gold-300">
                {busMinistry.es.cta}
              </p>
              <div className="mt-auto pt-7">
                <a
                  href="tel:+12399922952"
                  className="inline-flex rounded-full border-2 border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sea-800"
                >
                  Llamar por el Autobús
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/es/life-groups"
              className="rounded-full bg-sea-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sea-700/20 transition-all hover:scale-105 hover:bg-sea-800"
            >
              Ver Todos los Grupos
            </Link>
            <a
              href={groupSignupForm.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-sea-700/30 px-7 py-3.5 font-semibold text-sea-800 transition-colors hover:bg-white"
            >
              {groupSignupForm.es.cta}
            </a>
          </div>
        </div>
      </section>

      {/* Las preguntas que la gente hace de verdad antes de una primera visita. */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            Antes de que preguntes
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-sea-900">
            Preguntas frecuentes
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-100 font-display text-sm font-semibold text-gold-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-sea-900">
                    {f.q}
                  </h3>
                  <p className="mt-2 leading-relaxed text-sea-800/75">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl bg-sea-900 px-8 py-14 text-center sm:px-16">
          <h2 className="font-display text-3xl font-semibold text-sand-50">
            ¿Todavía tienes preguntas?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/80">
            Llámanos al (239) 992-2952 o envíanos un mensaje — nos encantaría
            ayudarte a dar el primer paso. Y si prefieres simplemente aparecer un
            domingo sin avisar, eso también funciona.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/es/contact"
              className="rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
            >
              Contáctanos
            </Link>
            <a
              href="tel:+12399922952"
              className="rounded-full border-2 border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sea-800"
            >
              Llama al (239) 992-2952
            </a>
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-sand-100/30 px-7 py-3.5 font-semibold text-sand-50 transition-colors hover:bg-sea-800"
            >
              Cómo Llegar
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

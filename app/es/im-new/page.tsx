import Link from "next/link";
import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Soy Nuevo",
  description:
    "¿Planificas tu primera visita a New Life Church Bonita Springs? Aquí está todo lo que necesitas saber — horarios, qué esperar, programas para niños y direcciones.",
  path: "/es/im-new",
  locale: "es",
});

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
    q: "¿Y mis hijos?",
    a: "Kids Life ofrece un ambiente seguro y alegre donde los niños aprenden de Jesús a su nivel. Voluntarios amables te ayudarán con el registro — llega unos minutos antes en tu primera visita.",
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
    q: "¿Qué son los Grupos de Vida?",
    a: "Antes de la adoración, de 9:45 a 10:30 AM, nos dividimos en grupos para café, conversación y estudio bíblico más profundo — y lo repetimos los miércoles a las 6 PM. Es la mejor manera de pasar de visitar a pertenecer.",
  },
];

export default function ImNewEs() {
  return (
    <>
      <PageHero
        kicker="Soy Nuevo"
        title="Te guardamos un asiento."
        subtitle="Entrar a una iglesia nueva puede intimidar. No debería. Aquí está exactamente lo que puedes esperar en tu primer domingo en New Life."
      />

      <section id="plan-your-visit" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ["9:45 AM", "Grupos de Vida", "Toma un café y únete a un grupo para conversar y crecer en comunidad. Termina a las 10:30."],
            ["11:00 AM", "Servicio de Adoración", "Música, oración y enseñanza bíblica — unos 75 minutos juntos."],
            ["Cada Domingo", "3971 Via Del Rey", "Bonita Springs, FL 34134 — estacionamiento gratuito y anfitriones amables."],
          ].map(([time, title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-sea-100 bg-white p-7 text-center shadow-sm"
            >
              <p className="font-display text-3xl font-semibold text-sea-700">
                {time}
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-sea-900">
                {title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sea-800/75">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=3971+Via+Del+Rey%2C+Bonita+Springs%2C+FL+34134"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-sea-300 px-6 py-3 font-semibold text-sea-800 transition-colors hover:border-gold-500 hover:text-gold-600"
          >
            Cómo Llegar
          </a>
        </div>

        <h2 className="mt-20 font-display text-3xl font-semibold text-sea-900">
          Preguntas frecuentes
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm"
            >
              <h3 className="font-display text-lg font-semibold text-sea-900">
                {f.q}
              </h3>
              <p className="mt-2 leading-relaxed text-sea-800/75">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl bg-sea-900 px-8 py-12 text-center sm:px-16">
          <h2 className="font-display text-3xl font-semibold text-sand-50">
            ¿Todavía tienes preguntas?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/80">
            Llámanos al (239) 992-2952 o envíanos un mensaje — nos encantaría
            ayudarte a dar el primer paso.
          </p>
          <Link
            href="/es/contact"
            className="mt-7 inline-block rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-sea-950 transition-all hover:scale-105 hover:bg-gold-400"
          >
            Contáctanos
          </Link>
        </div>
      </section>
    </>
  );
}

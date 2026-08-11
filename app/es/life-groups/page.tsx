import Link from "next/link";
import BrandIcon, { type BrandIconName } from "../../components/BrandIcon";
import PageHero from "../../components/PageHero";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Grupos de Vida",
  description:
    "Los Grupos de Vida en New Life Church Bonita Springs se reúnen los domingos a las 11:15 AM — grupos para niños, estudiantes, mujeres, hombres y adultos.",
  path: "/es/life-groups",
  locale: "es",
});

const groups: Array<{
  title: string;
  who: string;
  icon: BrandIconName;
  tint: string;
  text: string;
  href?: string;
  linkLabel?: string;
}> = [
  {
    title: "NLC Kids",
    who: "Bebés – 5.º grado",
    icon: "kids",
    tint: "bg-sage-100",
    text: "Jesús dijo «dejad a los niños venir a mí» — nosotros solo añadimos galletas y brillantina. Historias bíblicas a su nivel, canciones con movimientos y voluntarios verificados que aman de verdad a sus hijos.",
  },
  {
    title: "Vida Estudiantil",
    who: "Secundaria y Preparatoria",
    icon: "students",
    tint: "bg-gold-100",
    text: "Preguntas reales, adoración fuerte y comida — la fórmula de Hechos 2. Estudiantes profundizando en las Escrituras y construyendo amistades que apuntan a Cristo.",
    href: "/es/students",
    linkLabel: "Visita la página de Vida Estudiantil →",
  },
  {
    title: "Ministerio de Mujeres",
    who: "Mujeres de todas las edades",
    icon: "women",
    tint: "bg-sea-100",
    text: "María y Elisabet lo entendieron: hay cosas que solo se caminan acompañadas. Estudio bíblico, oración honesta y amistad para cada temporada — el café siempre incluido.",
  },
  {
    title: "Ministerio de Hombres",
    who: "Hombres de todas las edades",
    icon: "men",
    tint: "bg-sand-100",
    text: "Hierro con hierro se afila (Proverbios 27:17) — y el desayuno también. Hombres alrededor de la Palabra y la conversación honesta. Sí, hay tocino.",
  },
  {
    title: "Estudio Bíblico para Adultos",
    who: "Adultos y parejas",
    icon: "groups",
    tint: "bg-sage-100",
    text: "Los de Berea examinaban las Escrituras cada día para ver si era verdad (Hechos 17:11) — nosotros apuntamos por lo menos a los domingos. Estudio versículo por versículo donde el sermón se convierte en conversación.",
  },
];

export default function LifeGroupsEs() {
  return (
    <>
      <PageHero
        kicker="Grupos de Vida"
        title="Los círculos son mejores que las filas."
        subtitle="Domingos a las 11:15 AM, justo después de la adoración. Los Grupos de Vida son donde New Life deja de ser un lugar que visitas y se convierte en una familia a la que perteneces."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div
              key={g.title}
              className={`rounded-2xl p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10 ${g.tint}`}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                  {g.who}
                </p>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sea-200/70 bg-white/70">
                  <BrandIcon name={g.icon} size={27} />
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {g.title}
              </h2>
              <p className="mt-3 leading-relaxed text-sea-800/75">{g.text}</p>
              {g.href && (
                <Link
                  href={g.href}
                  className="mt-4 inline-block font-semibold text-gold-700 hover:text-gold-600"
                >
                  {g.linkLabel}
                </Link>
              )}
            </div>
          ))}
          <div className="flex flex-col justify-center rounded-2xl bg-sea-900 p-7">
            <p className="font-display text-2xl font-semibold text-sand-50">
              ¿No sabes dónde encajas?
            </p>
            <p className="mt-3 text-sand-100/80">
              Solo ven el domingo y pregúntale a cualquiera con gafete — nosotros
              mismos te acompañaremos al salón correcto.
            </p>
            <Link
              href="/es/contact"
              className="mt-5 inline-block w-fit rounded-full bg-gold-500 px-6 py-2.5 font-semibold text-sea-950 transition-colors hover:bg-gold-400"
            >
              Haz una Pregunta
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

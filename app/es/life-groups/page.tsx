import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";

export const metadata: Metadata = {
  title: "Grupos de Vida",
  description:
    "Los Grupos de Vida en New Life Church Bonita Springs se reúnen los domingos a las 11:15 AM — grupos para niños, estudiantes, mujeres, hombres y adultos.",
};

const groups = [
  {
    title: "NLC Kids",
    who: "Bebés – 5.º grado",
    text: "Enseñanza bíblica, adoración y diversión apropiadas para cada edad, en un ambiente seguro con voluntarios amorosos y verificados.",
  },
  {
    title: "Vida Estudiantil",
    who: "Secundaria y Preparatoria",
    text: "Estudiantes profundizando en las Escrituras juntos, haciendo preguntas honestas y construyendo amistades que apuntan a Cristo.",
  },
  {
    title: "Ministerio de Mujeres",
    who: "Mujeres de todas las edades",
    text: "Estudio bíblico, oración y amistad genuina — mujeres caminando con Dios y unas con otras en cada temporada.",
  },
  {
    title: "Ministerio de Hombres",
    who: "Hombres de todas las edades",
    text: "Hierro con hierro se afila. Hombres reunidos alrededor de la Palabra y la conversación honesta, llegando a ser los hombres que Dios los llama a ser.",
  },
  {
    title: "Estudio Bíblico para Adultos",
    who: "Adultos y parejas",
    text: "Estudio y discusión versículo por versículo, donde el sermón del domingo se convierte en conversación — y las filas en relaciones.",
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
              className="rounded-2xl border border-sea-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
            >
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                {g.who}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-sea-900">
                {g.title}
              </p>
              <p className="mt-3 leading-relaxed text-sea-800/70">{g.text}</p>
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

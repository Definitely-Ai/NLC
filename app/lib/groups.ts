import type { BrandIconName } from "../components/BrandIcon";

/**
 * Every Life Group at New Life, in both languages.
 *
 * Student Life and Kids Life are Life Groups too — they just meet in their own
 * rooms. Keeping all of them in one file is what stops the EN and ES group
 * lists from drifting apart; preflight can only catch missing *pages*.
 */

/** Who a group is for. Drives the audience filter on the Groups page. */
export type Audience = "kids" | "students" | "youngAdults" | "adults";

/** When a group meets. Drives the day filter. `ask` = no fixed slot right now. */
export type Meeting = "sunday" | "wednesday" | "ask";

export type Group = {
  slug: string;
  name: string;
  /** Optional second line under the name — a series subtitle or motto. */
  tagline?: string;
  audience: Audience;
  meeting: Meeting;
  /** Human-readable age range, e.g. "K – 5th grade". */
  who: string;
  /** Human-readable meeting time, e.g. "Sundays · 9:45 – 10:30 AM". */
  when: string;
  /** Room or building, when the group meets somewhere specific. */
  where?: string;
  text: string;
  /** Short takeaway chips shown under the description. */
  highlights?: string[];
  verse?: string;
  /** People to text about this group, straight off the group's own flyer. */
  contacts?: readonly { name: string; phone: string }[];
  /** Follow links for groups that run their own socials. */
  socials?: readonly { label: string; href: string }[];
  /** Internal link to a fuller page, when one exists. */
  href?: string;
  linkLabel?: string;
  icon: BrandIconName;
  tint: string;
};

const shared = {
  kidsLife: {
    slug: "kids-life",
    audience: "kids",
    meeting: "sunday",
    icon: "kids",
    tint: "bg-sage-100",
  },
  studentLife: {
    slug: "student-life",
    audience: "students",
    meeting: "sunday",
    icon: "students",
    tint: "bg-gold-100",
  },
  yac: {
    slug: "yac",
    audience: "youngAdults",
    meeting: "sunday",
    icon: "groups",
    tint: "bg-sea-100",
    contacts: [
      { name: "Olivia", phone: "239-317-5988" },
      { name: "Natalie", phone: "239-265-7150" },
    ],
    socials: [
      { label: "@joinyac.nlc", href: "https://www.instagram.com/joinyac.nlc/" },
    ],
  },
  tenQuestions: {
    slug: "10-questions",
    audience: "adults",
    meeting: "sunday",
    icon: "groups",
    tint: "bg-sand-100",
  },
  settled: {
    slug: "settled",
    audience: "adults",
    meeting: "wednesday",
    icon: "groups",
    tint: "bg-sea-100",
  },
  forgiving: {
    slug: "forgiving-what-you-cant-forget",
    audience: "adults",
    meeting: "wednesday",
    icon: "groups",
    tint: "bg-sand-100",
  },
  kidzKlub: {
    slug: "kidz-klub",
    audience: "kids",
    meeting: "wednesday",
    icon: "kids",
    tint: "bg-sage-100",
  },
  women: {
    slug: "womens-ministry",
    audience: "adults",
    meeting: "ask",
    icon: "women",
    tint: "bg-sea-100",
  },
  men: {
    slug: "mens-ministry",
    audience: "adults",
    meeting: "ask",
    icon: "men",
    tint: "bg-sand-100",
  },
} as const;

export const groupsEn: Group[] = [
  {
    ...shared.kidsLife,
    name: "Kids Life",
    who: "K – 5th grade",
    when: "Sundays · 9:45 – 10:30 AM",
    text: 'Jesus said "let the little children come to me" — we just add goldfish crackers and craft glitter. Bible stories at their level, songs with motions, and screened volunteers who genuinely love your kids.',
    highlights: ["Screened volunteers"],
  },
  {
    ...shared.studentLife,
    name: "Student Life",
    who: "6th – 12th grade",
    when: "Sundays · 9:45 – 10:30 AM",
    text: "Real questions, loud worship, and food — the Acts 2 formula. Students dig into Scripture, ask the hard stuff, and build friendships that point to Christ.",
    highlights: ["Mission trips", "Winter retreat", "Sunday Night Thang"],
    href: "/students",
    linkLabel: "See the Student Life page →",
  },
  {
    ...shared.yac,
    name: "YAC · Young Adult Collective",
    tagline: "Don't do life alone.",
    who: "Young professionals",
    when: "Sundays · 9:45 – 10:30 AM",
    where: "The Gym",
    text: "College, first job, new city, new marriage — the young-professional years move fast and they are not meant to be walked alone. YAC is a room full of people in the same season, in the Word together.",
    verse: "1 Thessalonians 5:11",
  },
  {
    ...shared.tenQuestions,
    name: "10 Questions Every Christian Must Answer",
    tagline: "Real questions. Biblical answers. Eternal impact.",
    who: "Adults",
    when: "Sundays · 9:45 – 10:30 AM",
    text: "A ten-week study based on the book by Elmer Towns. The questions you have quietly wondered about, asked out loud and answered from Scripture.",
    highlights: [
      "10 weeks",
      "Begins in September",
      "Find clarity. Grow in faith. Live with confidence.",
    ],
  },
  {
    ...shared.settled,
    name: "Settled",
    tagline: "Knowing what you believe. Knowing whose you are.",
    who: "Adults",
    when: "Wednesdays · 6:00 PM",
    text: 'A ten-week journey through 1 John, built around one honest question: "How can I know my faith is real?" John wrote the letter so his readers would stop guessing — we are reading it for the same reason.',
    verse: "1 John 5:13",
    highlights: ["10 weeks", "Verse by verse through 1 John"],
  },
  {
    ...shared.forgiving,
    name: "Forgiving What You Can't Forget",
    tagline: "You were never meant to carry it forever.",
    who: "Adults",
    when: "Wednesdays · 6:00 PM",
    text: "A study through Lysa TerKeurst's book on moving on, making peace with painful memories, and building a life that is beautiful again — with people who will not flinch at the hard parts.",
    highlights: [
      "Healing from the past",
      "Freedom from bitterness",
      "Hope for the future",
    ],
  },
  {
    ...shared.kidzKlub,
    name: "Kidz Klub",
    who: "K – 5th grade",
    when: "Wednesdays · 6:00 – 8:00 PM",
    text: "Midweek games, worship, and Bible teaching for kids — two hours that they will talk about all the way home. Trunk-or-Treat, the Thanksgiving dinner, and the Christmas party all land on Wednesday nights too.",
    highlights: ["Runs Aug 19 – Dec 30", "Back Wednesday, Jan 13"],
  },
  {
    ...shared.women,
    name: "Women's Ministry",
    who: "Women of all ages",
    when: "Ask us for the next start date",
    text: "Mary and Elizabeth got it: some things you can only walk through together. Bible study, honest prayer, and friendship for every season — coffee always included.",
  },
  {
    ...shared.men,
    name: "Men's Ministry",
    who: "Men of all ages",
    when: "Ask us for the next start date",
    text: "Iron sharpens iron (Proverbs 27:17) — and so does breakfast. Men around the Word and honest conversation, becoming who God calls them to be. Yes, there's bacon.",
  },
];

export const groupsEs: Group[] = [
  {
    ...shared.kidsLife,
    name: "Kids Life",
    who: "K – 5.º grado",
    when: "Domingos · 9:45 – 10:30 AM",
    text: 'Jesús dijo "dejad que los niños vengan a mí" — nosotros solo añadimos galletas y purpurina. Historias bíblicas a su nivel, canciones con movimientos y voluntarios verificados que de verdad aman a tus hijos.',
    highlights: ["Voluntarios verificados"],
  },
  {
    ...shared.studentLife,
    name: "Student Life",
    who: "6.º – 12.º grado",
    when: "Domingos · 9:45 – 10:30 AM",
    text: "Preguntas reales, adoración a todo volumen y comida — la fórmula de Hechos 2. Los estudiantes profundizan en la Escritura, hacen las preguntas difíciles y construyen amistades que apuntan a Cristo.",
    highlights: ["Viajes misioneros", "Retiro de invierno", "Sunday Night Thang"],
    href: "/es/students",
    linkLabel: "Ver la página de Student Life →",
  },
  {
    ...shared.yac,
    name: "YAC · Young Adult Collective",
    tagline: "No hagas la vida solo.",
    who: "Jóvenes profesionales",
    when: "Domingos · 9:45 – 10:30 AM",
    where: "El Gimnasio",
    text: "La universidad, el primer trabajo, una ciudad nueva, un matrimonio nuevo — los años de joven profesional van rápido y no fueron hechos para caminarse solo. YAC es una sala llena de gente en la misma etapa, juntos en la Palabra.",
    verse: "1 Tesalonicenses 5:11",
  },
  {
    ...shared.tenQuestions,
    name: "10 Questions Every Christian Must Answer",
    tagline: "Preguntas reales. Respuestas bíblicas. Impacto eterno.",
    who: "Adultos",
    when: "Domingos · 9:45 – 10:30 AM",
    text: "Un estudio de diez semanas basado en el libro de Elmer Towns. Las preguntas que te has hecho en silencio, dichas en voz alta y respondidas desde la Escritura.",
    highlights: [
      "10 semanas",
      "Comienza en septiembre",
      "Encuentra claridad. Crece en fe. Vive con confianza.",
    ],
  },
  {
    ...shared.settled,
    name: "Settled",
    tagline: "Saber lo que crees. Saber de quién eres.",
    who: "Adultos",
    when: "Miércoles · 6:00 PM",
    text: 'Un recorrido de diez semanas por 1 Juan, alrededor de una pregunta honesta: "¿Cómo puedo saber que mi fe es real?" Juan escribió la carta para que sus lectores dejaran de adivinar — la leemos por la misma razón.',
    verse: "1 Juan 5:13",
    highlights: ["10 semanas", "Versículo por versículo en 1 Juan"],
  },
  {
    ...shared.forgiving,
    name: "Forgiving What You Can't Forget",
    tagline: "Nunca fuiste hecho para cargarlo para siempre.",
    who: "Adultos",
    when: "Miércoles · 6:00 PM",
    text: "Un estudio del libro de Lysa TerKeurst sobre seguir adelante, hacer las paces con los recuerdos dolorosos y construir de nuevo una vida hermosa — con personas que no se asustan ante lo difícil.",
    highlights: [
      "Sanidad del pasado",
      "Libertad de la amargura",
      "Esperanza para el futuro",
    ],
  },
  {
    ...shared.kidzKlub,
    name: "Kidz Klub",
    who: "K – 5.º grado",
    when: "Miércoles · 6:00 – 8:00 PM",
    text: "Juegos, adoración y enseñanza bíblica entre semana para niños — dos horas de las que hablarán todo el camino a casa. El Trunk-or-Treat, la cena de Acción de Gracias y la fiesta de Navidad también caen en miércoles.",
    highlights: ["Del 19 de ago al 30 de dic", "Regresa el miércoles 13 de enero"],
  },
  {
    ...shared.women,
    name: "Ministerio de Mujeres",
    who: "Mujeres de todas las edades",
    when: "Pregúntanos por la próxima fecha de inicio",
    text: "María y Elisabet lo entendieron: hay cosas que solo se caminan acompañadas. Estudio bíblico, oración honesta y amistad para cada temporada — el café siempre incluido.",
  },
  {
    ...shared.men,
    name: "Ministerio de Hombres",
    who: "Hombres de todas las edades",
    when: "Pregúntanos por la próxima fecha de inicio",
    text: "El hierro afila al hierro (Proverbios 27:17) — y el desayuno también. Hombres alrededor de la Palabra y de la conversación honesta, llegando a ser quienes Dios los llama a ser. Sí, hay tocino.",
  },
];

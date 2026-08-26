import type { BrandIconName } from "../components/BrandIcon";

/**
 * Every Life Group at New Life, in both languages.
 *
 * Kids Life and Student Life are Life Groups too — they just meet in their own
 * rooms. Keeping all of them in one file is what stops the EN and ES group
 * lists from drifting apart; preflight can only catch missing *pages*.
 *
 * A group can meet more than once a week (Kids Life and Student Life meet
 * Sunday morning AND Wednesday night), so `times` is a list.
 */

/** Broad age band. Drives the "who is it for" filter. */
export type Audience = "kids" | "students" | "youngAdults" | "adults";

/** When a group meets. Drives the day filter. `ask` = no fixed slot right now. */
export type Meeting = "sunday" | "wednesday" | "ask";

/**
 * Life stage, for people who do not think of themselves as an age bracket.
 * A visitor picks the one that sounds like them and gets a short list.
 */
export type LifeStage =
  | "new"
  | "parents"
  | "teens"
  | "youngPro"
  | "couples"
  | "women"
  | "men";

export type GroupTime = {
  day: Meeting;
  /** e.g. "Sundays · 9:45 – 10:30 AM" */
  label: string;
  /** Room or building, when it matters. */
  where?: string;
  /** The Wednesday kids hour is branded "Kidz Klub" — keep that name visible. */
  note?: string;
};

export type Group = {
  slug: string;
  name: string;
  /** Optional second line — a series subtitle or motto. */
  tagline?: string;
  audience: Audience;
  stages: readonly LifeStage[];
  /** Human-readable age range, e.g. "K – 5th grade". */
  who: string;
  times: GroupTime[];
  /** One-paragraph summary, used on the card. */
  text: string;
  /** The fuller story, used on the group's own page. */
  about: string[];
  /** "What a first visit looks like" bullets on the group page. */
  expect?: string[];
  /** Short takeaway chips. */
  highlights?: string[];
  verse?: string;
  /** People to text about this group, straight off the group's own flyer. */
  contacts?: readonly { name: string; phone: string }[];
  socials?: readonly { label: string; href: string }[];
  /**
   * Set this to a file in /public once the real flyer artwork is committed
   * (e.g. "/groups/settled.jpg"). Until then the group renders its brand-art
   * cover, so no page is ever left with a broken image.
   */
  image?: string;
  /** Which brand-art motif to draw on the cover. */
  art: ArtMotif;
  /** Cover colourway. */
  artTone: "sea" | "sage" | "gold" | "night" | "dawn";
  /**
   * Groups whose page lives outside /life-groups/<slug> (Student Life keeps
   * its own long-standing route). Absolute path including the locale prefix.
   */
  href?: string;
  icon: BrandIconName;
  tint: string;
};

export type ArtMotif =
  | "kids"
  | "students"
  | "mountains"
  | "question"
  | "anchor"
  | "sunrise"
  | "women"
  | "men";

/** Everything that is identical between the two languages. */
const shared = {
  kidsLife: {
    slug: "kids-life",
    audience: "kids",
    stages: ["parents", "new"],
    art: "kids",
    artTone: "sage",
    icon: "kids",
    tint: "bg-sage-100",
  },
  studentLife: {
    slug: "student-life",
    audience: "students",
    stages: ["teens", "parents", "new"],
    art: "students",
    artTone: "gold",
    icon: "students",
    tint: "bg-gold-100",
  },
  yac: {
    slug: "yac",
    audience: "youngAdults",
    stages: ["youngPro", "new"],
    art: "mountains",
    artTone: "night",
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
    stages: ["new", "couples"],
    art: "question",
    artTone: "sea",
    icon: "groups",
    tint: "bg-sand-100",
  },
  settled: {
    slug: "settled",
    audience: "adults",
    stages: ["new", "couples"],
    art: "anchor",
    artTone: "night",
    icon: "groups",
    tint: "bg-sea-100",
  },
  forgiving: {
    slug: "forgiving-what-you-cant-forget",
    audience: "adults",
    stages: ["women", "couples"],
    art: "sunrise",
    artTone: "dawn",
    icon: "groups",
    tint: "bg-sand-100",
  },
  women: {
    slug: "womens-ministry",
    audience: "adults",
    stages: ["women"],
    art: "women",
    artTone: "sage",
    icon: "women",
    tint: "bg-sea-100",
  },
  men: {
    slug: "mens-ministry",
    audience: "adults",
    stages: ["men"],
    art: "men",
    artTone: "sea",
    icon: "men",
    tint: "bg-sand-100",
  },
} as const;

export const groupsEn: Group[] = [
  {
    ...shared.kidsLife,
    name: "Kids Life",
    tagline: "Let the little children come to me.",
    who: "K – 5th grade",
    times: [
      { day: "sunday", label: "Sundays · 9:45 – 10:30 AM" },
      {
        day: "wednesday",
        label: "Wednesdays · 6:00 – 8:00 PM",
        note: "Kidz Klub",
      },
    ],
    text: "Bible stories at their level, songs with motions, and screened volunteers who genuinely love your kids. Sunday mornings, plus Kidz Klub on Wednesday nights.",
    about: [
      'Jesus said "let the little children come to me" — we just add goldfish crackers and craft glitter. Kids Life is where K through 5th graders meet the God of the Bible in words they can actually hold onto, with leaders who learn their names in week one.',
      "Sunday mornings run alongside the adult groups, so the whole family is in the building at the same hour. Wednesday nights are Kidz Klub — two hours of games, worship and teaching that they will talk about the whole way home.",
      "Trunk-or-Treat, the Thanksgiving dinner and the Christmas party all land on Wednesday nights too, and families are encouraged to come together for those.",
    ],
    expect: [
      "Check in at the kids desk — a leader will walk you to the right room.",
      "Every volunteer is background-checked, every time.",
      "You will be able to find us fast; we would rather over-explain than have you wander.",
    ],
    highlights: ["Screened volunteers", "Kidz Klub Wednesdays", "K – 5th"],
  },
  {
    ...shared.studentLife,
    name: "Student Life",
    tagline: "Mass × velocity = momentum.",
    who: "6th – 12th grade",
    times: [
      { day: "sunday", label: "Sundays · 9:45 – 10:30 AM" },
      { day: "wednesday", label: "Wednesdays · 6:00 PM" },
    ],
    text: "Real questions, loud worship, and food — the Acts 2 formula. Middle and high schoolers, Sunday mornings and Wednesday nights, led by people who take both the Bible and teenagers seriously.",
    about: [
      "Job asked hard questions. Thomas doubted to Jesus' face. David wrote entire psalms complaining. Your questions are welcome here — we open the Bible and actually deal with them.",
      "Student Life meets twice a week: Sunday mornings with the rest of the Life Groups, and again Wednesday nights. Add mission trips, a winter retreat, and Sunday Night Thang, and there is always something next on the calendar.",
    ],
    expect: [
      "Come as you are — flip-flops are fine.",
      "There will be food. There is always food.",
      "No cliques, and leaders who know your name by the second week.",
    ],
    highlights: ["Mission trips", "Winter retreat", "Sunday Night Thang"],
    href: "/students",
  },
  {
    ...shared.yac,
    name: "YAC · Young Adult Collective",
    tagline: "Don't do life alone.",
    who: "Young professionals",
    times: [
      { day: "sunday", label: "Sundays · 9:45 – 10:30 AM", where: "The Gym" },
    ],
    text: "College, first job, new city, new marriage — the young-professional years move fast and were never meant to be walked alone.",
    about: [
      "The young-professional years are the ones nobody warns you about: the job that eats your week, the friendships that scatter after graduation, the questions about faith that get harder rather than easier.",
      "YAC is a room full of people in exactly that season, in the Word together on Sunday mornings. No performance required, and no one is going to ask why you are not married yet.",
    ],
    expect: [
      "Meet in The Gym — signs will point you there.",
      "Text Olivia or Natalie beforehand and someone will be watching for you.",
      "Show up once with no commitment. That is genuinely the whole ask.",
    ],
    verse: "1 Thessalonians 5:11",
  },
  {
    ...shared.tenQuestions,
    name: "10 Questions Every Christian Must Answer",
    tagline: "Real questions. Biblical answers. Eternal impact.",
    who: "Adults",
    times: [{ day: "sunday", label: "Sundays · 9:45 – 10:30 AM" }],
    text: "A ten-week study based on the book by Elmer Towns. The questions you have quietly wondered about, asked out loud and answered from Scripture.",
    about: [
      "Everyone carries a few questions they have never quite said out loud. This ten-week study, based on Elmer Towns' book, takes ten of the biggest ones and works through what the Bible actually says.",
      "Find clarity. Grow in faith. Live with confidence — that is the whole aim. Begins in September and runs ten weeks.",
    ],
    expect: [
      "Bring a Bible if you have one; there are spares if you don't.",
      "Questions are the point, not an interruption.",
    ],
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
    times: [{ day: "wednesday", label: "Wednesdays · 6:00 PM" }],
    text: 'A ten-week journey through 1 John, built around one honest question: "How can I know my faith is real?"',
    about: [
      '"How can I know my faith is real?" is not a question to be embarrassed by — it is the reason John wrote his first letter in the first place.',
      "Ten weeks, verse by verse through 1 John, for anyone who would rather be settled than be guessing.",
    ],
    expect: [
      "Wednesdays at 6 — come straight from work.",
      "Ten weeks, but nobody is counting your attendance.",
    ],
    verse: "1 John 5:13",
    highlights: ["10 weeks", "Verse by verse through 1 John"],
  },
  {
    ...shared.forgiving,
    name: "Forgiving What You Can't Forget",
    tagline: "You were never meant to carry it forever.",
    who: "Adults",
    times: [{ day: "wednesday", label: "Wednesdays · 6:00 PM" }],
    text: "A study through Lysa TerKeurst's book on moving on, making peace with painful memories, and building a life that is beautiful again.",
    about: [
      "Some things you cannot simply decide to forget. This study walks through Lysa TerKeurst's book on what it looks like to move on anyway — to make peace with painful memories and build a life that is beautiful again.",
      "It is an honest room. Nobody will flinch at the hard parts, and nobody will rush you through them.",
    ],
    expect: [
      "Wednesdays at 6, alongside the other midweek studies.",
      "Share as much or as little as you want to.",
    ],
    highlights: [
      "Healing from the past",
      "Freedom from bitterness",
      "Hope for the future",
    ],
  },
  {
    ...shared.women,
    name: "Women's Ministry",
    who: "Women of all ages",
    times: [{ day: "ask", label: "Ask us for the next start date" }],
    text: "Bible study, honest prayer, and friendship for every season — coffee always included.",
    about: [
      "Mary and Elizabeth got it: some things you can only walk through together. The women of New Life gather for Bible study, honest prayer and the kind of friendship that outlasts a season.",
      "Studies start through the year rather than running continuously — ask us and we will tell you what is next and when.",
    ],
    expect: ["Coffee. Obviously.", "Bring a friend, or come and make some."],
  },
  {
    ...shared.men,
    name: "Men's Ministry",
    who: "Men of all ages",
    times: [{ day: "ask", label: "Ask us for the next start date" }],
    text: "Iron sharpens iron (Proverbs 27:17) — and so does breakfast. Men around the Word and honest conversation.",
    about: [
      "Iron sharpens iron (Proverbs 27:17) — and so does breakfast. Men of New Life gather around the Word and around honest conversation about what it actually looks like to follow Christ this week.",
      "Studies and breakfasts start through the year rather than running continuously — ask us what is next.",
    ],
    expect: ["Yes, there's bacon.", "No one is going to make you pray out loud."],
  },
];

export const groupsEs: Group[] = [
  {
    ...shared.kidsLife,
    name: "Kids Life",
    tagline: "Dejad que los niños vengan a mí.",
    who: "K – 5.º grado",
    times: [
      { day: "sunday", label: "Domingos · 9:45 – 10:30 AM" },
      {
        day: "wednesday",
        label: "Miércoles · 6:00 – 8:00 PM",
        note: "Kidz Klub",
      },
    ],
    text: "Historias bíblicas a su nivel, canciones con movimientos y voluntarios verificados que de verdad aman a tus hijos. Los domingos por la mañana, y Kidz Klub los miércoles por la noche.",
    about: [
      'Jesús dijo "dejad que los niños vengan a mí" — nosotros solo añadimos galletas y purpurina. Kids Life es donde los niños de K a 5.º grado conocen al Dios de la Biblia en palabras que de verdad pueden sostener, con líderes que aprenden sus nombres la primera semana.',
      "Los domingos por la mañana coinciden con los grupos de adultos, así que toda la familia está en el edificio a la misma hora. Los miércoles por la noche es Kidz Klub — dos horas de juegos, adoración y enseñanza de las que hablarán todo el camino a casa.",
      "El Trunk-or-Treat, la cena de Acción de Gracias y la fiesta de Navidad también caen en miércoles, y animamos a las familias a venir juntas.",
    ],
    expect: [
      "Regístrate en el mostrador de niños — un líder te llevará al salón correcto.",
      "Cada voluntario pasa por verificación de antecedentes, siempre.",
      "Nos vas a encontrar rápido; preferimos explicar de más a que andes perdido.",
    ],
    highlights: ["Voluntarios verificados", "Kidz Klub los miércoles", "K – 5.º"],
  },
  {
    ...shared.studentLife,
    name: "Student Life",
    tagline: "Masa × velocidad = impulso.",
    who: "6.º – 12.º grado",
    times: [
      { day: "sunday", label: "Domingos · 9:45 – 10:30 AM" },
      { day: "wednesday", label: "Miércoles · 6:00 PM" },
    ],
    text: "Preguntas reales, adoración a todo volumen y comida — la fórmula de Hechos 2. Jóvenes de secundaria y preparatoria, domingos por la mañana y miércoles por la noche.",
    about: [
      "Job hizo preguntas difíciles. Tomás dudó frente a Jesús. David escribió salmos enteros quejándose. Tus preguntas son bienvenidas aquí — abrimos la Biblia y de verdad las enfrentamos.",
      "Student Life se reúne dos veces por semana: los domingos por la mañana con los demás Grupos de Vida, y otra vez los miércoles por la noche. Súmale viajes misioneros, un retiro de invierno y el Sunday Night Thang, y siempre hay algo próximo en el calendario.",
    ],
    expect: [
      "Ven como estés — las chanclas están bien.",
      "Habrá comida. Siempre hay comida.",
      "Sin grupitos cerrados, y líderes que sabrán tu nombre en la segunda semana.",
    ],
    highlights: ["Viajes misioneros", "Retiro de invierno", "Sunday Night Thang"],
    href: "/es/students",
  },
  {
    ...shared.yac,
    name: "YAC · Young Adult Collective",
    tagline: "No hagas la vida solo.",
    who: "Jóvenes profesionales",
    times: [
      { day: "sunday", label: "Domingos · 9:45 – 10:30 AM", where: "El Gimnasio" },
    ],
    text: "La universidad, el primer trabajo, una ciudad nueva, un matrimonio nuevo — los años de joven profesional van rápido y nunca fueron hechos para caminarse solo.",
    about: [
      "Los años de joven profesional son de los que nadie te advierte: el trabajo que se come la semana, las amistades que se dispersan después de graduarse, las preguntas sobre la fe que se vuelven más difíciles en lugar de más fáciles.",
      "YAC es una sala llena de gente exactamente en esa etapa, juntos en la Palabra los domingos por la mañana. No hay que aparentar nada, y nadie te va a preguntar por qué todavía no te casas.",
    ],
    expect: [
      "Nos reunimos en El Gimnasio — hay letreros que te llevan.",
      "Escríbele antes a Olivia o a Natalie y alguien estará esperándote.",
      "Ven una vez sin ningún compromiso. Eso es todo lo que pedimos.",
    ],
    verse: "1 Tesalonicenses 5:11",
  },
  {
    ...shared.tenQuestions,
    name: "10 Questions Every Christian Must Answer",
    tagline: "Preguntas reales. Respuestas bíblicas. Impacto eterno.",
    who: "Adultos",
    times: [{ day: "sunday", label: "Domingos · 9:45 – 10:30 AM" }],
    text: "Un estudio de diez semanas basado en el libro de Elmer Towns. Las preguntas que te has hecho en silencio, dichas en voz alta y respondidas desde la Escritura.",
    about: [
      "Todos cargamos algunas preguntas que nunca hemos dicho en voz alta. Este estudio de diez semanas, basado en el libro de Elmer Towns, toma diez de las más grandes y trabaja lo que la Biblia realmente dice.",
      "Encuentra claridad. Crece en fe. Vive con confianza — esa es toda la meta. Comienza en septiembre y dura diez semanas.",
    ],
    expect: [
      "Trae una Biblia si tienes; hay de sobra si no.",
      "Las preguntas son el punto, no una interrupción.",
    ],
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
    times: [{ day: "wednesday", label: "Miércoles · 6:00 PM" }],
    text: 'Un recorrido de diez semanas por 1 Juan, alrededor de una pregunta honesta: "¿Cómo puedo saber que mi fe es real?"',
    about: [
      '"¿Cómo puedo saber que mi fe es real?" no es una pregunta de la cual avergonzarse — es la razón por la que Juan escribió su primera carta.',
      "Diez semanas, versículo por versículo en 1 Juan, para cualquiera que prefiera estar seguro en vez de estar adivinando.",
    ],
    expect: [
      "Miércoles a las 6 — ven directo del trabajo.",
      "Diez semanas, pero nadie está contando tus asistencias.",
    ],
    verse: "1 Juan 5:13",
    highlights: ["10 semanas", "Versículo por versículo en 1 Juan"],
  },
  {
    ...shared.forgiving,
    name: "Forgiving What You Can't Forget",
    tagline: "Nunca fuiste hecho para cargarlo para siempre.",
    who: "Adultos",
    times: [{ day: "wednesday", label: "Miércoles · 6:00 PM" }],
    text: "Un estudio del libro de Lysa TerKeurst sobre seguir adelante, hacer las paces con los recuerdos dolorosos y construir de nuevo una vida hermosa.",
    about: [
      "Hay cosas que uno no puede simplemente decidir olvidar. Este estudio recorre el libro de Lysa TerKeurst sobre cómo seguir adelante de todos modos — hacer las paces con los recuerdos dolorosos y construir de nuevo una vida hermosa.",
      "Es una sala honesta. Nadie se va a asustar ante lo difícil, y nadie te va a apurar.",
    ],
    expect: [
      "Miércoles a las 6, junto con los demás estudios de entre semana.",
      "Comparte tanto o tan poco como quieras.",
    ],
    highlights: [
      "Sanidad del pasado",
      "Libertad de la amargura",
      "Esperanza para el futuro",
    ],
  },
  {
    ...shared.women,
    name: "Ministerio de Mujeres",
    who: "Mujeres de todas las edades",
    times: [{ day: "ask", label: "Pregúntanos por la próxima fecha de inicio" }],
    text: "Estudio bíblico, oración honesta y amistad para cada temporada — el café siempre incluido.",
    about: [
      "María y Elisabet lo entendieron: hay cosas que solo se caminan acompañadas. Las mujeres de New Life se reúnen para estudio bíblico, oración honesta y el tipo de amistad que sobrevive a una temporada.",
      "Los estudios comienzan a lo largo del año en vez de correr sin parar — pregúntanos y te decimos cuál sigue y cuándo.",
    ],
    expect: ["Café. Obviamente.", "Trae una amiga, o ven y haz nuevas."],
  },
  {
    ...shared.men,
    name: "Ministerio de Hombres",
    who: "Hombres de todas las edades",
    times: [{ day: "ask", label: "Pregúntanos por la próxima fecha de inicio" }],
    text: "El hierro afila al hierro (Proverbios 27:17) — y el desayuno también. Hombres alrededor de la Palabra y de la conversación honesta.",
    about: [
      "El hierro afila al hierro (Proverbios 27:17) — y el desayuno también. Los hombres de New Life se reúnen alrededor de la Palabra y de conversaciones honestas sobre lo que de verdad significa seguir a Cristo esta semana.",
      "Los estudios y desayunos comienzan a lo largo del año en vez de correr sin parar — pregúntanos qué sigue.",
    ],
    expect: ["Sí, hay tocino.", "Nadie te va a obligar a orar en voz alta."],
  },
];

/** Days a group meets — derived, so the filter can never disagree with `times`. */
export function meetingDays(group: Group): Meeting[] {
  return [...new Set(group.times.map((t) => t.day))];
}

/** Where a group's own page lives. */
export function groupHref(group: Group, locale: "en" | "es"): string {
  if (group.href) return group.href;
  return locale === "es"
    ? `/es/life-groups/${group.slug}`
    : `/life-groups/${group.slug}`;
}

export function findGroup(slug: string, locale: "en" | "es"): Group | undefined {
  return (locale === "es" ? groupsEs : groupsEn).find((g) => g.slug === slug);
}

/** Slugs that get their own generated page under /life-groups. */
export const groupPageSlugs = groupsEn
  .filter((g) => !g.href)
  .map((g) => g.slug);

import type { BrandIconName } from "../components/BrandIcon";
import type { FamilyMarkName } from "../components/FamilyMark";

/**
 * Every Life Group at New Life, in both languages.
 *
 * Kidz Life and Student Life are Life Groups too — they just meet in their own
 * rooms. Keeping all of them in one file is what stops the EN and ES group
 * lists from drifting apart; preflight can only catch missing *pages*.
 *
 * A group can meet more than once a week (Kidz Life and Student Life meet
 * Sunday morning AND Wednesday night), so `times` is a list.
 */

/**
 * Every Wednesday night starts with a family-friendly dinner in the gym before
 * the groups break out. Stated once here and rendered everywhere Wednesdays
 * appear, so it can never be true on one page and missing on another.
 */
export const wednesdayDinner = {
  en: {
    title: "Dinner first — every Wednesday",
    time: "6:00 – 6:30 PM",
    where: "The Gym",
    text: "A family-friendly dinner in the gym before groups break out. Everyone eats, nobody cooks.",
    short: "Family-friendly dinner in the gym, 6:00 – 6:30 PM.",
  },
  es: {
    title: "Primero la cena — todos los miércoles",
    time: "6:00 – 6:30 PM",
    where: "El Gimnasio",
    text: "Una cena familiar en el gimnasio antes de que los grupos se separen. Todos comen, nadie cocina.",
    short: "Cena familiar en el gimnasio, de 6:00 a 6:30 PM.",
  },
} as const;

/**
 * The "find your group" sign-up form the printed flyers point people to.
 * One constant so the link can never rot on one page and not another.
 */
export const groupSignupForm = {
  href: "https://forms.gle/niy27TnyfFqcC8iZ6",
  en: {
    cta: "Sign Up for a Group",
    title: "Ready to pick one?",
    text: "Fill out the Find Your Group form and we'll get you connected to the right room — it takes about a minute.",
  },
  es: {
    cta: "Inscríbete en un Grupo",
    title: "¿Listo para elegir uno?",
    text: "Llena el formulario Encuentra tu Grupo y te conectamos con el salón correcto — toma como un minuto.",
  },
} as const;

/**
 * The church runs a bus for K–12 students in Bonita on Wednesday nights.
 * Stated once, shown anywhere Wednesday nights or kids/students appear.
 */
export const busMinistry = {
  en: {
    title: "Need a ride? We run a bus.",
    text: "New Life is proud to offer a bus ministry for K–12 students across Bonita on Wednesday nights. If getting here is the only thing standing in the way, it does not have to be.",
    cta: "Call the church at (239) 992-2952 for pickup details.",
    short: "Wednesday bus pickup for K–12 across Bonita — call (239) 992-2952.",
  },
  es: {
    title: "¿Necesitas transporte? Tenemos autobús.",
    text: "New Life se enorgullece de ofrecer un ministerio de autobús para estudiantes de K a 12.º en todo Bonita los miércoles por la noche. Si llegar hasta aquí es lo único que estorba, no tiene por qué serlo.",
    cta: "Llama a la iglesia al (239) 992-2952 para los detalles de recogida.",
    short: "Autobús los miércoles para K–12.º en todo Bonita — llama al (239) 992-2952.",
  },
} as const;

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
  /**
   * The group's Family Life mark, if it has one. Used as the cover when no
   * flyer photo exists, and as the badge on its card and page.
   */
  mark?: FamilyMarkName;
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
  littleLife: {
    slug: "little-life",
    mark: "little",
    audience: "kids",
    stages: ["parents", "new"],
    art: "kids",
    artTone: "sage",
    icon: "kids",
    tint: "bg-sage-100",
  },
  parentLife: {
    slug: "parent-life",
    mark: "parent",
    audience: "adults",
    stages: ["parents", "couples", "new"],
    art: "sunrise",
    artTone: "night",
    icon: "groups",
    tint: "bg-sea-100",
  },
  kidsLife: {
    slug: "kids-life",
    mark: "kidz",
    audience: "kids",
    stages: ["parents", "new"],
    art: "kids",
    artTone: "sage",
    icon: "kids",
    tint: "bg-sage-100",
    socials: [
      {
        label: "New Life Kids on Facebook",
        href: "https://www.facebook.com/newlifekidsbonita",
      },
    ],
  },
  studentLife: {
    slug: "student-life",
    mark: "student",
    image: "/groups/student-life.jpg",
    audience: "students",
    stages: ["teens", "parents", "new"],
    art: "students",
    artTone: "gold",
    icon: "students",
    tint: "bg-gold-100",
    socials: [
      {
        label: "@nlc_bonita_students",
        href: "https://www.instagram.com/nlc_bonita_students/",
      },
      {
        label: "NLCB Students on Facebook",
        href: "https://www.facebook.com/NLCBStudents",
      },
    ],
  },
  yac: {
    slug: "yac",
    image: "/groups/yac.jpg",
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
    image: "/groups/10-questions.jpg",
    audience: "adults",
    stages: ["new", "couples"],
    art: "question",
    artTone: "sea",
    icon: "groups",
    tint: "bg-sand-100",
  },
  settled: {
    slug: "settled",
    image: "/groups/settled.jpg",
    audience: "adults",
    stages: ["new", "couples"],
    art: "anchor",
    artTone: "night",
    icon: "groups",
    tint: "bg-sea-100",
  },
  forgiving: {
    slug: "forgiving-what-you-cant-forget",
    image: "/groups/forgiving-what-you-cant-forget.jpg",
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
    ...shared.littleLife,
    name: "Little Life",
    tagline: "He gathers the lambs in his arms.",
    who: "Infants – Pre-K",
    times: [
      { day: "ask", label: "Ask us about Sunday care for your little one" },
    ],
    text: "The youngest end of Family Life — a calm, clean, well-staffed room for the ones who are not quite ready for Kidz Life.",
    about: [
      "Isaiah says God gathers the lambs in his arms and carries them close to his heart. That is roughly the job description here: hold them, feed them, keep them safe, and hand them back to you happy.",
      "Little Life is the room below Kidz Life — infants through Pre-K, with screened volunteers who will learn your child's name and yours. Parents are welcome to stay the first time; most stop needing to by week two.",
      "The same ages are served through the week by Bonita Springs Academy, the church's own preschool on this campus.",
    ],
    expect: [
      "Check in at the kids desk — a leader will walk you to the room.",
      "Every volunteer is background-checked, every time.",
      "Bring the bag. Bottles, wipes, the specific blanket — no explanation needed.",
      "We will come and find you if you are needed. You will not miss anything important.",
    ],
    highlights: ["Screened volunteers", "Infants – Pre-K"],
  },
  {
    ...shared.kidsLife,
    name: "Kidz Life",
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
      'Jesus said "let the little children come to me" — we just add goldfish crackers and craft glitter. Kidz Life is where K through 5th graders meet the God of the Bible in words they can actually hold onto, with leaders who learn their names in week one.',
      "Sunday mornings run alongside the adult groups, so the whole family is in the building at the same hour. Wednesday nights are Kidz Klub — two hours of games, worship and teaching that they will talk about the whole way home.",
      "Trunk-or-Treat, the Thanksgiving dinner and the Christmas party all land on Wednesday nights too, and families are encouraged to come together for those.",
    ],
    expect: [
      "Check in at the kids desk — a leader will walk you to the right room.",
      "Every volunteer is background-checked, every time.",
      "You will be able to find us fast; we would rather over-explain than have you wander.",
      "Wednesday nights start with dinner in the gym at 6:00, so you are not cooking after work.",
      "Need a ride? Our bus picks up K–12 across Bonita on Wednesdays — call (239) 992-2952.",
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
      "There will be food. There is always food — Wednesdays start with dinner in the gym at 6:00.",
      "No cliques, and leaders who know your name by the second week.",
      "Need a ride? The church bus picks up K–12 across Bonita on Wednesdays — call (239) 992-2952.",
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
      {
        day: "sunday",
        label: "Sundays · 9:30 AM coffee, 9:45 study",
        where: "The Gym",
        note: "Coffee, donuts and pastries from 9:30",
      },
    ],
    text: "College, first job, new city, new marriage — the young-professional years move fast and were never meant to be walked alone.",
    about: [
      "The young-professional years are the ones nobody warns you about: the job that eats your week, the friendships that scatter after graduation, the church you keep meaning to try. It is the easiest season in life to quietly drift — not because you decided to, but because nothing on your calendar stops you.",
      "YAC exists to be the thing on your calendar. A room full of people in exactly that season, in the Word together on Sunday mornings, who will notice when you are not there.",
      "Doors open at 9:30 in The Gym with coffee, donuts and pastries — that half hour before the study is not filler, it is most of the point. The Bible study starts at 9:45.",
      "And it does not stop on Sunday: sunset at Bonita Beach with ice cream after, bowling and laser tag at HeadPinz, Topgolf, dinner and a drive through the Christmas lights. Friendship gets built somewhere other than a row of chairs.",
    ],
    expect: [
      "Doors open at 9:30 in The Gym for coffee, donuts and pastries — the study starts at 9:45.",
      "Walk in alone and you will not stay alone; someone will come find you.",
      "Text Olivia or Natalie beforehand and they will be watching for you at the door.",
      "No Bible knowledge required, and nobody is going to put you on the spot to pray out loud.",
      "Show up once with no commitment. That is genuinely the whole ask.",
    ],
    verse: "1 Thessalonians 5:11",
  },
  {
    ...shared.parentLife,
    name: "Parent Life",
    tagline: "Train up a child.",
    who: "Parents",
    times: [{ day: "ask", label: "Ask us for the next start date" }],
    text: "Parenting is discipleship nobody gets to opt into. Parent Life is the room where parents work it out together instead of alone in the car.",
    about: [
      "Proverbs tells parents to train up a child in the way he should go. It does not include the part about what to do when he will not go, which is the part most of us actually need.",
      "Parent Life gathers parents at every stage — toddlers, middle school, the ones who have left home and the ones you wish would — around Scripture and honest conversation about what following Christ looks like inside a house with other people in it.",
      "Nobody is here because they have it handled. Bring the week you actually had.",
    ],
    expect: [
      "What is said about your kids in this room stays in this room.",
      "No one will hold up their family as the example. That is not what this is.",
      "Come alone or come as a couple — both are normal here.",
      "You can listen for as many weeks as you like before you say a word.",
    ],
  },
  {
    ...shared.tenQuestions,
    name: "10 Questions Every Christian Must Answer",
    tagline: "Real questions. Biblical answers. Eternal impact.",
    who: "Adults",
    times: [{ day: "sunday", label: "Sundays · 9:45 – 10:30 AM" }],
    text: "A ten-week study based on the book by Elmer Towns. The questions you have quietly wondered about, asked out loud and answered from Scripture.",
    about: [
      "Most of us carry a few questions we have never quite said out loud — the ones that feel too basic to ask after this many years in church, or too big to bring up in a hallway conversation.",
      "This ten-week study, based on Elmer Towns' book, takes ten of the biggest ones and works through what the Bible actually says. Not what we wish it said, and not a tidy answer that dissolves the moment you leave the room.",
      "If you have been a Christian for thirty years or thirty days, the questions are the same ones. Find clarity. Grow in faith. Live with confidence. Begins in September and runs ten weeks.",
    ],
    expect: [
      "Bring a Bible if you have one; there are spares if you don't.",
      "Questions are the point, not an interruption — including the ones you are embarrassed to ask.",
      "Nobody is graded, and nobody has to read aloud.",
      "Missed a week? Come anyway. Each one stands on its own.",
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
      '"How can I know my faith is real?" is not a question to be embarrassed by. It is the reason John wrote his first letter in the first place — he says so outright at the end of it.',
      "Some people arrive at this study after a long stretch of going through the motions. Some arrive after a hard year that shook loose things they thought were nailed down. Both belong here.",
      "Ten weeks, verse by verse through 1 John, for anyone who would rather be settled than be guessing. Wednesdays at 6, right after dinner in the gym.",
    ],
    expect: [
      "Dinner in the gym first at 6:00 — eat with us, then we break out.",
      "Come straight from work; nobody is checking what you are wearing.",
      "Ten weeks, but nobody is counting your attendance.",
      "You can sit and listen for as many weeks as you want before you say a word.",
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
      "Some things you cannot simply decide to forget. The advice to \"just forgive and move on\" tends to come from people who have not had to do it, and it leaves you carrying the weight plus the guilt of still carrying it.",
      "This study walks through Lysa TerKeurst's book on what it actually looks like to move on — to make peace with painful memories, to stop rehearsing the conversation, and to build a life that is beautiful again on the other side.",
      "It is an honest room. Nobody will flinch at the hard parts, nobody will rush you through them, and what is said here is not repeated anywhere else.",
    ],
    expect: [
      "Dinner in the gym at 6:00 first, then we break out.",
      "Share as much or as little as you want to — listening is a full and honest way to participate.",
      "What is said in the room stays in the room.",
      "You do not have to be \"over it\" to come. That is rather the point.",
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
    times: [
      { day: "sunday", label: "Sundays · 9:45 AM", where: "Classroom B", note: "Rooted class" },
      { day: "ask", label: "Mondays & Fridays · 9:30 AM", where: "Classroom B", note: "Ladies' gathering" },
    ],
    text: "Bible study, honest prayer, and friendship for every season — coffee always included.",
    about: [
      "Mary went to Elizabeth's house first. Before the shepherds, before the wise men, before anyone else believed her — she found the one woman who would understand, and stayed three months. Some things you can only walk through with someone who has been there.",
      "The women of New Life gather for Bible study, honest prayer, and the kind of friendship that outlasts a season. Newly married, thirty years in, raising toddlers, raising nobody, brand new to Bonita or here your whole life — the door is the same width for all of it.",
      "It is not only Bible study, either. The group gets out of the building: an early morning at the Naples Zoo in October is next on the calendar.",
      "The Rooted class meets Sunday mornings at 9:45 in Classroom B, and the ladies gather again Mondays and Fridays at 9:30 AM in Classroom B.",
      "Other studies start through the year rather than running continuously — ask us and we will tell you what is next and when.",
    ],
    expect: [
      "Coffee. Obviously.",
      "Come alone — you will not leave alone.",
      "No one will ask you to volunteer for anything on your first visit.",
      "Bring the season you are actually in, not the one you think you should be in.",
    ],
  },
  {
    ...shared.men,
    name: "Men's Ministry",
    who: "Men of all ages",
    times: [
      { day: "ask", label: "2nd & 4th Tuesdays", note: "Call (239) 992-2952 for more information" },
    ],
    text: "Iron sharpens iron (Proverbs 27:17) — and so does breakfast. Men around the Word and honest conversation.",
    about: [
      "Most men will tell you they are fine. Proverbs 27:17 says iron sharpens iron, which is a way of saying that nobody gets sharper alone — and that the sharpening involves some friction.",
      "The men of New Life gather around the Word and around honest conversation about what following Christ actually looks like this week: at work, at home, with your kids, with your temper, with your phone. Nobody is performing, because everyone in the room already knows better.",
      "If \"small group\" is a phrase that makes you want to stay home, start with the breakfast. Bring a friend and say nothing the whole time if you want. It counts.",
      "The men meet every second and fourth Tuesday — call the church office at (239) 992-2952 for more information.",
    ],
    expect: [
      "Yes, there's bacon.",
      "No one is going to make you pray out loud.",
      "You will not be asked to share anything you did not choose to share.",
      "Come once and decide after. Nobody will chase you.",
    ],
  },
];

export const groupsEs: Group[] = [
  {
    ...shared.littleLife,
    name: "Little Life",
    tagline: "Recoge los corderos en sus brazos.",
    who: "Bebés – Pre-K",
    times: [
      { day: "ask", label: "Pregúntanos por el cuidado dominical para tu pequeño" },
    ],
    text: "El extremo más pequeño de Family Life — un salón tranquilo, limpio y bien atendido para los que todavía no llegan a Kidz Life.",
    about: [
      "Isaías dice que Dios recoge los corderos en sus brazos y los lleva junto a su pecho. Esa es más o menos la descripción del trabajo aquí: cargarlos, alimentarlos, cuidarlos y devolvértelos contentos.",
      "Little Life es el salón antes de Kidz Life — de bebés a Pre-K, con voluntarios verificados que aprenderán el nombre de tu hijo y el tuyo. Los papás pueden quedarse la primera vez; casi todos dejan de necesitarlo para la segunda semana.",
      "Las mismas edades se atienden entre semana en Bonita Springs Academy, el preescolar de la iglesia en este mismo campus.",
    ],
    expect: [
      "Regístrate en el mostrador de niños — un líder te llevará al salón.",
      "Cada voluntario pasa por verificación de antecedentes, siempre.",
      "Trae la pañalera. Biberones, toallitas, la cobija específica — no hace falta explicar nada.",
      "Te buscamos si te necesitamos. No te vas a perder nada importante.",
    ],
    highlights: ["Voluntarios verificados", "Bebés – Pre-K"],
  },
  {
    ...shared.kidsLife,
    name: "Kidz Life",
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
      'Jesús dijo "dejad que los niños vengan a mí" — nosotros solo añadimos galletas y purpurina. Kidz Life es donde los niños de K a 5.º grado conocen al Dios de la Biblia en palabras que de verdad pueden sostener, con líderes que aprenden sus nombres la primera semana.',
      "Los domingos por la mañana coinciden con los grupos de adultos, así que toda la familia está en el edificio a la misma hora. Los miércoles por la noche es Kidz Klub — dos horas de juegos, adoración y enseñanza de las que hablarán todo el camino a casa.",
      "El Trunk-or-Treat, la cena de Acción de Gracias y la fiesta de Navidad también caen en miércoles, y animamos a las familias a venir juntas.",
    ],
    expect: [
      "Regístrate en el mostrador de niños — un líder te llevará al salón correcto.",
      "Cada voluntario pasa por verificación de antecedentes, siempre.",
      "Nos vas a encontrar rápido; preferimos explicar de más a que andes perdido.",
      "Los miércoles empiezan con la cena en el gimnasio a las 6:00, así que no cocinas después del trabajo.",
      "¿Necesitas transporte? Nuestro autobús recoge de K a 12.º en todo Bonita los miércoles — llama al (239) 992-2952.",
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
      "Student Life se reúne dos veces por semana: los domingos por la mañana con los demás Life Groups, y otra vez los miércoles por la noche. Súmale viajes misioneros, un retiro de invierno y el Sunday Night Thang, y siempre hay algo próximo en el calendario.",
    ],
    expect: [
      "Ven como estés — las chanclas están bien.",
      "Habrá comida. Siempre hay comida — los miércoles empiezan con la cena en el gimnasio a las 6:00.",
      "Sin grupitos cerrados, y líderes que sabrán tu nombre en la segunda semana.",
      "¿Necesitas transporte? El autobús de la iglesia recoge de K a 12.º en todo Bonita los miércoles — llama al (239) 992-2952.",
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
      {
        day: "sunday",
        label: "Domingos · café a las 9:30, estudio a las 9:45",
        where: "El Gimnasio",
        note: "Café, donas y pan dulce desde las 9:30",
      },
    ],
    text: "La universidad, el primer trabajo, una ciudad nueva, un matrimonio nuevo — los años de joven profesional van rápido y nunca fueron hechos para caminarse solo.",
    about: [
      "Los años de joven profesional son de los que nadie te advierte: el trabajo que se come la semana, las amistades que se dispersan después de graduarse, la iglesia que siempre piensas probar. Es la etapa más fácil de la vida para alejarse sin darse cuenta — no porque lo hayas decidido, sino porque nada en tu calendario te detiene.",
      "YAC existe para ser eso en tu calendario. Una sala llena de gente exactamente en esa etapa, juntos en la Palabra los domingos por la mañana, que se dan cuenta cuando no estás.",
      "Las puertas abren a las 9:30 en El Gimnasio con café, donas y pan dulce — esa media hora antes del estudio no es relleno, es casi todo el punto. El estudio bíblico empieza a las 9:45.",
      "Y no se acaba el domingo: el atardecer en Bonita Beach con helado después, boliche y laser tag en HeadPinz, Topgolf, cena y un paseo entre las luces de Navidad. La amistad se construye en algún lugar que no es una fila de sillas.",
    ],
    expect: [
      "Las puertas abren a las 9:30 en El Gimnasio con café, donas y pan dulce — el estudio empieza a las 9:45.",
      "Entra solo y no te quedarás solo; alguien va a ir a buscarte.",
      "Escríbele antes a Olivia o a Natalie y te estarán esperando en la puerta.",
      "No hace falta saber de la Biblia, y nadie te va a poner en aprietos para orar en voz alta.",
      "Ven una vez sin ningún compromiso. Eso es todo lo que pedimos.",
    ],
    verse: "1 Tesalonicenses 5:11",
  },
  {
    ...shared.parentLife,
    name: "Parent Life",
    tagline: "Instruye al niño en su camino.",
    who: "Padres",
    times: [{ day: "ask", label: "Pregúntanos por la próxima fecha de inicio" }],
    text: "Criar hijos es discipulado al que nadie se apuntó. Parent Life es el salón donde los padres lo resuelven juntos en vez de solos en el carro.",
    about: [
      "Proverbios les dice a los padres que instruyan al niño en su camino. No incluye la parte de qué hacer cuando el niño no quiere ir, que es justo la parte que casi todos necesitamos.",
      "Parent Life reúne a padres de todas las etapas — de niños pequeños, de secundaria, de los que ya se fueron de casa y de los que ojalá se fueran — alrededor de la Escritura y de conversaciones honestas sobre cómo se ve seguir a Cristo dentro de una casa con más gente adentro.",
      "Nadie está aquí porque lo tenga resuelto. Trae la semana que de verdad tuviste.",
    ],
    expect: [
      "Lo que se dice de tus hijos en este salón se queda en este salón.",
      "Nadie va a presentar a su familia como el ejemplo. De eso no se trata.",
      "Ven solo o ven en pareja — las dos cosas son normales aquí.",
      "Puedes escuchar las semanas que quieras antes de decir una palabra.",
    ],
  },
  {
    ...shared.tenQuestions,
    name: "10 Questions Every Christian Must Answer",
    tagline: "Preguntas reales. Respuestas bíblicas. Impacto eterno.",
    who: "Adultos",
    times: [{ day: "sunday", label: "Domingos · 9:45 – 10:30 AM" }],
    text: "Un estudio de diez semanas basado en el libro de Elmer Towns. Las preguntas que te has hecho en silencio, dichas en voz alta y respondidas desde la Escritura.",
    about: [
      "Casi todos cargamos algunas preguntas que nunca hemos dicho en voz alta — las que parecen demasiado básicas para preguntarlas después de tantos años en la iglesia, o demasiado grandes para sacarlas en una plática de pasillo.",
      "Este estudio de diez semanas, basado en el libro de Elmer Towns, toma diez de las más grandes y trabaja lo que la Biblia realmente dice. No lo que quisiéramos que dijera, ni una respuesta bonita que se deshace apenas sales del salón.",
      "Si llevas treinta años como cristiano o treinta días, las preguntas son las mismas. Encuentra claridad. Crece en fe. Vive con confianza. Comienza en septiembre y dura diez semanas.",
    ],
    expect: [
      "Trae una Biblia si tienes; hay de sobra si no.",
      "Las preguntas son el punto, no una interrupción — incluidas las que te da pena hacer.",
      "Nadie te califica y nadie tiene que leer en voz alta.",
      "¿Te perdiste una semana? Ven igual. Cada sesión se sostiene sola.",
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
      '"¿Cómo puedo saber que mi fe es real?" no es una pregunta de la cual avergonzarse. Es la razón por la que Juan escribió su primera carta — lo dice él mismo al final de ella.',
      "Algunos llegan a este estudio después de una larga temporada de solo cumplir. Otros llegan después de un año difícil que sacudió cosas que creían bien clavadas. Los dos pertenecen aquí.",
      "Diez semanas, versículo por versículo en 1 Juan, para cualquiera que prefiera estar seguro en vez de estar adivinando. Miércoles a las 6, justo después de la cena en el gimnasio.",
    ],
    expect: [
      "Primero la cena en el gimnasio a las 6:00 — come con nosotros y después nos separamos.",
      "Ven directo del trabajo; nadie está revisando cómo vienes vestido.",
      "Diez semanas, pero nadie está contando tus asistencias.",
      "Puedes sentarte a escuchar todas las semanas que quieras antes de decir una palabra.",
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
      'Hay cosas que uno no puede simplemente decidir olvidar. El consejo de "perdona y sigue adelante" suele venir de gente que no ha tenido que hacerlo, y te deja cargando el peso más la culpa de seguir cargándolo.',
      "Este estudio recorre el libro de Lysa TerKeurst sobre lo que de verdad significa seguir adelante — hacer las paces con los recuerdos dolorosos, dejar de ensayar la conversación y construir del otro lado una vida hermosa otra vez.",
      "Es una sala honesta. Nadie se va a asustar ante lo difícil, nadie te va a apurar, y lo que se dice aquí no se repite en ningún otro lado.",
    ],
    expect: [
      "Primero la cena en el gimnasio a las 6:00 y después nos separamos.",
      "Comparte tanto o tan poco como quieras — escuchar también es participar de verdad.",
      "Lo que se dice en la sala se queda en la sala.",
      'No tienes que haberlo "superado" para venir. Justamente de eso se trata.',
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
    times: [
      { day: "sunday", label: "Domingos · 9:45 AM", where: "Salón B", note: "Clase Rooted" },
      { day: "ask", label: "Lunes y viernes · 9:30 AM", where: "Salón B", note: "Reunión de damas" },
    ],
    text: "Estudio bíblico, oración honesta y amistad para cada temporada — el café siempre incluido.",
    about: [
      "María fue primero a casa de Elisabet. Antes de los pastores, antes de los magos, antes de que nadie más le creyera — buscó a la única mujer que iba a entenderla, y se quedó tres meses. Hay cosas que solo se caminan con alguien que ya pasó por ahí.",
      "Las mujeres de New Life se reúnen para estudio bíblico, oración honesta y el tipo de amistad que sobrevive a una temporada. Recién casada, treinta años de matrimonio, criando niños pequeños, sin criar a nadie, nueva en Bonita o de aquí de toda la vida — la puerta es igual de ancha para todas.",
      "Y no es solo estudio bíblico: el grupo también sale. Una mañana temprano en el zoológico de Naples en octubre es lo próximo en el calendario.",
      "La clase Rooted se reúne los domingos por la mañana a las 9:45 en el Salón B, y las damas se reúnen otra vez los lunes y viernes a las 9:30 AM en el Salón B.",
      "Los demás estudios comienzan a lo largo del año en vez de correr sin parar — pregúntanos y te decimos cuál sigue y cuándo.",
    ],
    expect: [
      "Café. Obviamente.",
      "Ven sola — no te vas a ir sola.",
      "Nadie te va a pedir que te ofrezcas para nada en tu primera visita.",
      "Trae la temporada en la que de verdad estás, no la que crees que deberías estar.",
    ],
  },
  {
    ...shared.men,
    name: "Ministerio de Hombres",
    who: "Hombres de todas las edades",
    times: [
      { day: "ask", label: "2.º y 4.º martes de cada mes", note: "Llama al (239) 992-2952 para más información" },
    ],
    text: "El hierro afila al hierro (Proverbios 27:17) — y el desayuno también. Hombres alrededor de la Palabra y de la conversación honesta.",
    about: [
      "Casi todos los hombres te dirán que están bien. Proverbios 27:17 dice que el hierro afila al hierro, que es una forma de decir que nadie se afila solo — y que afilarse implica algo de fricción.",
      "Los hombres de New Life se reúnen alrededor de la Palabra y de conversaciones honestas sobre lo que seguir a Cristo significa de verdad esta semana: en el trabajo, en la casa, con tus hijos, con tu carácter, con tu teléfono. Nadie está actuando, porque todos en la sala ya se conocen demasiado bien.",
      'Si "grupo pequeño" es una frase que te dan ganas de quedarte en casa, empieza por el desayuno. Trae a un amigo y no digas nada en toda la mañana si quieres. Igual cuenta.',
      "Los hombres se reúnen cada segundo y cuarto martes del mes — llama a la oficina de la iglesia al (239) 992-2952 para más información.",
    ],
    expect: [
      "Sí, hay tocino.",
      "Nadie te va a obligar a orar en voz alta.",
      "No se te va a pedir que compartas nada que no hayas decidido compartir.",
      "Ven una vez y decide después. Nadie te va a perseguir.",
    ],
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

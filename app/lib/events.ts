/**
 * Every dated event at New Life, in both languages.
 *
 * Dates are plain ISO `YYYY-MM-DD` strings in the church's local calendar —
 * never `new Date()` at module scope, because these pages are statically
 * built and "today" has to be decided in the visitor's browser instead.
 *
 * Add an event to BOTH `eventsEn` and `eventsEs`, sharing an `id`.
 */

export type EventAudience =
  | "everyone"
  | "kids"
  | "students"
  | "youngAdults"
  | "women";

export type ChurchEvent = {
  id: string;
  title: string;
  /** ISO start date, e.g. "2026-09-06". */
  start: string;
  /** ISO end date for multi-day events; omit for single-day. */
  end?: string;
  /** Human-readable time, e.g. "8:00 PM – 8:00 AM". */
  time?: string;
  where?: string;
  audience: EventAudience;
  text?: string;
  /** The practical instruction — what to bring, who to call. */
  note?: string;
};

/** Ministry colourways, shared by both languages. */
export const audienceTone: Record<
  EventAudience,
  { chip: string; dot: string; ring: string }
> = {
  everyone: {
    chip: "bg-sea-100 text-sea-900",
    dot: "bg-sea-700",
    ring: "ring-sea-200",
  },
  kids: {
    chip: "bg-sage-100 text-sea-900",
    dot: "bg-sage-600",
    ring: "ring-sage-200",
  },
  students: {
    chip: "bg-gold-100 text-sea-900",
    dot: "bg-gold-600",
    ring: "ring-gold-200",
  },
  youngAdults: {
    chip: "bg-sand-200 text-sea-900",
    dot: "bg-sand-300",
    ring: "ring-sand-200",
  },
  women: {
    chip: "bg-sage-100 text-sea-900",
    dot: "bg-sage-500",
    ring: "ring-sage-200",
  },
};

export const eventsEn: ChurchEvent[] = [
  {
    id: "snt-lock-in",
    title: "Student Lock-In",
    start: "2026-09-06",
    time: "8:00 PM – 8:00 AM",
    audience: "students",
    text: "Sunday Night Thang goes all night. 6th–12th graders only — games, worship, and very little sleep.",
  },
  {
    id: "back-to-church",
    title: "Back to Church Sunday",
    start: "2026-09-20",
    where: "The Gym",
    audience: "everyone",
    text: "A national Back to Church Sunday, church-wide, with a potluck in the gym after the service.",
    note: "The church provides the chicken — bring a side or a dessert to share.",
  },
  {
    id: "yac-beach-sunset",
    title: "YAC · Sunset at Bonita Beach",
    start: "2026-09-26",
    time: "5:00 PM",
    where: "Bonita Beach",
    audience: "youngAdults",
    text: "Sunset on the beach, then Royal Scoop for ice cream afterward.",
  },
  {
    id: "snt-messy-games",
    title: "Messy Games Night",
    start: "2026-10-04",
    audience: "students",
    text: "Sunday Night Thang. Wear something you do not love.",
  },
  {
    id: "yac-headpinz",
    title: "YAC · Bowling & Laser Tag",
    start: "2026-10-17",
    time: "7:00 PM",
    where: "HeadPinz",
    audience: "youngAdults",
  },
  {
    id: "womens-naples-zoo",
    title: "Women's Life Group · Naples Zoo",
    start: "2026-10-24",
    time: "Around 9:00 AM",
    where: "Naples Zoo",
    audience: "women",
    text: "An early-morning trip to the Naples Zoo with the women's group.",
    note: "Message us for details, or call the church office at (239) 992-2952.",
  },
  {
    id: "trunk-or-treat",
    title: "Trunk-or-Treat",
    start: "2026-10-28",
    time: "6:30 – 8:00 PM",
    audience: "everyone",
    text: "Decorated trunks, candy, and the whole church family. Families are encouraged to come together.",
  },
  {
    id: "yac-topgolf",
    title: "YAC · Topgolf",
    start: "2026-11-07",
    time: "6:00 PM",
    where: "Topgolf",
    audience: "youngAdults",
  },
  {
    id: "operation-christmas-child",
    title: "Operation Christmas Child",
    start: "2026-11-16",
    end: "2026-11-23",
    time: "10:00 AM – Noon daily",
    audience: "everyone",
    text: "National collection week for shoebox gifts. Drop yours off any day that week.",
  },
  {
    id: "thanksgiving-dinner",
    title: "Thanksgiving Dinner",
    start: "2026-11-18",
    time: "6:00 PM",
    audience: "everyone",
    text: "The whole church around one table on a Wednesday night.",
    note: "All the food is provided — just bring yourself.",
  },
  {
    id: "student-mission-puebla",
    title: "Mission Trip · Puebla, Mexico",
    start: "2026-11-20",
    end: "2026-11-27",
    audience: "everyone",
    text: "A church-wide mission trip — open to the whole church, not students only.",
  },
  {
    id: "yac-lights",
    title: "YAC · Dinner & Christmas Lights",
    start: "2026-12-12",
    audience: "youngAdults",
    text: "Dinner together, then out to see the Christmas lights.",
  },
  {
    id: "christmas-service",
    title: "NLC Christmas Service",
    start: "2026-12-13",
    audience: "everyone",
    text: "Our Christmas service — the kids sing in worship.",
  },
  {
    id: "kidz-christmas-party",
    title: "Kidz Klub Christmas Party",
    start: "2026-12-16",
    time: "6:00 – 8:00 PM",
    audience: "kids",
  },
  {
    id: "christmas-eve",
    title: "Christmas Eve Candlelight Service",
    start: "2026-12-24",
    audience: "everyone",
    text: "Candlelight, carols, and the reason for all of it.",
  },
  {
    id: "winter-retreat",
    title: "Student Winter Retreat · Camp Crosspoint, GA",
    start: "2027-02-12",
    end: "2027-02-15",
    audience: "students",
  },
  {
    id: "student-mission-bayamon",
    title: "Student Mission Trip · Bayamón, Puerto Rico",
    start: "2027-06-12",
    end: "2027-06-18",
    audience: "students",
  },
  {
    id: "student-life-kids-camp",
    title: "Student Life Kids Camp · SEU, Lakeland, FL",
    start: "2027-06-28",
    audience: "students",
  },
];

export const eventsEs: ChurchEvent[] = [
  {
    id: "snt-lock-in",
    title: "Lock-In de Estudiantes",
    start: "2026-09-06",
    time: "8:00 PM – 8:00 AM",
    audience: "students",
    text: "El Sunday Night Thang dura toda la noche. Solo de 6.º a 12.º grado — juegos, adoración y muy poco sueño.",
  },
  {
    id: "back-to-church",
    title: "Domingo de Regreso a la Iglesia",
    start: "2026-09-20",
    where: "El Gimnasio",
    audience: "everyone",
    text: "Un Domingo nacional de Regreso a la Iglesia, para toda la congregación, con una comida compartida en el gimnasio después del servicio.",
    note: "La iglesia pone el pollo — trae un acompañamiento o un postre para compartir.",
  },
  {
    id: "yac-beach-sunset",
    title: "YAC · Atardecer en Bonita Beach",
    start: "2026-09-26",
    time: "5:00 PM",
    where: "Bonita Beach",
    audience: "youngAdults",
    text: "El atardecer en la playa y después helado en Royal Scoop.",
  },
  {
    id: "snt-messy-games",
    title: "Noche de Juegos Sucios",
    start: "2026-10-04",
    audience: "students",
    text: "Sunday Night Thang. Ponte algo que no te importe manchar.",
  },
  {
    id: "yac-headpinz",
    title: "YAC · Boliche y Laser Tag",
    start: "2026-10-17",
    time: "7:00 PM",
    where: "HeadPinz",
    audience: "youngAdults",
  },
  {
    id: "womens-naples-zoo",
    title: "Grupo de Mujeres · Zoológico de Naples",
    start: "2026-10-24",
    time: "Alrededor de las 9:00 AM",
    where: "Naples Zoo",
    audience: "women",
    text: "Una salida temprano por la mañana al zoológico de Naples con el grupo de mujeres.",
    note: "Escríbenos para más detalles o llama a la oficina de la iglesia al (239) 992-2952.",
  },
  {
    id: "trunk-or-treat",
    title: "Trunk-or-Treat",
    start: "2026-10-28",
    time: "6:30 – 8:00 PM",
    audience: "everyone",
    text: "Cajuelas decoradas, dulces y toda la familia de la iglesia. Animamos a las familias a venir juntas.",
  },
  {
    id: "yac-topgolf",
    title: "YAC · Topgolf",
    start: "2026-11-07",
    time: "6:00 PM",
    where: "Topgolf",
    audience: "youngAdults",
  },
  {
    id: "operation-christmas-child",
    title: "Operation Christmas Child",
    start: "2026-11-16",
    end: "2026-11-23",
    time: "10:00 AM – mediodía, todos los días",
    audience: "everyone",
    text: "Semana nacional de recolección de cajas de regalo. Deja la tuya cualquier día de esa semana.",
  },
  {
    id: "thanksgiving-dinner",
    title: "Cena de Acción de Gracias",
    start: "2026-11-18",
    time: "6:00 PM",
    audience: "everyone",
    text: "Toda la iglesia alrededor de una misma mesa, un miércoles por la noche.",
    note: "Toda la comida está incluida — solo tráete a ti mismo.",
  },
  {
    id: "student-mission-puebla",
    title: "Viaje Misionero · Puebla, México",
    start: "2026-11-20",
    end: "2026-11-27",
    audience: "everyone",
    text: "Un viaje misionero de toda la iglesia — no es solo para estudiantes.",
  },
  {
    id: "yac-lights",
    title: "YAC · Cena y Luces de Navidad",
    start: "2026-12-12",
    audience: "youngAdults",
    text: "Cenamos juntos y después salimos a ver las luces de Navidad.",
  },
  {
    id: "christmas-service",
    title: "Servicio de Navidad de NLC",
    start: "2026-12-13",
    audience: "everyone",
    text: "Nuestro servicio de Navidad — los niños cantan en la adoración.",
  },
  {
    id: "kidz-christmas-party",
    title: "Fiesta de Navidad de Kidz Klub",
    start: "2026-12-16",
    time: "6:00 – 8:00 PM",
    audience: "kids",
  },
  {
    id: "christmas-eve",
    title: "Servicio de Nochebuena a la Luz de las Velas",
    start: "2026-12-24",
    audience: "everyone",
    text: "Velas, villancicos y la razón de todo esto.",
  },
  {
    id: "winter-retreat",
    title: "Retiro de Invierno de Estudiantes · Camp Crosspoint, GA",
    start: "2027-02-12",
    end: "2027-02-15",
    audience: "students",
  },
  {
    id: "student-mission-bayamon",
    title: "Viaje Misionero de Estudiantes · Bayamón, Puerto Rico",
    start: "2027-06-12",
    end: "2027-06-18",
    audience: "students",
  },
  {
    id: "student-life-kids-camp",
    title: "Student Life Kids Camp · SEU, Lakeland, FL",
    start: "2027-06-28",
    audience: "students",
  },
];

/** Parse an ISO day string as a *local* date, avoiding UTC off-by-one. */
export function parseDay(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Does this event cover the given local day? */
export function coversDay(event: ChurchEvent, day: Date): boolean {
  const start = parseDay(event.start);
  const end = event.end ? parseDay(event.end) : start;
  const t = day.getTime();
  return t >= start.getTime() && t <= end.getTime();
}

export function isMultiDay(event: ChurchEvent): boolean {
  return Boolean(event.end && event.end !== event.start);
}

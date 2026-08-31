import StudentsPage, { type StudentsCopy } from "../../components/StudentsPage";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Student Life — Grupo de Jóvenes Bonita Springs",
  description:
    "Student Life es nuestro ministerio estudiantil de 6.º a 12.º grado en New Life Church Bonita Springs. MDWK todos los miércoles de 6 a 8 PM (adoración, mensaje y grupos pequeños), Life Groups los domingos a las 9:45 AM, noches S.N.T., campamentos y viajes misioneros, más un autobús K–12 por todo Bonita — llama al (239) 992-2952.",
  path: "/es/students",
  locale: "es",
});

const studentsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalEvent",
      name: "Student Life — Domingo",
      description:
        "Student Life, el ministerio de New Life Church para estudiantes de 6.º a 12.º grado, se reúne los domingos durante Life Groups.",
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
        byDay: "https://schema.org/Sunday",
        startTime: "09:45",
        endTime: "10:30",
      },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@id": "https://www.nlcbonita.com/#church" },
      organizer: { "@id": "https://www.nlcbonita.com/#church" },
      audience: {
        "@type": "Audience",
        audienceType: "estudiantes de 6.º a 12.º grado",
      },
      inLanguage: "es-US",
    },
    {
      "@type": "EducationalEvent",
      name: "MDWK — Student Life Miércoles",
      description:
        "MDWK es la noche de miércoles de Student Life — adoración, un mensaje y grupos pequeños — después de una cena familiar en el gimnasio; un autobús K–12 recorre Bonita para los estudiantes que necesitan transporte.",
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
        byDay: "https://schema.org/Wednesday",
        startTime: "18:00",
        endTime: "20:00",
      },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@id": "https://www.nlcbonita.com/#church" },
      organizer: { "@id": "https://www.nlcbonita.com/#church" },
      audience: {
        "@type": "Audience",
        audienceType: "estudiantes de 6.º a 12.º grado",
      },
      inLanguage: "es-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://www.nlcbonita.com/es",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vida Estudiantil",
          item: "https://www.nlcbonita.com/es/students",
        },
      ],
    },
  ],
};

const copy: StudentsCopy = {
  locale: "es",
  links: { imNew: "/es/im-new" },

  hero: {
    kicker: "6.º a 12.º Grado · Bonita Springs",
    line1: "STUDENT",
    line2: "LIFE.",
    lead: "MDWK todos los miércoles, de 6 a 8 PM. Life Groups todos los domingos, 9:45 AM. Adoración, un mensaje que no te trata como niño, grupos pequeños y más comida de la estrictamente necesaria.",
    ctaVisit: "Ven Este Miércoles",
    ctaInstagram: "Salúdanos en Instagram",
    ctaFacebook: "Síguenos en Facebook",
    heroAlt:
      "Estudiantes de New Life Church reunidos afuera de la iglesia en Bonita Springs",
  },

  ticker: [
    "MDWK Miércoles 6–8 PM",
    "Adoración",
    "Mensaje",
    "Grupos Pequeños",
    "S.N.T.",
    "Campamentos",
    "Viajes Misioneros",
    "6.º a 12.º Grado",
    "Cena Gratis",
    "Transporte en Autobús",
  ],

  revolution: {
    kicker: "Nuestra visión",
    equation: "Masa × velocidad = impulso.",
    title: "Revolution",
    body: "Un avivamiento espiritual entre los estudiantes del suroeste de Florida y más allá. No es un lema que imprimimos en una camiseta: es lo que de verdad le pedimos a Dios, y la razón por la que nos tomamos la molestia de las camionetas, el gimnasio y muchísima pizza.",
    verse:
      "Que nadie te menosprecie por ser joven. Al contrario, que los creyentes vean en ti un ejemplo a seguir en la manera de hablar, en la conducta, y en amor, fe y pureza.",
    verseRef: "1 Timoteo 4:12, NVI — nuestro versículo tema",
  },

  rhythm: {
    heading: "Dónde encontrarnos",
    intro:
      "Dos reuniones fijas por semana, y ninguna de las dos exige que conozcas a alguien primero.",
    mdwk: {
      badge: "Miércoles por la Noche · 6.º a 12.º Grado",
      title: "MDWK",
      when: "Miércoles · 6:00 – 8:00 PM",
      body: "Nuestra noche principal para estudiantes. Adoración a todo volumen, un mensaje bíblico que te trata como persona, y luego grupos pequeños donde de verdad puedes hablar. Trae a un amigo — de eso se trata.",
      pills: ["Adoración", "Mensaje", "Grupos Pequeños"],
      alt: "Estudiantes de NLC reunidos un miércoles por la noche",
    },
    sunday: {
      badge: "Domingos por la Mañana",
      title: "Life Groups",
      when: "Domingos · 9:45 – 10:30 AM",
      body: "Los estudiantes tienen su propia hora de Life Groups antes del servicio de adoración de las 11:00 AM — mismo edificio, misma familia, otro salón.",
    },
    dinner: {
      badge: "Miércoles · 6:00 – 6:30 PM · El Gimnasio",
      title: "La cena corre por nuestra cuenta.",
      body: "Una cena para toda la familia en el gimnasio cada miércoles antes de que salgan los grupos. La iglesia primitiva comía junta a diario con alegría (Hechos 2:46) — solo estamos siendo bíblicos al respecto.",
    },
    bus: {
      badge: "Miércoles · K a 12.º Grado",
      title: "¿Necesitas transporte? Tenemos autobús.",
      body: "New Life transporta estudiantes de todo Bonita los miércoles por la noche. Si llegar hasta aquí es lo único que te lo impide, no tiene por qué serlo.",
      call: "Llama al (239) 992-2952 para coordinar la recogida →",
      alt: "El Pastor Rick Futch junto a la camioneta del ministerio estudiantil de New Life Church",
    },
  },

  snt: {
    kicker: "Sunday Night Thang",
    title: "La noche en que nada es normal.",
    body: "Una vez al mes, el domingo por la noche es de los estudiantes. No hay dos iguales y ninguna es discreta. Esto es lo que suele aparecer en el calendario:",
    nights: [
      "Noche de Juegos Fiesta",
      "Fogata y Parrillada",
      "Fiesta del Super Bowl",
      "Iglesia Clandestina",
      "Noche de Kickball",
      "Noche de Adoración",
      "Noche de Dodgeball",
      "Fiesta en la Piscina",
      "Día de Pontón",
      "Lock-In (noche completa)",
    ],
    note: "Las fechas se anuncian en Instagram y en el calendario impreso del ministerio estudiantil.",
  },

  vibesHeading: "Cómo es en realidad",
  vibes: [
    {
      icon: "students",
      title: "Preguntas Reales, Respuestas Reales",
      text: "Job hizo preguntas difíciles. Tomás dudó en la cara de Jesús. David escribió salmos enteros quejándose. Tus preguntas son bienvenidas aquí — abrimos la Biblia y las tratamos de verdad.",
    },
    {
      icon: "kids",
      title: "Comida y Diversión",
      text: "La iglesia primitiva se reunía a diario y comía junta con alegría (Hechos 2:46). Solo estamos siendo bíblicos con los snacks. Juegos y torneos incluidos.",
    },
    {
      icon: "worship",
      title: "Adoración a Todo Volumen",
      text: "«Alábenlo con platillos resonantes» — lo dijo el Salmo 150, no nosotros. Adoración dirigida por gente que ama la misma música que tú. Canta fuerte o solo asiente; las dos cuentan.",
    },
    {
      icon: "groups",
      title: "Tu Gente",
      text: "El hierro afila el hierro (Proverbios 27:17). David tuvo a Jonatán, Pablo tuvo a Timoteo — nadie vive la fe solo. Amigos de verdad, líderes que saben tu nombre, sin camarillas.",
    },
  ],

  trips: {
    kicker: "Más allá del miércoles",
    title: "Campamentos, retiros y uno que otro pasaporte.",
    intro:
      "Los mismos viajes vuelven cada año, y son de los que los estudiantes hablan el resto del año.",
    items: [
      {
        when: "Otoño",
        name: "Fall Escape",
        where: "Camp Gilead, Florida — un retiro de fin de semana para 6.º a 12.º",
      },
      {
        when: "Febrero",
        name: "Retiro de Invierno",
        where: "Camp Crosspoint, Pelham, Georgia — tres noches, 5.º a 12.º",
      },
      {
        when: "Junio",
        name: "Viaje Misionero",
        where: "Bayamón, Puerto Rico — sirviendo junto a una iglesia aliada",
      },
      {
        when: "Julio",
        name: "Student Life Kids Camp",
        where: "Southeastern University, Lakeland, Florida",
      },
      {
        when: "Julio",
        name: "Word of Life Youth Camp",
        where: "Música en vivo, juegos y adoración toda la semana",
      },
    ],
    tbaHeading: "También en camino",
    tba: [
      "Recaudaciones para los viajes misioneros",
      "El lock-in anual",
      "Campamento de chicos / pijamada de chicas",
    ],
    datesNote: "Las fechas y los costos exactos de este año se anuncian en",
    photoAlt: "Estudiantes de NLC en un retiro y en el campamento",
  },

  gallery: {
    kicker: "Directo del feed",
    title: "Así es un miércoles de verdad.",
    body: "No son fotos de banco de imágenes. Son nuestros estudiantes — bautismos en el jardín, camionetas cargadas al amanecer, un campamento lleno de manos levantadas.",
    cta: "Ver más en Instagram",
    shots: [
      {
        src: "/students/group.jpg",
        alt: "Estudiantes de NLC reunidos afuera de la iglesia para una foto de grupo",
      },
      {
        src: "/students/baptism.jpg",
        alt: "Una estudiante siendo bautizada en New Life Church mientras sus amigas celebran",
      },
      {
        src: "/students/wednesday.jpg",
        alt: "Estudiantes juntos un miércoles por la noche en New Life Church",
      },
      {
        src: "/students/camp.jpg",
        alt: "Estudiantes con las manos levantadas en el campamento",
      },
      {
        src: "/students/retreat.jpg",
        alt: "Estudiantes cargando el remolque antes de un retiro",
      },
      {
        src: "/students/mission.jpg",
        alt: "El equipo misionero de New Life con la iglesia anfitriona en Puerto Rico",
      },
    ],
  },

  music: {
    kicker: "Dale Play",
    title: "Hagan un ruido alegre.",
    body: "El Salmo 100 dice que hagamos un ruido alegre — nunca dijo nada de bajarle el volumen. Hillsong Young & Free y Elevation Rhythm, siempre sus lanzamientos más nuevos.",
    hy: "Hillsong Young & Free",
    er: "Elevation Rhythm",
  },

  parents: {
    kicker: "Para los Padres",
    title: "Seguro, con líderes verificados y la Biblia primero.",
    body: "Student Life está dirigido por el Pastor Rick Futch y un equipo de líderes con verificación de antecedentes que aman a sus hijos y toman la Biblia en serio. Los estudiantes se reúnen los domingos de 9:45 a 10:30 AM durante Life Groups, y los miércoles de 6:00 a 8:00 PM para MDWK — la cena en el gimnasio empieza a las 6:00. ¿Preguntas? Llámanos al",
    phoneLabel: "(239) 992-2952",
    contactKicker: "Comunícate con el Pastor Rick",
    contactRole:
      "Pastor Asociado de Adoración y Ministerios de la Nueva Generación",
  },

  cta: {
    title: "¿Primera vez? Solo ven.",
    body: "Los pescadores dejaron sus redes con menos aviso (Mateo 4:20). Miércoles de 6:00 a 8:00 PM · Domingos de 9:45 a 10:30 AM · 3971 Via Del Rey, Bonita Springs.",
    button: "Qué Esperar",
  },
};

export default function Students() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <StudentsPage copy={copy} />
    </>
  );
}

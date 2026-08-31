import type { KidsCopy } from "../components/KidsPage";

/**
 * Words for the Kidz Life page, one object per language.
 *
 * Everything here is drawn from what the church has already confirmed — the
 * Kidz Life entry in `groups.ts`, the Wednesday rhythm in AGENTS.md, and the
 * Kidz Klub / Trunk-or-Treat / Thanksgiving / Christmas nights the church runs.
 * Nothing is invented; if a detail is not in one of those places, it is not
 * asserted here.
 */

export const kidsCopyEn: KidsCopy = {
  backHref: "/life-groups",
  imNewHref: "/im-new",
  back: "All Life Groups",

  hero: {
    kicker: "Kindergarten – 5th Grade",
    line1: "KIDZ",
    line2: "LIFE.",
    lead: "Bible stories at their level, songs with motions, and leaders who learn their names in week one. Sunday mornings at 9:45, plus Kidz Klub every Wednesday night.",
    ctaVisit: "Plan Your Visit",
    ctaFacebook: "New Life Kids on Facebook",
  },

  ticker: [
    "Kidz Klub Wednesdays 6–8 PM",
    "Bible Stories",
    "Songs With Motions",
    "Games",
    "Screened Volunteers",
    "K – 5th Grade",
    "Free Dinner",
    "Bus Pickup",
  ],

  verse: {
    text: "Let the little children come to me.",
    ref: "Matthew 19:14",
    tagline: "We just add goldfish crackers and craft glitter.",
    body: "Kidz Life is where kindergarten through 5th graders meet the God of the Bible in words they can actually hold onto. Jesus made room for children on purpose, in the middle of a crowd that was trying to shoo them away — so we do too.",
  },

  rhythm: {
    heading: "Where to find us",
    intro:
      "Two gatherings a week, both at the same hours as everyone else in the family, so nobody makes a second trip.",
    klub: {
      badge: "Wednesday Nights · K – 5th Grade",
      title: "KIDZ KLUB",
      when: "Wednesdays · 6:00 – 8:00 PM",
      body: "Two hours of games, worship and teaching that they will talk about the whole way home. Dinner in the gym comes first, so nobody is starting the night hungry.",
      pills: ["Games", "Worship", "Bible Teaching"],
    },
    sunday: {
      badge: "Sunday Mornings",
      title: "Life Groups",
      when: "Sundays · 9:45 – 10:30 AM",
      body: "Kids have their own room during the Life Groups hour, running alongside the adult groups. Worship follows at 11:00 AM, so the whole family is in the building at the same time.",
    },
    dinner: {
      badge: "Wednesdays · 6:00 – 6:30 PM · The Gym",
      title: "Dinner first — you are not cooking.",
      body: "A family-friendly dinner in the gym every Wednesday before everyone scatters to their rooms. Come straight from work and bring the whole family.",
    },
    bus: {
      badge: "Wednesdays · K – 12th Grade",
      title: "Need a ride? We run a bus.",
      body: "New Life buses children and students from across Bonita on Wednesday nights. If getting here is the only thing standing in the way, it doesn't have to be — we would rather send the bus than have you miss it.",
      call: "Call (239) 992-2952 for pickup details →",
    },
  },

  night: {
    kicker: "Kidz Klub",
    title: "What a Wednesday night holds.",
    body: "Doors open after dinner and the room fills up fast. The shape of the night is the same every week, which is exactly what kids this age want.",
    beats: [
      "Dinner in the gym at 6:00",
      "Games to burn off the school day",
      "Songs with motions",
      "A Bible story at their level",
      "Time in a smaller group",
      "Picked up by 8:00",
    ],
  },

  vibesHeading: "What it's actually like",
  vibes: [
    {
      icon: "kids",
      title: "The Bible, In Their Words",
      text: "Not a watered-down version — the same God, told in language a second grader can carry home and repeat at the dinner table. They are learning Scripture, not just hearing a moral.",
    },
    {
      icon: "worship",
      title: "Songs With Motions",
      text: "Loud, and with all the hand motions. Psalm 150 never mentioned an age limit on the cymbals, and a kid who sings a truth on Wednesday still knows it on Saturday.",
    },
    {
      icon: "groups",
      title: "Known By Name",
      text: "Leaders learn their names in week one. A child who is known is a child who comes back — no kid gets to be the one nobody noticed.",
    },
    {
      icon: "calendar",
      title: "The Same Every Week",
      text: "Same rooms, same faces, same rhythm. The predictability is the point — it is what makes a nervous first-timer into a regular by the third week.",
    },
  ],

  gallery: {
    kicker: "Straight off a Wednesday",
    title: "Loud, messy, and worth the drive.",
    body: "Real nights at New Life — a summer Family Fun Night on the lawn, the bus ride home, and a camp full of raised hands. Not a stock photo among them.",
    shots: [
      {
        src: "/kids/fun-night.mp4",
        poster: "/kids/fun-night.jpg",
        video: true,
        alt: "Kids and families playing lawn games at a Family Fun Night at New Life Church",
      },
      {
        src: "/kids/camp.jpg",
        alt: "Kids in matching camp shirts with their hands in the air under a Welcome Camp Family banner",
      },
      {
        src: "/kids/games.jpg",
        alt: "Kids playing a pool-noodle game on the pavement at a Family Fun Night",
      },
      {
        src: "/kids/slide.jpg",
        alt: "A child running off the end of a slip-and-slide on the church lawn",
      },
      {
        src: "/kids/bus.jpg",
        alt: "Kids riding together on the New Life Church bus",
      },
    ],
  },

  bigNights: {
    kicker: "Beyond a normal Wednesday",
    title: "The nights the whole family comes.",
    body: "A few Wednesdays a year are bigger than the rest, and families are encouraged to come together for those. Dates go up on the church calendar and on Facebook.",
    items: ["Trunk-or-Treat", "Thanksgiving dinner", "The Christmas party"],
  },

  parents: {
    kicker: "For Parents",
    title: "Screened, checked, and easy to find.",
    intro:
      "You are handing us your kids. We take that as seriously as you do — here is exactly what happens when you walk in.",
    points: [
      "Check in at the kids desk and a leader will walk you to the right room.",
      "Every volunteer is background-checked, every time.",
      "You will be able to find us fast — we would rather over-explain than have you wander.",
      "Wednesday nights start with dinner in the gym at 6:00, so you are not cooking after work.",
      "Our bus picks up K–12 across Bonita on Wednesdays.",
      "Kids are done at 8:00 PM on Wednesdays and 10:30 AM on Sundays.",
    ],
    phoneLabel: "Questions? Call the church at (239) 992-2952 →",
  },

  cta: {
    title: "First time? Just come.",
    body: "3971 Via Del Rey, Bonita Springs. Sundays 9:45 – 10:30 AM · Wednesdays 6:00 – 8:00 PM. Bring them as they are; we will take it from the door.",
    button: "What to Expect",
    facebook: "Follow New Life Kids",
  },
};

export const kidsCopyEs: KidsCopy = {
  backHref: "/es/life-groups",
  imNewHref: "/es/im-new",
  back: "Todos los Life Groups",

  hero: {
    kicker: "Kínder a 5.º Grado",
    line1: "KIDZ",
    line2: "LIFE.",
    lead: "Historias bíblicas a su nivel, canciones con movimientos y líderes que aprenden sus nombres la primera semana. Domingos a las 9:45, más Kidz Klub todos los miércoles por la noche.",
    ctaVisit: "Planifica tu Visita",
    ctaFacebook: "New Life Kids en Facebook",
  },

  ticker: [
    "Kidz Klub Miércoles 6–8 PM",
    "Historias Bíblicas",
    "Canciones con Movimientos",
    "Juegos",
    "Voluntarios Verificados",
    "K a 5.º Grado",
    "Cena Gratis",
    "Transporte en Autobús",
  ],

  verse: {
    text: "Dejen que los niños vengan a mí.",
    ref: "Mateo 19:14",
    tagline: "Nosotros solo le añadimos galletas y escarcha.",
    body: "Kidz Life es donde los niños de kínder a 5.º grado conocen al Dios de la Biblia en palabras que de verdad pueden retener. Jesús les hizo lugar a los niños a propósito, en medio de una multitud que quería apartarlos — así que nosotros también.",
  },

  rhythm: {
    heading: "Dónde encontrarnos",
    intro:
      "Dos reuniones por semana, a las mismas horas que el resto de la familia, para que nadie tenga que hacer un segundo viaje.",
    klub: {
      badge: "Miércoles por la Noche · K a 5.º Grado",
      title: "KIDZ KLUB",
      when: "Miércoles · 6:00 – 8:00 PM",
      body: "Dos horas de juegos, adoración y enseñanza de las que hablarán todo el camino a casa. La cena en el gimnasio va primero, así nadie empieza la noche con hambre.",
      pills: ["Juegos", "Adoración", "Enseñanza Bíblica"],
    },
    sunday: {
      badge: "Domingos por la Mañana",
      title: "Life Groups",
      when: "Domingos · 9:45 – 10:30 AM",
      body: "Los niños tienen su propio salón durante la hora de Life Groups, junto a los grupos de adultos. La adoración sigue a las 11:00 AM, así que toda la familia está en el edificio a la misma hora.",
    },
    dinner: {
      badge: "Miércoles · 6:00 – 6:30 PM · El Gimnasio",
      title: "La cena primero — tú no cocinas.",
      body: "Una cena para toda la familia en el gimnasio cada miércoles antes de que cada quien vaya a su salón. Ven directo del trabajo y trae a toda la familia.",
    },
    bus: {
      badge: "Miércoles · K a 12.º Grado",
      title: "¿Necesitas transporte? Tenemos autobús.",
      body: "New Life transporta niños y estudiantes de todo Bonita los miércoles por la noche. Si llegar hasta aquí es lo único que te lo impide, no tiene por qué serlo — preferimos mandar el autobús que perderlos.",
      call: "Llama al (239) 992-2952 para coordinar la recogida →",
    },
  },

  night: {
    kicker: "Kidz Klub",
    title: "Cómo es una noche de miércoles.",
    body: "Las puertas abren después de la cena y el salón se llena rápido. La noche tiene la misma forma cada semana, que es justo lo que los niños de esta edad necesitan.",
    beats: [
      "Cena en el gimnasio a las 6:00",
      "Juegos para soltar el día de escuela",
      "Canciones con movimientos",
      "Una historia bíblica a su nivel",
      "Tiempo en un grupo más pequeño",
      "Salida a las 8:00",
    ],
  },

  vibesHeading: "Cómo es en realidad",
  vibes: [
    {
      icon: "kids",
      title: "La Biblia, en Sus Palabras",
      text: "No una versión diluida — el mismo Dios, contado en un lenguaje que un niño de segundo grado puede llevarse a casa y repetir en la mesa. Están aprendiendo las Escrituras, no solo escuchando una moraleja.",
    },
    {
      icon: "worship",
      title: "Canciones con Movimientos",
      text: "Fuerte, y con todos los movimientos de manos. El Salmo 150 nunca puso un límite de edad para los platillos, y un niño que canta una verdad el miércoles todavía la sabe el sábado.",
    },
    {
      icon: "groups",
      title: "Conocidos por su Nombre",
      text: "Los líderes aprenden sus nombres la primera semana. Un niño que es conocido es un niño que regresa — aquí ninguno queda siendo el que nadie notó.",
    },
    {
      icon: "calendar",
      title: "Igual Cada Semana",
      text: "Mismos salones, mismas caras, mismo ritmo. Esa constancia es el punto — es lo que convierte a un niño nervioso en su primera visita en un habitual para la tercera semana.",
    },
  ],

  gallery: {
    kicker: "Directo de un miércoles",
    title: "Ruidoso, desordenado y vale el viaje.",
    body: "Noches reales en New Life — una Family Fun Night de verano en el césped, el viaje de regreso en el autobús y un campamento lleno de manos levantadas. Ni una sola foto de banco de imágenes.",
    shots: [
      {
        src: "/kids/fun-night.mp4",
        poster: "/kids/fun-night.jpg",
        video: true,
        alt: "Niños y familias jugando en el césped durante una Family Fun Night en New Life Church",
      },
      {
        src: "/kids/camp.jpg",
        alt: "Niños con camisetas del campamento levantando las manos bajo un letrero de bienvenida",
      },
      {
        src: "/kids/games.jpg",
        alt: "Niños jugando con fideos de piscina en el pavimento durante una Family Fun Night",
      },
      {
        src: "/kids/slide.jpg",
        alt: "Una niña saliendo corriendo del tobogán de agua en el césped de la iglesia",
      },
      {
        src: "/kids/bus.jpg",
        alt: "Niños viajando juntos en el autobús de New Life Church",
      },
    ],
  },

  bigNights: {
    kicker: "Más allá de un miércoles normal",
    title: "Las noches en que viene toda la familia.",
    body: "Algunos miércoles del año son más grandes que el resto, y animamos a las familias a venir juntas a esos. Las fechas se publican en el calendario de la iglesia y en Facebook.",
    items: [
      "Trunk-or-Treat",
      "Cena de Acción de Gracias",
      "La fiesta de Navidad",
    ],
  },

  parents: {
    kicker: "Para los Padres",
    title: "Verificados, revisados y fáciles de encontrar.",
    intro:
      "Nos están confiando a sus hijos. Lo tomamos tan en serio como ustedes — esto es exactamente lo que pasa cuando entran.",
    points: [
      "Regístrense en el escritorio de niños y un líder los acompañará al salón correcto.",
      "Cada voluntario tiene verificación de antecedentes, siempre.",
      "Nos van a encontrar rápido — preferimos explicar de más que dejarlos dando vueltas.",
      "Los miércoles empiezan con la cena en el gimnasio a las 6:00, así no cocinan después del trabajo.",
      "Nuestro autobús recoge a niños de K a 12.º por todo Bonita los miércoles.",
      "Los niños terminan a las 8:00 PM los miércoles y a las 10:30 AM los domingos.",
    ],
    phoneLabel: "¿Preguntas? Llama a la iglesia al (239) 992-2952 →",
  },

  cta: {
    title: "¿Primera vez? Solo vengan.",
    body: "3971 Via Del Rey, Bonita Springs. Domingos de 9:45 a 10:30 AM · Miércoles de 6:00 a 8:00 PM. Tráiganlos tal como son; nosotros nos encargamos desde la puerta.",
    button: "Qué Esperar",
    facebook: "Sigue a New Life Kids",
  },
};

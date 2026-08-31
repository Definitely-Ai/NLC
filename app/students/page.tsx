import StudentsPage, { type StudentsCopy } from "../components/StudentsPage";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
  title: "Student Life — Youth Group Bonita Springs",
  description:
    "Student Life is our student ministry for 6th–12th grade at New Life Church Bonita Springs. MDWK every Wednesday 6–8 PM (worship, message, small groups), Life Groups Sundays 9:45 AM, S.N.T. nights, camps and mission trips, plus a K–12 bus across Bonita — call (239) 992-2952.",
  path: "/students",
  locale: "en",
});

const studentsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalEvent",
      name: "Student Life — Sunday",
      description:
        "Student Life, New Life Church's ministry for 6th–12th grade students, meets Sundays during Life Groups.",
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
        audienceType: "6th–12th grade students",
      },
    },
    {
      "@type": "EducationalEvent",
      name: "MDWK — Student Life Wednesday",
      description:
        "MDWK is Student Life's Wednesday night — worship, a message and small groups — following a family-friendly dinner in the gym; a K–12 bus runs across Bonita for students who need a ride.",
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
        audienceType: "6th–12th grade students",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.nlcbonita.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Student Life",
          item: "https://www.nlcbonita.com/students",
        },
      ],
    },
  ],
};

const copy: StudentsCopy = {
  locale: "en",
  links: { imNew: "/im-new" },

  hero: {
    kicker: "6th – 12th Grade · Bonita Springs",
    line1: "STUDENT",
    line2: "LIFE.",
    lead: "MDWK every Wednesday, 6–8 PM. Life Groups every Sunday, 9:45 AM. Worship, a message that doesn't talk down to you, small groups, and more food than is strictly necessary.",
    ctaVisit: "Come This Wednesday",
    ctaInstagram: "Say Hi on Instagram",
    ctaFacebook: "Follow on Facebook",
    heroAlt:
      "New Life Church students gathered outside the church in Bonita Springs",
  },

  ticker: [
    "MDWK Wednesdays 6–8 PM",
    "Worship",
    "Message",
    "Small Groups",
    "S.N.T.",
    "Camps",
    "Mission Trips",
    "6th–12th Grade",
    "Free Dinner",
    "Bus Pickup",
  ],

  revolution: {
    kicker: "Our vision",
    equation: "Mass × velocity = momentum.",
    title: "Revolution",
    body: "A spiritual revival among the students of Southwest Florida and beyond. That's not a slogan we printed on a shirt — it's what we're actually asking God for, and the reason we bother with vans, gym floors and a whole lot of pizza.",
    verse:
      "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith, and in purity.",
    verseRef: "1 Timothy 4:12, NIV — our theme verse",
  },

  rhythm: {
    heading: "Where to find us",
    intro:
      "Two standing gatherings a week, and neither of them requires you to know anybody first.",
    mdwk: {
      badge: "Wednesday Nights · 6th – 12th Grade",
      title: "MDWK",
      when: "Wednesdays · 6:00 – 8:00 PM",
      body: "Our main student night. Loud worship, a message out of the Bible that treats you like a person, then small groups where you actually get to talk. Bring a friend — that's the whole point.",
      pills: ["Worship", "Message", "Small Groups"],
      alt: "NLC students gathered together on a Wednesday night",
    },
    sunday: {
      badge: "Sunday Mornings",
      title: "Life Groups",
      when: "Sundays · 9:45 – 10:30 AM",
      body: "Students have their own Life Groups hour before the 11:00 AM worship service — same building, same family, different room.",
    },
    dinner: {
      badge: "Wednesdays · 6:00 – 6:30 PM · The Gym",
      title: "Dinner is on us.",
      body: "A family-friendly dinner in the gym every Wednesday before groups break out. The early church ate together daily with glad hearts (Acts 2:46) — we're just being biblical about it.",
    },
    bus: {
      badge: "Wednesdays · K – 12th Grade",
      title: "Need a ride? We run a bus.",
      body: "New Life buses students from across Bonita on Wednesday nights. If getting here is the only thing standing in the way, it doesn't have to be.",
      call: "Call (239) 992-2952 for pickup details →",
      alt: "Pastor Rick Futch beside the New Life Church student ministry van",
    },
  },

  snt: {
    kicker: "Sunday Night Thang",
    title: "The night where nothing is normal.",
    body: "Once a month, Sunday night belongs to students. No two are the same and none of them are subtle. Here's the sort of thing that lands on the schedule:",
    nights: [
      "Fiesta Game Night",
      "Bonfire & Cookout",
      "Super Bowl Party",
      "Underground Church",
      "Kickball Night",
      "Worship Night",
      "Dodgeball Night",
      "Pool Party",
      "Pontoon Day",
      "Lock-In",
    ],
    note: "Dates go out on Instagram and in the printed Student Ministry Calendar.",
  },

  vibesHeading: "What it's actually like",
  vibes: [
    {
      icon: "students",
      title: "Real Questions, Real Answers",
      text: "Job asked hard questions. Thomas doubted to Jesus' face. David wrote entire psalms complaining. Your questions are welcome here — we open the Bible and actually deal with them.",
    },
    {
      icon: "kids",
      title: "Food & Fun",
      text: "The early church met daily and ate together with glad hearts (Acts 2:46). We're just being biblical about the snacks. Games and tournaments included.",
    },
    {
      icon: "worship",
      title: "Loud Worship",
      text: "\"Praise Him with loud clashing cymbals\" — Psalm 150 said it, not us. Worship led by people who love the same music you do. Sing loud or nod along; both count.",
    },
    {
      icon: "groups",
      title: "Your People",
      text: "Iron sharpens iron (Proverbs 27:17). David had Jonathan, Paul had Timothy — nobody does faith alone. Real friends, leaders who know your name, no cliques.",
    },
  ],

  trips: {
    kicker: "Beyond Wednesday",
    title: "Camps, retreats and a passport or two.",
    intro:
      "The same handful of trips comes around every year, and they're the ones students talk about for the rest of it.",
    items: [
      {
        when: "Fall",
        name: "Fall Escape",
        where: "Camp Gilead, Florida — a weekend retreat for grades 6–12",
      },
      {
        when: "February",
        name: "Winter Retreat",
        where: "Camp Crosspoint, Pelham, Georgia — three nights, grades 5–12",
      },
      {
        when: "June",
        name: "Mission Trip",
        where: "Bayamón, Puerto Rico — serving alongside a partner church",
      },
      {
        when: "July",
        name: "Student Life Kids Camp",
        where: "Southeastern University, Lakeland, Florida",
      },
      {
        when: "July",
        name: "Word of Life Youth Camp",
        where: "Live music, games and worship all week",
      },
    ],
    tbaHeading: "Also on the horizon",
    tba: [
      "Mission trip fundraisers",
      "The annual lock-in",
      "Guys' campout / girls' sleepover",
    ],
    datesNote: "This year's exact dates and costs are announced on",
    photoAlt: "NLC students on a retreat and at camp",
  },

  gallery: {
    kicker: "Straight off the feed",
    title: "This is a real Wednesday.",
    body: "Not stock photos. These are our students — baptisms in the front yard, vans loaded at dawn, a camp full of raised hands.",
    cta: "See more on Instagram",
    shots: [
      {
        src: "/students/group.jpg",
        alt: "NLC students gathered outside the church for a group photo",
      },
      {
        src: "/students/baptism.jpg",
        alt: "A student being baptized at New Life Church while friends cheer",
      },
      {
        src: "/students/wednesday.jpg",
        alt: "Students together on a Wednesday night at New Life Church",
      },
      {
        src: "/students/camp.jpg",
        alt: "Students with hands raised at camp",
      },
      {
        src: "/students/retreat.jpg",
        alt: "Students loading the trailer before a retreat",
      },
      {
        src: "/students/mission.jpg",
        alt: "The New Life mission team with their host church in Puerto Rico",
      },
    ],
  },

  music: {
    kicker: "Press Play",
    title: "Make a joyful noise.",
    body: "Psalm 100 says to make a joyful noise — it never said anything about keeping the volume down. Hillsong Young & Free and Elevation Rhythm, always their newest releases.",
    hy: "Hillsong Young & Free",
    er: "Elevation Rhythm",
  },

  parents: {
    kicker: "For Parents",
    title: "Safe, screened, and Scripture-first.",
    body: "Student Life is led by Pastor Rick Futch and a team of background-checked leaders who love your kids and take the Bible seriously. Students meet Sundays 9:45–10:30 AM during Life Groups, and Wednesdays 6:00–8:00 PM for MDWK — dinner in the gym starts at 6:00. Questions? Call us at",
    phoneLabel: "(239) 992-2952",
    contactKicker: "Get in touch with Pastor Rick",
    contactRole: "Associate Pastor of Worship & Next Generation Ministries",
  },

  cta: {
    title: "First time? Just show up.",
    body: "The fishermen dropped their nets with less notice (Matthew 4:20). Wednesdays 6:00–8:00 PM · Sundays 9:45–10:30 AM · 3971 Via Del Rey, Bonita Springs.",
    button: "What to Expect",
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

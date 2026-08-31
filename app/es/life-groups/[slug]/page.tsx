import { notFound } from "next/navigation";
import GroupDetail, {
  type GroupDetailLabels,
} from "../../../components/GroupDetail";
import KidsPage from "../../../components/KidsPage";
import { kidsCopyEs } from "../../../lib/kidsCopy";
import { createPageMetadata } from "../../../lib/metadata";
import {
  findGroup,
  groupHref,
  groupPageSlugs,
  groupsEs,
  type Group,
  type Meeting,
} from "../../../lib/groups";

const siteUrl = "https://www.nlcbonita.com";
const churchId = `${siteUrl}/#church`;

export function generateStaticParams() {
  return groupPageSlugs.map((slug) => ({ slug }));
}

const labels: GroupDetailLabels = {
  kicker: "Life Groups",
  back: "← Todos los grupos",
  when: "Cuándo se reúne",
  whoFor: "Para quién es",
  where: "Se reúne en",
  address: "Dirección",
  about: "Sobre este grupo",
  expect: "Cómo es tu primera visita",
  connect: "Conectemos",
  text: "Escribe a",
  ctaTitle: "Ven una vez. Eso es todo lo que pedimos.",
  ctaText:
    "Ven y pregúntale a cualquiera con gafete — nosotros mismos te llevamos al salón correcto. O escríbenos antes y alguien estará esperándote.",
  ask: "Haz una Pregunta",
  plan: "Planifica tu Visita",
  signUp: "Inscríbete en un Grupo",
  other: "Otros grupos",
};

/** Trim to a hard character budget on a word boundary, for meta descriptions. */
function truncate(str: string, max: number) {
  if (str.length <= max) return str;
  const cut = str.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length)}…`;
}

function buildDescription(group: Group) {
  const timesText = group.times.map((t) => t.label).join(" · ");
  const prefix = `${group.name} en New Life Church Bonita Springs — ${group.who}. ${timesText}. `;
  return truncate(`${prefix}${group.text}`, 155);
}

/** schema.org day-of-week URL, or undefined for a group with no fixed slot. */
const schemaDay: Partial<Record<Meeting, string>> = {
  sunday: "https://schema.org/Sunday",
  wednesday: "https://schema.org/Wednesday",
};

/** Pull "9:45 AM" / "6:00 PM" style times out of a label, in order. */
function parseClockTimes(label: string): string[] {
  const matches = [...label.matchAll(/(\d{1,2}):(\d{2})\s*(AM|PM)/gi)];
  return matches.map((m) => {
    let hour = Number(m[1]) % 12;
    if (m[3].toUpperCase() === "PM") hour += 12;
    return `${String(hour).padStart(2, "0")}:${m[2]}`;
  });
}

function buildEventSchedules(group: Group) {
  return group.times
    .filter((t) => schemaDay[t.day])
    .map((t) => {
      const [start, end] = parseClockTimes(t.label);
      return {
        "@type": "Schedule",
        byDay: schemaDay[t.day],
        ...(start ? { startTime: start } : {}),
        ...(end ? { endTime: end } : {}),
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
      };
    });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = findGroup(slug, "es");
  if (!group) return {};
  return createPageMetadata({
    title: group.name,
    description: buildDescription(group),
    path: `/es/life-groups/${group.slug}`,
    locale: "es",
  });
}

export default async function GroupPageEs({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = findGroup(slug, "es");
  if (!group || group.href) notFound();

  const others = groupsEs
    .filter((g) => g.slug !== group.slug)
    .slice(0, 4)
    .map((g) => ({ name: g.name, href: groupHref(g, "es"), who: g.who }));

  const eventSchedules = buildEventSchedules(group);
  const pageUrl = `${siteUrl}/es/life-groups/${group.slug}`;

  const groupJsonLd = {
    "@context": "https://schema.org",
    "@type":
      group.audience === "kids" || group.audience === "students"
        ? "EducationalEvent"
        : "Event",
    name: group.name,
    description: group.text,
    url: pageUrl,
    inLanguage: "es-US",
    ...(eventSchedules.length > 0 ? { eventSchedule: eventSchedules } : {}),
    location: { "@id": churchId },
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: true,
    audience: { "@type": "Audience", audienceType: group.who },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: `${siteUrl}/es`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Life Groups",
        item: `${siteUrl}/es/life-groups`,
      },
      { "@type": "ListItem", position: 3, name: group.name, item: pageUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(groupJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Kidz Life keeps this URL and its structured data, but gets its own
          layout; every other group still renders GroupDetail. */}
      {group.slug === "kids-life" ? (
        <KidsPage copy={kidsCopyEs} />
      ) : (
        <GroupDetail
          group={group}
          labels={labels}
          locale="es"
          otherGroups={others}
        />
      )}
    </>
  );
}

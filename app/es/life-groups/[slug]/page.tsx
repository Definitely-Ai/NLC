import { notFound } from "next/navigation";
import GroupDetail, {
  type GroupDetailLabels,
} from "../../../components/GroupDetail";
import { createPageMetadata } from "../../../lib/metadata";
import {
  findGroup,
  groupHref,
  groupPageSlugs,
  groupsEs,
} from "../../../lib/groups";

export function generateStaticParams() {
  return groupPageSlugs.map((slug) => ({ slug }));
}

const labels: GroupDetailLabels = {
  kicker: "Grupo de Vida",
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
    description:
      `${group.name} en New Life Church Bonita Springs — ${group.who}. ` +
      `${group.times.map((t) => t.label).join(" · ")}. ${group.text}`.slice(0, 260),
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

  return (
    <GroupDetail
      group={group}
      labels={labels}
      locale="es"
      otherGroups={others}
    />
  );
}

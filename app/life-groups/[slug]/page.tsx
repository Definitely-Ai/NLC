import { notFound } from "next/navigation";
import GroupDetail, {
  groupDetailLabelsEn,
} from "../../components/GroupDetail";
import { createPageMetadata } from "../../lib/metadata";
import { findGroup, groupHref, groupPageSlugs, groupsEn } from "../../lib/groups";

export function generateStaticParams() {
  return groupPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = findGroup(slug, "en");
  if (!group) return {};
  return createPageMetadata({
    title: group.name,
    description:
      `${group.name} at New Life Church Bonita Springs — ${group.who}. ` +
      `${group.times.map((t) => t.label).join(" · ")}. ${group.text}`.slice(0, 260),
    path: `/life-groups/${group.slug}`,
    locale: "en",
  });
}

export default async function GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = findGroup(slug, "en");
  if (!group || group.href) notFound();

  const others = groupsEn
    .filter((g) => g.slug !== group.slug)
    .slice(0, 4)
    .map((g) => ({ name: g.name, href: groupHref(g, "en"), who: g.who }));

  return (
    <GroupDetail group={group} labels={groupDetailLabelsEn} otherGroups={others} />
  );
}

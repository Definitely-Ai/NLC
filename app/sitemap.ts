import type { MetadataRoute } from "next";
import { groupPageSlugs } from "./lib/groups";

const siteUrl = "https://nlc-rust.vercel.app";

const routePairs = [
  { en: "", es: "/es", changeFrequency: "weekly", priority: 1 },
  {
    en: "/who-we-are",
    es: "/es/who-we-are",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    en: "/im-new",
    es: "/es/im-new",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    en: "/life-groups",
    es: "/es/life-groups",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    en: "/students",
    es: "/es/students",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    en: "/events",
    es: "/es/events",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    en: "/schools",
    es: "/es/schools",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    en: "/sermons",
    es: "/es/sermons",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    en: "/give",
    es: "/es/give",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    en: "/contact",
    es: "/es/contact",
    changeFrequency: "monthly",
    priority: 0.7,
  },
] as const;

/** Each Life Group's own page, in both languages. */
const groupPairs = groupPageSlugs.map((slug) => ({
  en: `/life-groups/${slug}`,
  es: `/es/life-groups/${slug}`,
  changeFrequency: "monthly" as const,
  priority: 0.6,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routePairs, ...groupPairs].flatMap(({ en, es, changeFrequency, priority }) => {
    const englishUrl = `${siteUrl}${en || "/"}`;
    const spanishUrl = `${siteUrl}${es}`;
    const languages = {
      en: englishUrl,
      es: spanishUrl,
      "x-default": englishUrl,
    };

    return [
      {
        url: englishUrl,
        changeFrequency,
        priority,
        alternates: { languages },
      },
      {
        url: spanishUrl,
        changeFrequency,
        priority,
        alternates: { languages },
      },
    ];
  });
}

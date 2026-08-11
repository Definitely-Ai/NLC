import type { Metadata } from "next";

const siteUrl = "https://nlc-rust.vercel.app";
const siteName = "New Life Church of Bonita Springs";
const socialImageUrl = `${siteUrl}/opengraph-image`;
const socialImageAlt = "New Life Church of Bonita Springs — We Love Bonita";

type PageMetadataInput = {
  title: string;
  description: string;
  path: `/${string}`;
  locale: "en" | "es";
};

function absoluteUrl(path: string) {
  return `${siteUrl}${path === "/" ? "" : path}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  locale,
}: PageMetadataInput): Metadata {
  const englishPath =
    locale === "es" ? path.replace(/^\/es(?=\/|$)/, "") || "/" : path;
  const spanishPath =
    locale === "es" ? path : path === "/" ? "/es" : `/es${path}`;
  const englishUrl = absoluteUrl(englishPath);
  const spanishUrl = absoluteUrl(spanishPath);
  const canonicalUrl = locale === "es" ? spanishUrl : englishUrl;

  return {
    title: englishPath === "/" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: englishUrl,
        es: spanishUrl,
        "x-default": englishUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName,
      type: "website",
      locale: locale === "es" ? "es_US" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_US"],
      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt: socialImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: socialImageUrl, alt: socialImageAlt }],
    },
  };
}

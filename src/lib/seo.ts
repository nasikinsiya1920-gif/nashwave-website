import type { Metadata } from "next";
import { site } from "./content";

/** Builds per-page metadata (title, description, canonical URL and share image) from content.ts values. */
export function pageMetadata({
  title,
  seoTitle,
  description,
  path,
  image = site.shareImage,
}: {
  title: string;
  /** Full search result title, used as is (no " | Nashwave" added). */
  seoTitle?: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const fullTitle = seoTitle ?? `${title} | ${site.name}`;
  return {
    title: seoTitle ? { absolute: seoTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: image, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

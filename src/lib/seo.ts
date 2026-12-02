import type { Metadata } from "next";

export const SITE_URL = "https://visadirectimmigration.com";
export const SITE_NAME = "Visa Direct Immigration";

/**
 * Normalizes a relative route path to the site's canonical trailing-slash format.
 */
export function normalizeCanonicalPath(path: string): string {
  if (!path || path === "/") {
    return "/";
  }
  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

/**
 * Builds consistent Next.js Metadata with self-referencing canonical and OpenGraph URL.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const canonicalPath = normalizeCanonicalPath(path);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_GB",
    },
  };
}

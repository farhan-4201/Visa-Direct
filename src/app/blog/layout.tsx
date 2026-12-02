import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "UK Immigration Blog & Visa Updates | Visa Direct Immigration",
  description:
    "Read the latest UK immigration news, Home Office policy updates, and practical visa application guides from Visa Direct Immigration.",
  path: "/blog/",
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedGuides } from "@/data/guidesData";
import { SITE_CONFIG } from "@/lib/site-config";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "UK Immigration Guides & Updates | Visa Direct Immigration",
  description:
    "Plain-English UK immigration guides from IAA-regulated advisers (Reg No. 202200058). Check adviser regulation, visa rules, and employer compliance.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesHubPage() {
  const guides = getPublishedGuides();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Guides", url: "/guides/" },
  ]);

  return (
    <div className="bg-white text-slate-800 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#072333] mb-3">
            UK Immigration Guides
          </h1>
          <p className="text-slate-600 max-w-2xl">
            Practical, plain-English guides written by {SITE_CONFIG.brand} (IAA Reg No.{" "}
            {SITE_CONFIG.iaaNumber}).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}/`}
              className="block rounded-2xl border border-slate-200 p-6 hover:border-[#0c4c6d] transition-colors"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#c68a4c]">
                {guide.category}
              </span>
              <h2 className="text-xl font-bold text-[#072333] mt-1 mb-2">{guide.title}</h2>
              <p className="text-sm text-slate-600 mb-3">{guide.summary}</p>
              <span className="text-xs text-slate-400">Last reviewed: {guide.lastReviewed}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

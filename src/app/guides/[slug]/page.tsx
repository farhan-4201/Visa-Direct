import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES_DATA, getPublishedGuides } from "@/data/guidesData";
import { SITE_CONFIG } from "@/lib/site-config";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getPublishedGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES_DATA.find((g) => g.slug === slug);
  if (!guide) return { title: "Guide Not Found | Visa Direct Immigration" };

  return {
    title: `${guide.title} | Visa Direct Immigration`,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    robots: guide.published ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES_DATA.find((g) => g.slug === slug && g.published);
  if (!guide) notFound();

  const adviser = SITE_CONFIG.advisers[0];
  const related = getPublishedGuides().filter((g) => g.slug !== guide.slug).slice(0, 3);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Guides", url: "/guides/" },
    { name: guide.title, url: `/guides/${guide.slug}/` },
  ]);

  const articleSchema = getArticleSchema({
    title: guide.title,
    description: guide.description,
    url: `/guides/${guide.slug}/`,
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    authorName: adviser.name,
  });

  return (
    <article className="bg-white text-slate-800 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0c4c6d]">Home</Link> /{" "}
          <Link href="/guides/" className="hover:text-[#0c4c6d]">Guides</Link> /{" "}
          <span>{guide.title}</span>
        </nav>

        <header className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c68a4c]">
            {guide.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#072333]">{guide.title}</h1>
          <p className="text-sm text-slate-500">
            Author: {adviser.name} ({adviser.iaaLevel}) · Last reviewed: {guide.lastReviewed}
          </p>
        </header>

        <p className="text-base text-slate-700 leading-relaxed font-medium">{guide.summary}</p>

        <div className="space-y-6">
          {guide.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="text-xl font-bold text-[#072333]">{sec.heading}</h2>
              <p className="text-slate-600 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <section className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#072333]">
            Official gov.uk References
          </h2>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {guide.govUkLinks.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c4c6d] underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section className="space-y-3 pt-4 border-t border-slate-200">
            <h2 className="text-lg font-bold text-[#072333]">Related Guides</h2>
            <ul className="space-y-2 text-sm">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/guides/${r.slug}/`} className="text-[#0c4c6d] underline">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="bg-[#072333] text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Need Tailored UK Immigration Advice?</h2>
            <p className="text-sm text-slate-300">
              Call{" "}
              <a href={SITE_CONFIG.phoneHref} className="underline text-white font-semibold">
                {SITE_CONFIG.phone}
              </a>{" "}
              or book a consultation online.
            </p>
          </div>
          <Link
            href="/appointment/"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-[#c68a4c] text-white font-bold hover:bg-[#b3773b]"
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </article>
  );
}

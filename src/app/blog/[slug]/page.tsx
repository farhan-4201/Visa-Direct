import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Tag,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedBlogPosts, type BlogContentBlock } from "@/data/blogData";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getPublishedBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedBlogPosts().find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Visa Direct Immigration",
    };
  }

  const metadata = buildPageMetadata({
    title: `${post.seoTitle ?? post.title} | Visa Direct Immigration Blog`,
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${post.slug}/`,
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: [{ url: encodeURI(post.heroImage), alt: post.heroImageAlt }],
    },
  };
}

function renderContentBlock(block: BlogContentBlock, index: number) {
  switch (block.type) {
    case "paragraph":
      return <p key={index}>{block.text}</p>;
    case "heading": {
      const Heading = block.level === 2 ? "h2" : "h3";
      return (
        <Heading
          key={index}
          className={
            block.level === 2
              ? "text-2xl sm:text-3xl font-bold text-slate-900 pt-8"
              : "text-xl font-bold text-slate-900 pt-4"
          }
        >
          {block.text}
        </Heading>
      );
    }
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          key={index}
          className={`${block.ordered ? "list-decimal" : "list-disc"} pl-6 space-y-2 marker:text-[#c68a4c]`}
        >
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className="pl-1">
              {item}
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div key={index} className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-900">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col" className="px-4 py-3 font-bold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="align-top">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure key={index} className="space-y-2 py-2">
          <Image
            src={encodeURI(block.src)}
            alt={block.alt}
            width={1536}
            height={1024}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full rounded-xl border border-slate-200"
          />
          {block.caption && (
            <figcaption className="text-center text-sm text-slate-500">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case "linkedParagraph":
      return (
        <p key={index}>
          {block.before}
          <Link href={block.href} className="font-semibold text-[#0c4c6d] underline">
            {block.label}
          </Link>
          {block.after}
        </p>
      );
    case "callout":
      return (
        <aside
          key={index}
          className="space-y-2 border-l-4 border-[#c68a4c] bg-amber-50/70 px-5 py-4 text-slate-700"
        >
          {block.label && <h3 className="font-bold text-slate-900">{block.label}</h3>}
          <p>{block.text}</p>
        </aside>
      );
    case "faq":
      return (
        <div key={index} className="space-y-5">
          {block.items.map((item) => (
            <section key={item.question} className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">{item.question}</h3>
              <p>{item.answer}</p>
            </section>
          ))}
        </div>
      );
  }
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPublishedBlogPosts().find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_CONFIG.url}${encodeURI(post.heroImage)}`,
    datePublished: post.publishedAt,
    dateModified: post.lastModified,
    mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}/`,
    publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      {post.heroImage ? (
        <>
          <section className="bg-slate-100">
            <Image
              src={encodeURI(post.heroImage)}
              alt={post.heroImageAlt ?? post.title}
              width={1536}
              height={1024}
              sizes="100vw"
              className="mx-auto block h-auto w-full max-w-[1536px]"
            />
          </section>
          <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
                <Link href="/" className="hover:text-[#0c4c6d]">Home</Link>
                <span className="px-2">/</span>
                <Link href="/blog/" className="hover:text-[#0c4c6d]">Blog</Link>
              </nav>
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#c68a4c]">
                {post.category}
              </p>
              <h1 className="text-3xl font-extrabold leading-tight text-[#072333] sm:text-4xl">
                {post.title}
              </h1>
            </div>
          </section>
        </>
      ) : (
        <PageHeader
          title={post.title}
          subtitle={`Published in ${post.category} on ${post.date}`}
          categoryBadge={post.category}
          breadcrumbs={[
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
      )}

      <article className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Main Article Container */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
            {/* Featured Lead */}
            <div className="p-6 rounded-2xl bg-slate-50 border-l-4 border-[#0c4c6d] text-slate-700 italic text-base leading-relaxed">
              &ldquo;{post.excerpt}&rdquo;
            </div>

            <div className="space-y-6 text-slate-700 leading-relaxed text-base">
              {post.contentBlocks.map(renderContentBlock)}
            </div>

            {/* Tags row */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-bold text-slate-500">Tags:</span>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c4c6d] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Articles</span>
              </Link>
            </div>
          </div>

        </div>
      </article>
    </>
  );
}

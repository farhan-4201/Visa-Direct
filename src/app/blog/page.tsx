import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedBlogPosts } from "@/data/blogData";

export default function BlogIndexPage() {
  const blogPosts = getPublishedBlogPosts();

  return (
    <>
      <PageHeader
        title="News & Articles"
        subtitle="In-depth analysis, legal updates, and practical guidance on UK immigration law."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {blogPosts.length === 0 ? (
              <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
                No articles have been published yet.
              </p>
            ) : (
              blogPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#0c4c6d]/30 transition-all duration-300"
                  >
                    {/* Visual Card Banner */}
                    <div className="relative h-64 bg-gradient-to-r from-[#0c4c6d] to-[#072333] p-8 text-white flex flex-col justify-between overflow-hidden">
                      {post.heroImage && (
                        <Image
                          src={encodeURI(post.heroImage)}
                          alt={post.heroImageAlt ?? post.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          className="object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-slate-950/35" />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-white/20">
                          {post.category}
                        </span>

                      </div>

                      <div className="relative z-10">
                        <span className="text-xs text-slate-300 font-medium">
                          {post.featuredImagePlaceholderText}
                        </span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 space-y-4">
                      <h2 className="text-2xl font-bold text-slate-900 hover:text-[#0c4c6d] transition-colors leading-tight">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="pt-2 flex items-center justify-between">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0c4c6d] text-white hover:bg-[#083248] text-xs font-bold transition-all shadow-sm"
                        >
                          <span>Read Full Article</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>

                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          {post.tags.slice(0, 2).map((t, idx) => (
                            <span key={idx} className="bg-slate-100 px-2.5 py-0.5 rounded-full">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

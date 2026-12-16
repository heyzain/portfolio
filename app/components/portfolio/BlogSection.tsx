"use client";

import Link from "next/link";
import { articles } from "@/content/articles";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";

export function BlogSection() {
  return (
    <section id="blog" className="relative overflow-hidden bg-paper px-6 py-20 text-ink sm:px-8 sm:py-24 lg:px-12">
      <div className="pointer-events-none absolute inset-0 ambient-grid opacity-50" />
      <div className="relative mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="mb-10 flex items-baseline gap-6">
          <span className="font-mono text-xs tracking-[0.25em] text-accent">08 WRITING &amp; ARTICLES</span>
          <span className="h-px flex-1 bg-ink/20" />
          <span className="hidden font-mono text-xs text-muted-foreground md:inline">TECHNICAL ESSAYS</span>
        </div>

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">RESEARCH &amp; INSIGHTS</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-ink md:text-6xl">
              Writing &amp; Thoughts<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Practical breakdowns on frontend architecture, perceived performance, database query patterns, and shipping real-world software.
            </p>
            <Link
              href="/writing"
              className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs font-bold text-accent hover:underline"
            >
              <span>Explore all technical writing &amp; research</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Published articles */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {articles.map((post) => (
            <Link
              key={post.slug}
              href={post.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-ink/10 bg-white/60 p-5 shadow-[0_16px_50px_rgba(26,24,20,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/90 hover:shadow-[0_24px_70px_rgba(26,24,20,0.08)]"
            >
              <div>
                {/* Live Thumbnail Image Container */}
                <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[18px] border border-ink/10 bg-paper/80">
                  <img
                    src={post.thumbnail}
                    alt={post.thumbnailAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {post.isNew && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white shadow-md">
                      <Sparkles className="h-3 w-3" />
                      <span>NEW POST</span>
                    </div>
                  )}
                </div>

                {/* Meta Tags Row */}
                <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span className="font-bold text-accent">{post.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                {/* Post Title */}
                <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-ink group-hover:text-accent transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>

              {/* Footer Link */}
              <div className="mt-6 flex items-center justify-between border-t border-ink/8 pt-3.5 font-mono text-[11px]">
                <span className="text-muted-foreground">Published</span>
                <span className="inline-flex items-center gap-1 font-bold text-accent transition-transform group-hover:translate-x-0.5">
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Explore All Writing CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/writing"
            className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/80 px-6 py-3 font-mono text-xs font-bold text-ink shadow-xs backdrop-blur-md transition-all hover:border-accent hover:text-accent hover:shadow-md"
          >
            <span>Explore All Technical Writing &amp; Research</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

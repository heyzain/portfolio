import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { ArticleAuthorBio } from "@/components/portfolio/ArticleAuthorBio";
import { asyncUiArticle, asyncUiHero } from "@/content/async-ui-article";
import { profile } from "@/content/portfolio";
import { absoluteUrl, getBreadcrumbSchema, personEntityId, siteName, siteUrl } from "@/lib/seo";
import { CopyButton, ReadingProgress } from "./ArticleActions";
import { CodeBlock } from "./CodeBlock";
import { brokenExample, correctedExample, regressionExample } from "./examples";
import { RequestRaceDemo } from "./RequestRaceDemo";

const article = asyncUiArticle;
const canonical = absoluteUrl(article.slug);
const image = {
  url: article.thumbnail,
  width: asyncUiHero.width,
  height: asyncUiHero.height,
  alt: article.thumbnailAlt,
};
const author = { name: profile.name, url: siteUrl };
const seriesLabel = `${article.series} — ${article.issue}`;
const keywords = ["React race conditions", "async UI", "request identity", "effect cleanup", "AbortController"];

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords,
  authors: [author],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical },
  openGraph: {
    type: "article",
    siteName,
    title: article.title,
    description: article.description,
    url: canonical,
    publishedTime: article.datePublished,
    authors: [profile.name],
    section: article.category,
    tags: keywords,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title: article.title,
    description: article.description,
    images: [image],
  },
};

const breadcrumb = getBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Writing", path: "/writing" },
  { name: article.title, path: article.slug },
]);

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: article.title,
  description: article.description,
  url: canonical,
  mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  datePublished: article.datePublished,
  image: absoluteUrl(article.thumbnail),
  author: { "@type": "Person", "@id": personEntityId, ...author },
  publisher: { "@id": personEntityId },
  articleSection: article.category,
  isPartOf: { "@type": "CreativeWorkSeries", name: article.series },
  keywords,
  inLanguage: "en",
};

const timeline = [
  ["T1", "User selects Product 35. Request A starts.", "35", "Loading"],
  ["T2", "User selects Product 36. Request B starts.", "36", "Loading"],
  ["T3", "Request B returns Product 36.", "36", "Product 36"],
  ["T4", "Request A returns Product 35.", "36", "Product 35 (stale)"],
];

const heading = "font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl";
const subheading = "font-display text-xl font-bold tracking-tight text-ink sm:text-2xl";
const reference = "font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-current";

export default function AsyncUiArticlePage() {
  return (
    <main className="min-h-screen bg-paper text-ink selection:bg-accent/15">
      {[articleSchema, breadcrumb].map(schema => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <ReadingProgress />
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/writing" className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider hover:text-accent">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Writing
          </Link>
          <CopyButton />
        </div>
      </header>

      <article className="relative pb-14">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-16">
          <header>
            <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-accent">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/writing" className="hover:text-accent">Writing</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Async UI</li>
              </ol>
            </nav>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">{seriesLabel}</p>
            <h1 className="mt-3 max-w-[19ch] font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              {article.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Two product requests succeed. The one that finishes last puts the wrong product on screen.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-ink/10 py-4 font-mono text-xs text-muted-foreground">
              <Link href="/about" className="font-semibold text-ink hover:text-accent">{profile.name}</Link>
              <time dateTime={article.datePublished} className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="size-3.5 text-accent" />
                {new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.datePublished))}
              </time>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-3.5 text-accent" />
                {article.readTime}
              </span>
              <span>{article.category}</span>
            </div>
          </header>

          <figure className="my-8 overflow-hidden rounded-[24px] border border-ink/10 bg-paper-dim shadow-sm sm:my-10">
            <Image
              src={asyncUiHero}
              alt={article.thumbnailAlt}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 895px) calc(100vw - 64px), 832px"
              className="h-auto w-full"
              loading="eager"
            />
          </figure>

          <div className="mx-auto max-w-[72ch] space-y-12 text-[1.0625rem] leading-[1.75] text-ink/90">
            <section className="space-y-4" aria-labelledby="invisible-bug">
              <h2 id="invisible-bug" className={heading}>The detail panel switched back</h2>
              <p>
                You’re comparing products in a catalog. You click Product 35, then spot Product 36 and click it before the detail panel finishes loading. Product 36 appears with the right name and price. A moment later, the panel switches to Product 35. The selection still points to 36, and you haven’t clicked anything else.
              </p>
              <p>
                In the Network tab, both requests are green. Each endpoint returned the product it was asked for. The mistake happened in the browser, where the response for 35 was still allowed to update a panel that now belonged to 36.
              </p>
            </section>

            <section className="space-y-4" aria-labelledby="request-timeline">
              <h2 id="request-timeline" className={heading}>How the requests raced</h2>
              <p>
                The clicks determine when the requests start. The network and server determine when they finish. When two requests can write to the same panel, the order in which they finish can determine what the user sees. That’s the race condition.
              </p>
              <div tabIndex={0} role="region" aria-label="Scrollable request timeline" className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/70 focus-visible:outline-2 focus-visible:-outline-offset-2">
                <table className="w-full min-w-[31rem] text-left text-sm leading-relaxed">
                  <caption className="border-b border-ink/10 px-4 py-3 text-left font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Request timeline in the unguarded panel
                  </caption>
                  <thead className="bg-paper-dim">
                    <tr>
                      <th scope="col" className="px-4 py-2">Time</th>
                      <th scope="col" className="px-4 py-2">Event</th>
                      <th scope="col" className="px-4 py-2">Selected</th>
                      <th scope="col" className="px-4 py-2">Panel</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timeline.map(([time, event, selected, panel]) => (
                      <tr key={time} className="border-t border-ink/10">
                        <th scope="row" className="px-4 py-3 font-mono text-xs">{time}</th>
                        <td className="px-4 py-3">{event}</td>
                        <td className="px-4 py-3 font-mono text-xs">{selected}</td>
                        <td className={`px-4 py-3 ${time === "T4" ? "font-semibold text-accent" : ""}`}>{panel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                The decisive moment is T4. Product 35 is valid data for Request A. The selection, which represents the user’s latest intent, is still 36. The displayed state diverges from that intent when A’s result is applied to the panel.
              </p>
              <p>
                This is easy to miss when you develop against a fast local API or verify each product in isolation. A cache hit for 36 and a slower lookup for 35 can reverse the completion order, even when both requests eventually succeed.
              </p>
              <RequestRaceDemo />
            </section>

            <section className="space-y-4" aria-labelledby="unguarded-update">
              <h2 id="unguarded-update" className={heading}>Where the unguarded update happens</h2>
              <p>
                Suppose the product list passes its current selection to a detail component. Each change to <code>productId</code> starts a new fetch. For the examples, assume the endpoint returns a JSON object with a <code>name</code> on success.
              </p>
              <CodeBlock label="Before · ProductDetails.jsx" code={brokenExample} />
              <p>
                Each effect closes over its own <code>productId</code>, so each URL is correct. The call to <code>setProduct</code> writes to the same state in both cases. Starting the second effect leaves the first request’s continuation free to run. An obsolete request can overwrite the product or publish an error for a selection the user has already left.
              </p>
            </section>

            <section className="space-y-5" aria-labelledby="protect-selection">
              <h2 id="protect-selection" className={heading}>Give each selection its own request identity</h2>
              <p>
                Assign a fresh identity whenever the user selects or retries a product. Capture that identity when the request begins, then compare it with the current identity when applying the result. The product ID alone is insufficient. In a 35 → 36 → 35 sequence, the first and third requests both ask for 35, but only the third belongs to the latest selection.
              </p>

              <h3 className={subheading}>Use effect cleanup to retire old work</h3>
              <p>
                React calls the previous effect’s cleanup when its dependencies change, and again for the current effect when the component unmounts. A flag scoped to one effect setup lets its asynchronous work see that it has been retired. Keep the identity check at the state update too. It protects the transition if a result is already queued while the user changes the selection.
              </p>

              <h3 className={subheading}>Cancel obsolete fetches</h3>
              <p>
                Pass an <code>AbortSignal</code> to <code>fetch</code> and abort during cleanup. Fetch can stop waiting for a response or reading its body. Work that ignores the signal, such as a separate promise-based transformation, can still finish. The server may also have processed the request by then. Use cancellation to stop work where supported and the identity check to decide what reaches the panel.
              </p>

              <CodeBlock label="After · ProductPicker.jsx" code={correctedExample} />
              <p>
                The picker stores the selection and its status together. A click establishes a fresh intent and immediately queues its loading state, which clears the previous product or error. A single <code>publish</code> function handles both success and failure. It skips retired effects and uses a functional state update to check whether the request still owns the panel.
              </p>
              <p>
                The <code>response.ok</code> check converts non-success HTTP responses into the current selection’s error state. Cleanup marks its effect inactive before aborting, so the aborted request’s rejection stays quiet. Loading ends when the current request succeeds or fails. A shared <code>finally</code> that clears loading for every request would let an old completion hide the new selection’s loading indicator.
              </p>
              <p>
                This picker clears the previous product as soon as the selection changes. A catalog could keep the previous details visible during loading to avoid a layout shift. In that design, keep the displayed product’s identity explicit and tie actions like adding to a cart to the product the panel actually represents. The loading treatment is a product decision. The ownership check applies either way.
              </p>
            </section>

            <section className="space-y-4" aria-labelledby="debounce">
              <h2 id="debounce" className={heading}>Why debouncing is not enough</h2>
              <p>
                Debouncing controls how frequently requests start. It can collapse a burst of keystrokes into one search, but a request that starts after a pause can still overlap with one from the next pause. The moment the user changes the selection, any earlier response needs to satisfy the same relevance check, even if the next request is waiting for the debounce timer.
              </p>
            </section>

            <section className="space-y-4" aria-labelledby="test-the-race">
              <h2 id="test-the-race" className={heading}>Test the completion order</h2>
              <p>
                Delay Product 35 in a local API stub or browser route intercept. Select 35, wait until its request has started, then select 36. Return Product 36 first and confirm that it appears. Now release Product 35. The unguarded panel reverts to 35. The corrected panel keeps 36 selected and displayed.
              </p>
              <p>
                For an automated component test, resolve the fetch promises by hand to control their order. The mock deliberately ignores the abort signal so the obsolete work still completes. This verifies that the state guard protects the panel even when cancellation cannot stop a result.
              </p>
              <details className="rounded-2xl border border-ink/10 bg-white/70 p-4 sm:p-5">
                <summary className="cursor-pointer font-semibold text-ink">Regression test with Vitest and React Testing Library</summary>
                <div className="mt-4">
                  <CodeBlock label="ProductPicker.test.jsx" code={regressionExample} />
                </div>
              </details>
              <p>
                Repeat with a rejected request for 35 while 36 is still loading. Product 36’s loading indicator should stay visible, and the stale error should never reach the panel.
              </p>
            </section>

            <section className="space-y-4" aria-labelledby="same-bug">
              <h2 id="same-bug" className={heading}>The same bug in other interfaces</h2>
              <p>
                Autocomplete can show suggestions for the previous query. A profile switcher can load an earlier user’s details. A dashboard or filtered data view can show totals for the old filter next to the new filter controls. In each case, identify the user choice that owns the view. If a query cache holds several results, key it by the inputs that define each result and render from the active key. An older result can be worth caching for later without being eligible to replace the active view.
              </p>
              <p>
                The related essay <Link className={reference} href="/react-ui-buggy-remembers-too-much">Your React UI May Be Buggy Because It Remembers Too Much</Link> covers another way the displayed result can drift from the state that should control it.
              </p>
            </section>

            <section aria-labelledby="takeaway" className="space-y-3 rounded-2xl border border-accent/20 bg-accent/5 p-5 sm:p-7">
              <h2 id="takeaway" className={subheading}>Takeaway</h2>
              <p>Before applying a result, check that it still belongs to the user’s current selection.</p>
              <p className="font-semibold text-ink">A successful API response isn&apos;t always a valid UI update.</p>
            </section>

            <aside aria-label="References" className="border-t border-ink/10 pt-5 text-sm text-muted-foreground">
              <p>
                References include the <a className={reference} href="https://react.dev/learn/synchronizing-with-effects#fetching-data">React guide to fetching data in effects</a> and <a className={reference} href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch">MDN’s Fetch API guide</a>.
              </p>
            </aside>

            <ArticleAuthorBio />
          </div>
        </div>
      </article>
    </main>
  );
}

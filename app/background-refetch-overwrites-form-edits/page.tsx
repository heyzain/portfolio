import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { ArticleAuthorBio } from "@/components/portfolio/ArticleAuthorBio";
import { profile } from "@/content/portfolio";
import { absoluteUrl, getBreadcrumbSchema, personEntityId, siteName, siteUrl } from "@/lib/seo";
import { DraftSyncDemo } from "./DraftSyncDemo";

const slug = "/background-refetch-overwrites-form-edits";
const title = "The User Was Editing. The App Erased Their Changes.";
const heroImage = "/background-refetch-form-edits-hero.jpg";
const heroImageAlt = "A form field changing from Alex Morgan back to Alex when a background refresh overwrites the draft";
const description = "Why background data refetching can erase unsaved form changes, and how to protect local drafts while keeping server data synchronized.";
const canonical = absoluteUrl(slug);
const keywords = ["React", "Form State", "Server State", "Data Synchronization", "Frontend Correctness"];
const heading = "font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl";
const subheading = "font-display text-xl font-bold tracking-tight text-ink sm:text-2xl";
const reference = "font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-current";

export const metadata: Metadata = {
  title,
  description,
  keywords,
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical },
  openGraph: { type: "article", siteName, title, description, url: canonical, publishedTime: "2026-12-04", authors: [profile.name], section: "Frontend Correctness / Form State", tags: keywords, images: [{ url: heroImage, width: 1392, height: 752, alt: heroImageAlt }] },
  twitter: { card: "summary_large_image", title, description, images: [heroImage] },
};

const breadcrumb = getBreadcrumbSchema([
  { name: "Home", path: "/" }, { name: "Writing", path: "/writing" }, { name: title, path: slug },
]);
const articleSchema = {
  "@context": "https://schema.org", "@type": "TechArticle", headline: title, description, url: canonical,
  mainEntityOfPage: { "@type": "WebPage", "@id": canonical }, datePublished: "2026-12-04",
  author: { "@type": "Person", "@id": personEntityId, name: profile.name, url: siteUrl }, publisher: { "@id": personEntityId },
  articleSection: "Frontend Correctness / Form State", isPartOf: { "@type": "CreativeWorkSeries", name: "Beyond the Happy Path" }, keywords, inLanguage: "en",
};

export default function BackgroundRefetchArticlePage() {
  return (
    <main className="min-h-screen bg-paper text-ink selection:bg-accent/15">
      {[articleSchema, breadcrumb].map((schema) => <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/writing" className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider hover:text-accent"><ArrowLeft aria-hidden="true" className="size-4" />Back to Writing</Link>
          <span className="font-mono text-xs text-muted-foreground">BEYOND THE HAPPY PATH · 02</span>
        </div>
      </header>

      <article className="relative pb-14">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-16">
          <header>
            <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-muted-foreground"><ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="hover:text-accent">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/writing" className="hover:text-accent">Writing</Link></li><li aria-hidden="true">/</li><li aria-current="page">Form state</li></ol></nav>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">Beyond the Happy Path — 02</p>
            <h1 className="mt-3 max-w-[19ch] font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
            <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">A correct server response can still be the wrong thing to put in an input the user is actively editing.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-ink/10 py-4 font-mono text-xs text-muted-foreground"><Link href="/about" className="font-semibold text-ink hover:text-accent">{profile.name}</Link><time dateTime="2026-12-04" className="inline-flex items-center gap-1.5"><Calendar aria-hidden="true" className="size-3.5 text-accent" />December 4, 2026</time><span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3.5 text-accent" />8 min read</span><span>Frontend Correctness / Form State</span></div>
          </header>

          <div className="my-8 rounded-3xl border border-ink/10 bg-white/70 p-5 shadow-sm sm:my-10 sm:p-7">
            <p className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-accent">One field, two owners</p>
            <div className="grid gap-2 sm:grid-cols-4">
              {[["T1", "Server loads", "Alex"], ["T2", "User edits", "Alex Morgan"], ["T3", "Refetch returns", "Alex"], ["T4", "Reset overwrites", "Alex Morgan → Alex"]].map(([time, event, value], index) => <div key={time} className="relative rounded-2xl border border-ink/10 bg-paper p-4"><p className="mb-1 font-mono text-xs font-bold text-accent">{time}</p><p className="mb-3 text-sm text-muted-foreground">{event}</p><p className={`mb-0 font-display text-lg font-semibold ${index === 3 ? "text-accent" : "text-ink"}`}>{value}</p></div>)}
            </div>
            <p className="mb-0 mt-4 text-sm text-muted-foreground">The response says what is saved. It does not say the user is finished editing.</p>
          </div>

          <div className="mx-auto max-w-[72ch] space-y-12 text-[1.0625rem] leading-[1.75] text-ink/90">
            <section className="space-y-4" aria-labelledby="unexpected-reset">
              <h2 id="unexpected-reset" className={heading}>The name changed back</h2>
              <p>You open account settings. The display name is Alex. You add your surname, making it Alex Morgan, and pause before saving to check the rest of the form. The name quietly changes back to Alex.</p>
              <p>Nothing you typed was invalid. The save button was never pressed. A background refresh simply delivered the saved profile again, and the page copied it over the input. The server response was accurate; applying it to an active draft was the mistake.</p>
            </section>

            <section className="space-y-4" aria-labelledby="two-states">
              <h2 id="two-states" className={heading}>A saved profile and an editable draft</h2>
              <p>The server owns the persisted profile: the last version confirmed by the application’s data source. The form owns a draft: the values the user is currently considering. Before submission, “Alex Morgan” is a local edit, not saved profile data.</p>
              <p>That draft is intentional state, not needless duplication. A derived value should usually be calculated from its source during render. An editable value has its own lifecycle: it can differ from the source, be validated, submitted, rejected, or discarded. Treating both as one value hides those transitions.</p>
            </section>

            <section className="space-y-4" aria-labelledby="unconditional-reset">
              <h2 id="unconditional-reset" className={heading}>The reset that erases the draft</h2>
              <p>A minimal version of the bug looks like this:</p>
              <pre className="overflow-x-auto rounded-2xl bg-ink p-5 text-sm leading-relaxed text-paper"><code>{`const { data: profile } = useProfileQuery();
const form = useForm({ defaultValues: { displayName: "" } });

useEffect(() => {
  if (profile) form.reset(profile);
}, [profile, form]);`}</code></pre>
              <p>Whenever <code>profile</code> changes identity, the effect resets every field. A query library may return new data after a configured refetch, cache invalidation, focus event, polling interval, or explicit refresh. The exact triggers depend on the library and its configuration; none should be assumed universal. A new result can be correct and still arrive while the draft is dirty.</p>
            </section>

            <section className="space-y-4" aria-labelledby="protect-draft">
              <h2 id="protect-draft" className={heading}>Merge refreshes around the draft</h2>
              <p>Initialize the draft when the intended record loads. On later refreshes, update fields that still match the previous server snapshot; preserve fields the user changed. Keep the new snapshot as the comparison baseline and flag a conflict when the server changed the same dirty field to a different value.</p>
              <pre className="overflow-x-auto rounded-2xl bg-ink p-5 text-sm leading-relaxed text-paper"><code>{`function reconcile(previous, incoming, draft) {
  const next = { ...draft };
  for (const field of fields) {
    const dirty = draft[field] !== previous[field];
    if (!dirty) next[field] = incoming[field];
    // A dirty field stays local; detect a competing change separately.
  }
  return { baseline: incoming, draft: next };
}`}</code></pre>
              <p>Dirty state is relative to the baseline, not a permanent “touched” flag: if the user changes a value back to the saved value, it is clean again. When switching records, intentionally initialize both baseline and draft for the new record. When the user discards edits, intentionally copy the current baseline into the draft.</p>
              <p>After a successful save, reconcile the confirmed response against the submitted snapshot. For each field, use the confirmed value only if the current draft still equals what was submitted. If the user typed again while the save was pending, keep that newer edit. A failed save should leave the draft untouched and show the error.</p>
            </section>

            <DraftSyncDemo />

            <section className="space-y-4" aria-labelledby="tradeoffs">
              <h2 id="tradeoffs" className={heading}>Fresh data still matters</h2>
              <p>Disabling background refresh can hide changes and does not prevent every update path. It also trades data freshness for a superficial fix. Keep refreshes where they help, and define how their results interact with fields the user is editing.</p>
              <p>Preserving a dirty value does not resolve concurrent editing. If another device changes the display name while this form has its own draft, the application should expose the conflict and let the user reload, compare, or deliberately overwrite. For important records, a version number or server-side conditional update can reject a save based on an outdated version. The form then explains the conflict instead of silently losing either person’s work.</p>
            </section>

            <section className="space-y-4" aria-labelledby="tests">
              <h2 id="tests" className={heading}>Test the boundaries, not the clock</h2>
              <p>Make refetch and save completion explicit test actions. Assert field values and saved state after each action; do not depend on arbitrary network sleeps.</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Refetch an untouched form with a changed server field; the input updates.</li>
                <li>Edit the name, then refetch the same saved profile; the draft remains Alex Morgan.</li>
                <li>Dirty the name and refresh a changed email; the name stays local and email updates.</li>
                <li>Change the same dirty field remotely; retain the draft and surface a conflict.</li>
                <li>Reject a save; preserve all input and show the failure.</li>
                <li>Start a save, type again, then resolve it; confirmed saved data updates the baseline without replacing the newer edit.</li>
                <li>Switch records with a dirty draft; initialize the new record without carrying over the old fields.</li>
              </ul>
              <p>These can be deterministic component tests: trigger the refetch callback directly, hold the save promise unresolved, make a second edit, and resolve or reject that promise on demand.</p>
            </section>

            <section className="space-y-4" aria-labelledby="series">
              <h2 id="series" className={heading}>Keep intent attached to state</h2>
              <p>Async interfaces often fail because a valid update is applied without asking whether it still belongs in the current UI. In <Link className={reference} href="/user-clicked-36-showed-35">Post 01, a late response replaced the product the user had selected</Link>. Here, a valid saved profile replaced the draft the user was editing. In both cases, correctness depends on respecting the user’s current intent.</p>
            </section>

            <section aria-labelledby="takeaway" className="space-y-3 rounded-2xl border border-accent/20 bg-accent/5 p-5 sm:p-7">
              <h2 id="takeaway" className={subheading}>Engineering takeaway</h2>
              <p className="mb-0 font-semibold text-ink">Keeping data fresh should not come at the cost of losing the user&apos;s work.</p>
            </section>

            <ArticleAuthorBio />
          </div>
        </div>
      </article>
    </main>
  );
}

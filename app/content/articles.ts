import { asyncUiArticle } from "./async-ui-article";

export interface ArticleSummary {
  title: string;
  slug: string;
  category: string;
  readTime: string;
  excerpt: string;
  thumbnail: string;
  thumbnailAlt: string;
  datePublished: string;
  isNew?: boolean;
}

export const articles: ArticleSummary[] = [
  {
    title: "The User Was Editing. The App Erased Their Changes.",
    slug: "/background-refetch-overwrites-form-edits",
    category: "BEYOND THE HAPPY PATH — 02",
    readTime: "8 min read",
    excerpt:
      "Why a correct background refresh can still erase a form draft, and how to preserve dirty fields while keeping untouched data current.",
    thumbnail: "/background-refetch-form-edits-hero.jpg",
    thumbnailAlt: "A form field changing from Alex Morgan back to Alex when a background refresh overwrites the draft",
    datePublished: "2026-12-04",
    isNew: true,
  },
  {
    ...asyncUiArticle,
    category: `${asyncUiArticle.series} — ${asyncUiArticle.issue}`,
  },
  {
    title: "Your Login Works. Your Authentication System Might Not.",
    slug: "/authentication-is-a-lifecycle-not-a-login-screen",
    category: "AUTHENTICATION & ARCHITECTURE",
    readTime: "10 min read",
    excerpt:
      "A successful login only proves one path works. Real authentication has to handle sessions, validation, expiry, revocation, recovery, and everything that happens after the redirect.",
    thumbnail: "/authentication-lifecycle-hero.webp",
    thumbnailAlt: "Authentication is a lifecycle, not a login screen: verify, issue, store, validate, rotate, revoke, recover",
    datePublished: "2026-09-08",
  },
  {
    title: "The Page Felt Slow. React Wasn't the Bottleneck.",
    slug: "/react-page-slow-database-query-bottleneck",
    category: "FULL-STACK PERFORMANCE",
    readTime: "11 min read",
    excerpt:
      "The delay appeared after a click in the UI, so React looked suspicious. Tracing the request backwards through the API handler and the MongoDB execution plan told a different story.",
    thumbnail: "/react-page-slow-database-query-bottleneck-hero.webp",
    thumbnailAlt: "A request pipeline diagram showing latency concentrated in the database layer, not the React render",
    datePublished: "2026-08-31",
  },
  {
    title: "Beyond the API: Why Fast Backends Still Produce Slow React UIs",
    slug: "/structuring-full-stack-react-apps-for-speed",
    category: "ARCHITECTURE & STREAMING",
    readTime: "9 min read",
    excerpt:
      "Why fast API responses still lead to delayed interfaces, and how server-first rendering, streaming, selective hydration, and optimistic updates reduce perceived latency.",
    thumbnail: "/structuring-full-stack-react-apps-for-speed-hero.webp",
    thumbnailAlt: "Full-stack React architecture showing how UI latency can remain even when the API is fast",
    datePublished: "2026-08-18",
  },
  {
    title: "Your React UI May Be Buggy Because It Remembers Too Much",
    slug: "/react-ui-buggy-remembers-too-much",
    category: "FRONTEND ARCHITECTURE",
    readTime: "9 min read",
    excerpt:
      "Duplicated React state creates stale UI, unnecessary effects, and avoidable failure paths. Store the minimum state, derive the rest, and make each source of truth obvious.",
    thumbnail: "/react-ui-remembers-too-much-hero.webp",
    thumbnailAlt: "A React state diagram contrasting duplicated state with one clear source of truth",
    datePublished: "2026-08-28",
  },
  {
    title: "Your Lighthouse Score Is Green. Why Does Your Website Still Feel Slow?",
    slug: "/lighthouse-score-green-website-feels-slow",
    category: "PERFORMANCE & UX",
    readTime: "8 min read",
    excerpt:
      "A good Lighthouse score does not always mean a fast-feeling website. Learn how perceived performance, Core Web Vitals, interactions, and real-user testing reveal what automated audits miss.",
    thumbnail: "/lighthouse-score-website-feels-slow-hero.webp",
    thumbnailAlt: "Lighthouse performance score compared with a website that still feels slow",
    datePublished: "2026-08-17",
  },
];

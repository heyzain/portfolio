import heroImage from "../../public/user-clicked-36-showed-35-hero.webp";

export { heroImage as asyncUiHero };

export const asyncUiArticle = {
  title: "The User Clicked 36. We Showed 35.",
  slug: "/user-clicked-36-showed-35",
  category: "Frontend Engineering / Async UI",
  series: "Beyond the Happy Path",
  issue: "01",
  readTime: "7 min read",
  datePublished: "2026-11-27",
  description:
    "Why out-of-order API responses can display the wrong data in React, and how request identity, cleanup, and cancellation protect user intent.",
  excerpt:
    "Two product requests succeed. The one that finishes last puts the wrong product on screen. Follow the race, reproduce it, and guard the update.",
  thumbnail: heroImage.src,
  thumbnailAlt:
    "Beyond the Happy Path poster showing Product 36 loading first and a late Product 35 response overwriting it",
};

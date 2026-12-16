# heyzain.dev — Portfolio

Personal portfolio and technical writing site for Zain Ali (HeyZain). Built with Next.js 16, React 19, and Tailwind CSS.

## Stack

- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS 4, Framer Motion, GSAP, Lenis
- Resend for the contact form email endpoint

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` file with:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key for sending contact form messages with Resend |
| `NEXT_PUBLIC_SITE_URL` | Public site URL. Defaults to `https://www.heyzain.dev` |

## Scripts

```bash
npm run dev    # start the dev server
npm run build  # production build
npm run start  # serve the production build
npm run lint   # run ESLint
```

## Content

- `app/content/portfolio.ts` — profile, stack, about, experience, and project data
- `app/content/articles.ts` — shared article list used by the home page, `/writing`, and `/sitemap.xml`
- `app/content/async-ui-article.ts` — metadata for the async UI article
- Each article lives in its own route folder under `app/`

## Contact form

`POST /api/contact` validates the form, checks a honeypot field, applies a simple in-memory rate limit, escapes HTML, and sends the message with Resend.

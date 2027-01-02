# Muhammad Haddi

**Software Engineer at DD Teck Ltd | Backend, Shopify Integrations & Applied AI**

I’m Muhammad Haddi, a software engineer based in Pakistan and the founder of **HaddiDev**. At DD Teck Ltd, I work on the wholesale seller portal, including Shopify catalogue imports, PostgreSQL workflows, orders and payments. My current focus is backend engineering, Shopify integrations and applied AI.

## About HaddiDev

**HaddiDev** is where I share my software projects and write about engineering.

- **Founder & CEO:** Muhammad Haddi
- **Website:** https://haddidev.xyz
- **Location:** Pakistan
- **Core technologies:** Node.js, PostgreSQL, Shopify, Next.js, Flutter
- **Featured project:** [DD Teck Sellers](https://haddidev.xyz/projects/dd-teck-sellers)

## BasketJot

[BasketJot](https://basketjot.haddidev.xyz/) is a free browser-based grocery list project. It is also published on Ignlab Launch:

[![BasketJot on Ignlab Launch](https://launch.ignlab.net/badge.php?slug=basketjot)](https://launch.ignlab.net/t/basketjot)

## Connect

- **Website:** [haddidev.xyz](https://haddidev.xyz)
- **GitHub:** [@mhaddi12](https://github.com/mhaddi12)

> HaddiDev is a founder-led software brand. This profile does not represent a claim of completed company registration or Google Play organization verification.


## Portfolio implementation

The public portfolio runs on Next.js 15 with React 19 and is deployed from this repository to the existing Vercel project for https://haddidev.xyz.

The December 2026 redesign is implemented in `components/redesign/`, `app/globals.css`, and the existing App Router pages. It preserves the original project paths, employment fragment IDs, `/resume`, blog routes, MongoDB-backed post APIs, anonymous view counters, and advertising consent.

- `lib/redesign-data.json` contains the reviewed public profile, work history, skills, and project case studies used by the new design.
- `lib/article-edits.json` contains reviewed editorial revisions for the three existing articles. Original database records and original publication dates are preserved. `lib/article-edits.ts` applies a revision only until a later database edit supersedes it. New posts continue to come from MongoDB.
- `components/redesign/Artwork.tsx` contains labelled workflow/interface concepts, not product screenshots.
- The footer’s **Advertising preferences** control reopens the consent choice. Ad loading remains opt-in.

Use Node.js 22, `npm ci`, and `npm run dev -- --port 8081` for development. Production builds use `npm run build`.

### Verification

```sh
npx tsc --noEmit
npm run build
npx playwright install chromium
npx playwright test --config=playwright.config.cjs
```

Responsive tests cover work navigation, project filtering, case studies, all six employers, About, consent rejection, and the printable résumé at 320, 390, 430, 768, and 1440 pixels. The test server uses port 8081.

Vercel production deployments remain indexable. Local and Vercel preview builds are excluded through metadata, robots.txt, and an empty sitemap. Non-Vercel production hosts require `PORTFOLIO_PRODUCTION=true` to enable indexing. Public canonical URLs continue to use https://haddidev.xyz. Preview exclusions are indexing controls, not authentication.

MongoDB credentials are not required to compile the force-dynamic blog pages. Runtime blog and API verification requires the existing `MONGODB_URI` and `BLOG_SECRET` configuration; these values are not committed.

# Portfolio redesign

The portfolio is for Muhammad Haddi, a software engineer in Lahore currently at DD Teck Ltd. Its primary job is to help an employer or client understand his contribution, inspect relevant work, and contact him.

## Visual plan

- Paper: `#FCFCFF`; ink: `#20243B`; muted ink: `#62677C`; indigo: `#5146CE`; lavender: `#EEECFA`; green: `#276B58`.
- Type: locally hosted Plus Jakarta Sans for headings and Inter for text, with system fallbacks. Keep paragraphs below 75 characters.
- Layout: left-aligned, spacious introduction paired with an illustrated catalogue workflow; a small original portrait makes the engineer visible. Selected work follows immediately, with a larger commerce case study and two mobile examples.

```text
identity                       work / experience / about / writing / contact
professional introduction      catalogue workflow illustration
project and contact actions    portrait / current role
selected work                  all projects
commerce feature               mobile projects
experience                     technical skills
writing                        contact
```

The commerce workflow is the memorable visual: it describes a real contribution rather than a decorative terminal or a fictional dashboard. Project diagrams are labelled as illustrations, not product screenshots. No invented availability, project metrics, endorsements, or employment dates.

## Design review

The original name-only hero postpones the useful introduction. Replace it with the actual engineering focus and project evidence. Avoid the usual dark terminal, neon accents, equal-card grid, tracked uppercase headings, decorative numbering, and invented performance statistics. Use a quiet white background, purposeful indigo, mixed project sizes, and a dedicated page for the full employment history.

## Evidence and guidance

Reviewed the live home, employment, projects, all seven case studies, about, résumé, blog, all three articles, and privacy policy in Edge on 2026-12-23. Public content is the evidence source, not independently verified employment. Omnisoft end date and DD Teck start date were absent; keep them unspecified.

Reviewed official guidance on 2026-12-23:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML

Apply accessible static HTML, accurate entity information, route-specific titles and descriptions, a consistent Person entity, descriptive links, and a production-only sitemap. Preview builds are noindex. No claims of measured rankings, AI citations, or field performance. No new analytics or advertising integration.

## Integration

Confirmed the live source as mhaddi12/mhaddi12 through its successful Vercel commit status. The redesign is integrated as React components in the existing Next.js application. Existing post APIs, MongoDB queries, view counters, and consent-based AdSense remain. Production still uses the existing Vercel Git deployment; no hosting credentials or databases are migrated.

# Portfolio revision: light, bold, personal

The user rejected the indigo/white version as generic and selected **light, bold colors, more personality**. The next revision is a preview for review before publication.

## Tokens and layout

- White `#FFFFFF`: primary canvas.
- Ink `#172239`: readable body text.
- Cobalt `#2152EF`: name, primary actions, and the expertise panel.
- Sunflower `#FFDE59`: portrait backdrop and contact invitation.
- Sky `#EFF5FF`: quiet section backgrounds.
- Peach `#FFE8DC`: a secondary project illustration surface.
- Locally hosted Plus Jakarta Sans: expressive, heavy name typography and headings. Inter: body text and interface controls.

The hero leads with Muhammad’s actual name and portrait. Left aligned editorial text explains the real engineering focus; an arch-framed portrait adds personal identity. A large commerce feature followed by two mobile case studies gives work a stronger visual rhythm.

```text
monogram / name                          navigation / contact
role + location                         portrait on yellow backdrop
Muhammad                                current role caption
Haddi.
specific engineering introduction
work / résumé

selected work                           browse all
large commerce case study / contribution
mobile case study                       mobile case study
experience                              cobalt expertise panel
writing
large yellow contact invitation
cobalt footer
```

## Critique before implementation

Changing only accent colors would repeat the rejected proposal. The revision therefore replaces the workflow-led hero, gives the portrait meaningful scale, uses the actual name as the main typographic feature, removes the technology-logo strip, increases readable type sizes, and changes the selected-work hierarchy. Bright colors are concentrated in the name/portrait composition and a few large surfaces. No new metrics, availability claims, employers, credentials, or fictional screenshots are added.

## Engineering constraints

Preserve the existing URLs, employment fragments, content, blog/database behavior, advertising consent and containment, print support, accessibility, reduced-motion behavior, and preview indexing exclusions. Verify representative routes and responsive flows. Do not merge or redeploy production until the new visual direction is reviewed.

Checked official guidance on December 23, 2026:
- https://developers.google.com/search/updates
- https://nextjs.org/docs/app/api-reference/components/image

The version-specific Next.js 15 image-documentation URL was unavailable through the web tool; the current official component documentation was checked for stable image sizing and accessibility guidance. No framework upgrade is included.

# Navy replaces violet, and pink, mint and yellow join as tones

The ink, the grays, the focus ring and three of five chart colors were violet (ADR 0002, ADR 0003). Patryk did not like the violet. It also left the system with one hue family, so tags, tiles and parts of a chart could only be gray, rose or violet.

The ink and the deep color of a page header are now one navy, `oklch(0.21 0.058 255)`. Grays keep the navy hue at almost no strength (chroma 0.002). Pink, mint and yellow are new tones for tiles, tags and charts, with navy text on them. The main color stays the dark rose, and the four state colors do not change.

This replaces the violet ink of ADR 0002 and ADR 0003, the rule of ADR 0003 that there is no second accent, and the deep rose of ADR 0004. The rest of ADR 0004 stays: the head of a page is a `page-header` on the deep color.

## Considered options

Compared on a landing page, an article, a printed report and the garmin-cli page, next to v0.6.0:

- **Header:** navy or the former deep rose. The rose button stands out more on navy (3.6:1, from 3.0:1).
- **Tones:** six sets, from pale to neon. Pale mint and yellow looked like the `-subtle` fills of success and warning. The chosen set is between a bright and a muted one.
- **Main color:** raspberry, brick red and magenta. The existing rose won each time.
- **Calmer tones in dark:** 12 points darker. They looked muddy, so a tone has one value for both themes.

## Consequences

- ADR 0003 rejected mint because a mint badge looked like a green one. This mint is stronger and bluer, and it never carries a state. A tone still needs a label, because mint and green stay neighbours.
- Pink, mint and yellow have under 1.6:1 to a light page. Their label or text carries the meaning, not their edge.
- A split chart starts with mint, navy and yellow. Rose marks only the one part that the text is about.

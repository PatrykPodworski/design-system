# Lilex with ligatures replaces IBM Plex Mono

Code is easier to scan when `=>`, `!==` and `>=` show as one sign. IBM Plex Mono has no coding ligatures. Lilex is based on IBM Plex Mono and adds them. Its letters have the same width and height, so the look that won the comparison in ADR 0001 stays and line breaks do not change. It is an OFL font on Fontsource and Google Fonts with Polish diacritics.

This replaces the choice of IBM Plex Mono in ADR 0001.

## Considered options

- **IBM Plex Mono:** no ligatures.
- **JetBrains Mono:** has ligatures and taller letters, but a different look. ADR 0001 left it out as the mono of the Slopstrap satire framework.

## Consequences

- Browsers turn ligatures off in text with letter spacing, and the theme sets letter spacing on the text sizes. `font-mono`, `code`, `pre` and `samp` now have none.
- A reader who does not know ligatures can misread a joined sign. Copied text keeps the typed characters.
- Lilex is a variable font on Fontsource, so one import covers all weights.

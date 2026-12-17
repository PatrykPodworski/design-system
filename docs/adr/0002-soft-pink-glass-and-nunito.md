# Soft pink, violet ink, glass and Nunito replace yellow, solid surfaces, Onest and Cutive

The first look was quiet and correct, but its color range was small, and yellow as the main color is common in generated UIs. We wanted more character without slop patterns (see GLOSSARY.md). We compared complete looks on real pages (a landing page, a product page, an article and a printed report), two at a time, in both themes. The chosen look has one main color (soft pink), one violet ink for text, lines and grays, glass for every box that holds content, soft light behind the page, and one rounded font, Nunito (OFL, with Polish diacritics).

This replaces the choice of Onest in ADR 0001. IBM Plex Mono stays. It also ends the ban on translucent surfaces and shadows in DESIGN.md: glass is now a fixed part of the system with its own tokens and rules, not decoration that a page adds.

## Considered options

- **Style:** a cartoon style with ink outlines and hard shadows, a calm neutral style with large type, and this one.
- **Main color:** yellow, pink, rose and soft pink. The pale fill keeps dark text on it readable (10.5:1).
- **Ink:** neutral or violet. Neutral looked weak in dark mode.
- **Font:** Nunito, Inter and SF Pro. SF Pro may not be used on the web under its license.
- **Glass buttons:** tried and rejected as too much. Buttons, badges and fields are flat.
- **Light behind the page:** only from the corners of the window, and still. We tried moving light in the prototype and left it out of the first version.
- **Illustrations:** three rounds of generated pictures were rejected. A hero shows a part of the product.

## Consequences

- The release breaks apps: the fonts, every color and `shadow-popover` change. README.md has the steps.
- `muted`, `secondary`, `accent` and `border` are transparent, so they cannot hide what is under them.
- The pink fill has low contrast to a light page (about 1.1:1 to 1.3:1). The label of a button, not its edge, carries the meaning.
- Glass with a state color, a badge and an alert are told apart by text and icon as well as color.
- `backdrop-filter` is used only for floating layers, because it costs time on every scroll.

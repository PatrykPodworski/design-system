# A deep page header and white text on rose replace the light behind the page

ADR 0002 put soft light in the corners of the window so that glass had something to show. We rebuilt that light with layered gradients, with and without motion, and compared it with the branding page of Apple's Human Interface Guidelines, which puts color in the content layer and keeps controls neutral. On real pages the light was hard to notice, and a solid color in the header gave each page more character with fewer rules.

The head of a page is now a very dark rose, the same in light and dark, with white text and clear glass. The rest of the page is plain. The main color is a darker rose, because white text on the former one had 2.5:1.

## Considered options

- **Layered light in the corners, still or moving:** rejected. It needed layers, a script and contrast limits for an effect that few would see.
- **A pale rose header (24% tint in light, 20% in dark):** good in light, weak in dark.
- **The deep color on a page of one screen:** tried on podwor.ski and rejected as too much.
- **Dark state badges on the deep color:** rejected, the fills looked muddy. Badges there keep their light colors.
- **Chroma 0.14 for the deep color:** outside sRGB, so screens would show different colors. The token uses 0.12.

## Consequences

- `backlight` and its tokens are gone. `page-header`, `page-bar` and the `deep` token and utility are new.
- The `deep` utility sets one value for each token it changes. `light-dark()` cannot do this on a nested element, because builds turn it into a fallback that switches only on the root.
- `page-bar` needs a script to know when the header has left the window.

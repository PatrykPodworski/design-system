# Rose and a quieter ink replace soft pink and the strong violet ink

ADR 0002 chose a soft pink main color and a violet ink. On real pages in the dark theme (a tracker table, a training card, a decision page) two faults showed. The soft pink was by far the brightest thing on a dark page. The ink (hue 285) and the pink (hue 352) are 67° apart on the color wheel, which is close to neighbours, so text, boxes and accent all leaned the same way and the whole page read purple.

The main color is now rose, `oklch(0.74 0.135 352)`, in both themes. The ink keeps hue 285 at 35% of its former strength in both themes, so grays have a little violet and the rose is the one clear color. The light behind the page stays as it was.

## Considered options

Compared side by side on five real pages in the dark theme:

- **Ink:** the former violet, the same hue at 35%, neutral, and the color theory partners of the pink: teal (complement), blue and lime (triad), navy, magenta and coral (neighbours), and a pink-tinted gray.
- **Second accent:** mint, the complement of the pink. It is 20° from the success green, and a mint badge was hard to tell from a green one. There is still no second accent.
- **Main color:** five steps from soft pink to a deep pink. Below 68% lightness the dark text on the fill drops under 4.5:1.
- **Light behind the page:** on or off. It stays on.

## Consequences

- Dark text on the rose fill has 6.4:1 (10.5:1 on the soft pink).
- The rose fill has more contrast to a light page (about 1.8:1 to 2.2:1, from 1.1:1 to 1.3:1). The label of a button still carries the meaning.
- `muted-foreground` in dark is one step lighter (77% lightness), which keeps it at 4.5:1 on a muted fill on glass.
- The light theme was not part of the comparison. It follows the same rule by decision.
- Apps that pin the former release keep the former colors until they add the theme again.

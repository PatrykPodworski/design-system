# An element with a light or dark data-theme sets the tokens again

Each color token holds its light and dark value in one `light-dark()`, set on `:root`. The Vite and Next builds turn `light-dark()` into a fallback that gets its value where the token is set. A nested element with `data-theme` inherited the colors of the page, so the light and dark panels of the review pages looked the same in a build.

The token rule now applies to `:root` and to each element with `data-theme="light"` or `data-theme="dark"`. The rules for reduced transparency, more contrast and print do the same. A part of a page can have its own theme, on any page theme, in a build and on a dev server.

This replaces the limit in ADR 0004 that `light-dark()` cannot switch on a nested element. The rest of ADR 0004 stays: `deep` sets one value for each token, because its surface is the same in both themes.

## Considered options

- **Review panels in iframes:** rejected. It needs four app loads for each page and a script for the height, and it helps only the review pages.
- **Dev server only:** rejected. A light part on a dark page had dark tokens but no `dark:` utilities in a build.
- **Every value of `data-theme`:** rejected. Code highlighters write their own values, such as `github-dark`. Those elements would get the theme of the system setting and lose the deep colors.
- **The selectors without `:where()`:** rejected. The shadcn CLI adds a new rule at the end of the CSS file. In an app that upgrades, the token rule then comes after `[data-theme="dark"]` with the same specificity, and its `color-scheme: light dark` wins. `:where()` has no specificity, so the order does not matter.
- **A selector list in the registry:** rejected. The CLI compares the text of selectors, and formatters put each selector of a list on its own line. `globals.css` has one rule with a list, and the registry generator writes one rule for each selector.

## Consequences

- The theme writes the tokens three times in the CSS file of each app: for the root, light and dark. The values have one source, `globals.css`. Apps change nothing to upgrade.
- An element with both `data-theme` and `deep` keeps the deep colors. The tokens that `deep` does not set come from the element around it, so `data-theme` goes on an element around `deep`.
- Calendars, tooltips and other popups render in `body` and keep the theme of the page.
- An app that changes a token in its own `:root` rule must change it for `[data-theme="light"]` and `[data-theme="dark"]` too, or nested parts keep the value of the theme.

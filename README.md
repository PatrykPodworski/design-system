# design-system

[![CI](https://github.com/PatrykPodworski/design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/PatrykPodworski/design-system/actions/workflows/ci.yml)

A shared theme and component set for React projects built with Vite, Next.js or Astro.

The theme and components live in `packages/ui`. Three reference apps render the same
component showcase, and a shadcn registry (`registry.json`) lets other projects copy the
theme and components in.

## Use it in another project

The repository is a [shadcn GitHub registry](https://ui.shadcn.com/docs/registry/github).
Nothing is published to npm: the CLI copies the source files into your project.

1. Set up shadcn in the project with the same preset:

   ```bash
   pnpm dlx shadcn@latest init --preset b6Fmg2gT4 --pointer
   ```

   In an empty folder, the CLI creates a new project. Pick the framework with
   `--template`, and pass `--name` and `--no-monorepo` to skip the prompts for the project
   name and the monorepo choice:

   ```bash
   pnpm dlx shadcn@latest init --preset b6Fmg2gT4 --pointer --template vite --name my-app --no-monorepo
   ```

   This repository tests the theme and components with `vite`, `next` and `astro`.

2. Add the theme (colors, radius, glass, the Nunito and Lilex fonts)
   and the components you need:

   ```bash
   pnpm dlx shadcn@latest add --yes PatrykPodworski/design-system/theme
   pnpm dlx shadcn@latest add --yes PatrykPodworski/design-system/button PatrykPodworski/design-system/dialog
   ```

   `--yes` answers the CLI's "install a new theme?" prompt. Without a terminal (in a
   script or an agent) the CLI answers no, installs nothing and still exits with code 0.

   Components that depend on other components (for example `dialog` on `button`) install
   those too, from this registry.

3. Delete the `.dark { ... }` block and the `@custom-variant dark (&:is(.dark *));` line
   that `shadcn init` wrote to the main CSS file. The theme replaces both, but the CLI
   cannot remove them. Set the theme with `data-theme` on `<html>`, as
   [Dark mode](#dark-mode) says.

List every item:

```bash
pnpm dlx shadcn@latest list PatrykPodworski/design-system
```

### Fonts

The theme installs two font items:

- `font-nunito`: Nunito (`@fontsource-variable/nunito`) as `--font-sans`, the default for
  all text.
- `font-lilex`: Lilex (`@fontsource-variable/lilex`) as `--font-mono`, for code through the
  `font-mono` utility. It does not change the default font. It has coding ligatures, which
  show `=>` and `!==` as one sign. Copied text keeps the typed characters. To turn them off
  for one element, set `font-variant-ligatures: none`.

[DESIGN.md](DESIGN.md) says where each font goes.

### Rules and docs

The design rules ship as registry items too, so a project needs no copy or submodule of
this repository:

| Item           | Installs                         | What it is                                                                  |
| -------------- | -------------------------------- | --------------------------------------------------------------------------- |
| `design-doc`   | `DESIGN.md`                      | The rules for building UI with this system ([DESIGN.md](DESIGN.md))         |
| `design-rules` | `.claude/rules/design-system.md` | A Claude Code rule that tells agents to read `DESIGN.md`; adds `design-doc` |
| `starter`      | `theme` + `design-rules`         | Everything except components, in one command                                |

```bash
pnpm dlx shadcn@latest add --yes PatrykPodworski/design-system/starter
```

Claude Code loads every file in `.claude/rules/` at the start of a session, so the
rule needs no line in `CLAUDE.md`. For other agents, add one line to `AGENTS.md`:
"Before any UI work, read `DESIGN.md` and follow it."

The CLI does not replace an existing file that differs: it asks, and without a terminal
it keeps your file and exits with code 0. Pass `--overwrite` to update the files to a new
release.

### Adopt the design system in an existing project

For a Vite or Next.js app with Tailwind 4, such as one that has hand-rolled components:

1. Pick the release tag, for example `v1.2.0`, from
   [tags](https://github.com/PatrykPodworski/design-system/tags). Use it in every
   command below and write it in the project's `CLAUDE.md` or `AGENTS.md`, for example
   "Design system: `PatrykPodworski/design-system`, tag `v1.2.0`".
2. Set up shadcn: `pnpm dlx shadcn@latest init --preset b6Fmg2gT4 --pointer`. It writes
   `components.json`, `lib/utils.ts` and the theme into the main CSS file. Commit, then
   check the CSS diff against your own tokens.
3. Add the theme and the rules:

   ```bash
   pnpm dlx shadcn@latest add --yes PatrykPodworski/design-system/starter#v1.2.0
   ```

4. Remove any older pointer to the design rules from `CLAUDE.md` or `AGENTS.md` (a path
   on someone's machine, a submodule).
5. Add the components the app needs, replacing one hand-rolled component at a time:

   ```bash
   pnpm dlx shadcn@latest add --yes PatrykPodworski/design-system/button#v1.2.0 PatrykPodworski/design-system/dialog#v1.2.0
   ```

6. To upgrade, commit your CSS and follow the "Upgrade from" sections below that match your
   old tag, such as [Upgrade from v0.7.0 or older](#upgrade-from-v070-or-older). Then run
   the same `add` commands with the new tag and `--overwrite`, review the diff, and update
   the tag in `CLAUDE.md` or `AGENTS.md`.

### Pin a version

Add a release tag to the address to install that version:

```bash
pnpm dlx shadcn@latest add --yes PatrykPodworski/design-system/sidebar#v1.2.0
```

The item and every registry dependency it pulls in (for `sidebar`: `button`, `sheet`,
`use-mobile` and the rest) come from the same tag. Releases are listed under
[tags](https://github.com/PatrykPodworski/design-system/tags).

Only release tags pin dependencies. With a branch or a commit SHA
(`sidebar#<sha>`), the CLI installs the named item at that ref but its dependencies from
`main`. Without a ref, everything comes from `main`.

### Dark mode

Each color token holds its light and dark value in one `light-dark()`, and
`color-scheme` on `<html>` picks one. Without a stored choice the page follows the system
setting, even before any script runs. To choose a theme, set `data-theme="light"` or
`data-theme="dark"` on `<html>`. `dark:` utilities match only `data-theme="dark"`, so set
the attribute before first paint, also when the app follows the system setting. With
`next-themes`, pass `attribute="data-theme"`.

To give one part of a page its own theme, set `data-theme` on that element too.
[DESIGN.md](DESIGN.md) (Colors) has the rules. If your project changes a token in its own
`:root` rule, change it for `[data-theme="light"]` and `[data-theme="dark"]` too, or that
part gets the value of the theme.

### Upgrade from v0.7.0 or older

Up to v0.7.0, installing the theme again added second copies of some rules and kept the old
ones. Now a second install changes nothing. The CLI cannot remove the old rules, so delete
them once from the main CSS file (`tailwind.css` in `components.json`), before you add the
theme with the new tag and `--overwrite`:

1. Every `@utility deep { ... }` block. If it stays, its colors win over the new ones.
2. Every rule with `.deep [data-slot="badge"]` in a top-level `@media screen`. Keep your own
   rules in that block, and delete the block if it is empty.
3. In `@layer base`, the rules for `code, pre, samp`, and every copy but one of the rule for
   `button:not(:disabled), [role="button"]:not(:disabled)`.

After you add the theme, keep only the last `@custom-variant dark` line. Do not delete these
lines before: when there is none, the CLI writes the old one for a `.dark` class again.

If a later release renames or drops a rule or a token, the old one stays in the file too. The
upgrade steps of that release then say what to delete.

### Upgrade from violet and the deep rose

Releases up to v0.6.0 had a violet ink, violet chart colors and a very dark rose behind page
headers. The theme now has navy for the ink and the headers, neutral grays, and the tones
`pink`, `mint` and `yellow`. [ADR 0006](docs/adr/0006-navy-ink-and-three-tones.md) says why.
To upgrade a project:

1. Add the theme and every component the project uses with the new tag and `--overwrite`.
   `badge` has the new variants `pink`, `mint` and `yellow`.
2. A split chart now uses `chart-3`, `chart-2`, `chart-4`, `chart-5`, in this order.
   `chart-1` marks only the part that the text is about.
3. Replace violet and rose values that the project wrote by hand (`oklch(… 285)`,
   `oklch(0.3 0.12 0)`), for example in a favicon or a `theme-color` meta tag.

### Upgrade from IBM Plex Mono

Releases up to v0.6.0 had IBM Plex Mono as the code font. The theme now installs Lilex,
which is based on it and has ligatures.
[ADR 0005](docs/adr/0005-lilex-with-ligatures.md) says why. To upgrade a project:

1. Add the theme with the new tag and `--overwrite`. The CLI installs `font-lilex` and sets
   `--font-mono`.
2. Delete the `@import` line of `@fontsource/ibm-plex-mono` from the main CSS file, and
   remove the package from `package.json`. The CLI cannot remove them.

### Upgrade from the light behind the page

Commits between v0.5.0 and v0.6.0 had a `backlight` item and a lighter rose with dark
text. To upgrade a project that pins one of them:

1. Add the theme and every component the project uses with the new tag and `--overwrite`.
   The main color now has white text, and its hover fill is darker, not lighter.
2. Delete `backlight.tsx` and its use. From the main CSS file delete `--backlight-1`,
   `--backlight-2`, `@utility backlight-pink` and `@utility backlight-violet`. The CLI
   cannot remove them.
3. Put the title of each page in a `page-header`, and replace a floating top bar with
   `page-bar`.

### Upgrade from Onest and yellow

Older releases had a yellow main color, solid surfaces, and the Onest and Cutive fonts.
The theme now has a dark rose main color, a navy ink, glass surfaces, a deep color for page
headers, and Nunito. [ADR 0002](docs/adr/0002-soft-pink-glass-and-nunito.md),
[ADR 0003](docs/adr/0003-rose-and-a-quieter-ink.md) and
[ADR 0004](docs/adr/0004-deep-page-header.md) say why. To upgrade a project:

1. Add the theme and every component the project uses with the new tag and `--overwrite`.
   Do both in one step: the new components use utilities that only the new theme has
   (`glass`, `glass-floating`, `bg-success-subtle`).
2. From the main CSS file delete the `@import` lines of `@fontsource-variable/onest` and
   `@fontsource/cutive`, `--font-serif` and `--shadow-popover`. Remove both packages from
   `package.json`. The CLI cannot remove them.
3. Replace `font-serif` with `font-semibold`, `font-medium` with `font-semibold` or
   nothing, and `shadow-popover` with `glass-floating`.
4. Remove borders, rings and shadows that the project adds to cards and tables. Glass has
   its own edge.
5. `muted`, `secondary`, `accent` and `border` are transparent now. Where a fill must hide
   what is under it, such as a sticky table header, use `card` or `glass-floating`.
6. Put the title of each page in a `page-header`, as [DESIGN.md](DESIGN.md) says.

### Upgrade from the `.dark` class

Older releases switched dark mode with a `.dark` class. The theme no longer uses that
class. To upgrade a project:

1. Add the theme with the new tag and `--overwrite`. The CLI writes the `light-dark()`
   tokens, the `color-scheme` rules and a second `@custom-variant dark` that replaces
   the first.
2. Delete the `.dark { ... }` block and the `@custom-variant dark (&:is(.dark *));` line
   from the main CSS file. The CLI cannot remove them.
3. Set `data-theme` on `<html>` where the app toggled the `.dark` class. With
   `next-themes`, change `attribute="class"` to `attribute="data-theme"`.
4. Replace `.dark` selectors in the project's own CSS with `[data-theme="dark"]`.

### Upgrade from Inter

Older releases installed Inter through the `font-inter` item. The theme now installs
Nunito and Lilex instead. To upgrade a project:

1. Add the theme with the new tag and `--overwrite`. The CLI installs `font-nunito` and
   `font-lilex` and sets `--font-sans` and `--font-mono`.
2. Delete the `@import "@fontsource-variable/inter";` line from the main CSS file, and
   remove `@fontsource-variable/inter` from `package.json`.
3. Update the components with the new tag and `--overwrite`. They use the `glass` and
   `bg-overlay` utilities, which the new theme defines.
4. Check screens with dense text, because line breaks can change.

## Repository layout

```
registry.json             # registry items, generated from packages/ui and the docs
DESIGN.md                 # design rules, shipped as the design-doc item
registry/rules/           # agent rules, shipped as the design-rules item
scripts/
  generate-registry.mjs   # writes registry.json; --check fails when it is stale
  release.mjs             # tags a release with dependencies pinned to the tag
packages/
  ui/                     # @workspace/ui: the design system
    src/styles/globals.css    # the one theme, imported by every app
    src/components/ui/        # shadcn components
    src/hooks/, src/lib/
  showcase/               # @workspace/showcase: the component page every app renders
apps/
  vite/                   # React + Vite
  next/                   # Next.js App Router
  astro/                  # Astro + @astrojs/react
```

Apps import components as `@workspace/ui/components/<name>` and the theme as
`@workspace/ui/globals.css`. Inside `packages/ui`, files import each other with `#/...`
package imports (`#/components/ui/button`). The shadcn CLI rewrites those to the
consumer's aliases on install, which `@workspace/ui/...` imports would not get.

## Develop

Requirements: Node.js 22.23 or later, pnpm 10.

```bash
pnpm install
pnpm dev          # all three apps
pnpm build        # build all three apps
pnpm lint
pnpm typecheck
```

Run one app:

| App   | Command                       | URL                   |
| ----- | ----------------------------- | --------------------- |
| Vite  | `pnpm --filter vite-app dev`  | http://localhost:5173 |
| Next  | `pnpm --filter next-app dev`  | http://localhost:3000 |
| Astro | `pnpm --filter astro-app dev` | http://localhost:4321 |

Press `d` in any app to toggle dark mode.

Each app also has review pages at `#/review` (for example
http://localhost:5173/#/review). One page shows one component: all its variants in light
and in dark side by side, at least two examples of the component in use, and a decision
(keep, rework or drop) with remarks. The decisions stay in the browser. The first page
lists them and copies them as text. There are also three sample pages built from the
components: a landing page, a blog post and a report that prints on A4. A new component
gets a demo in `packages/showcase/src/review/demos/`, two compositions in
`packages/showcase/src/review/compositions/` and an entry in `review-entries.ts`; the
showcase and the review pages both read that list.

### Add or update a component

Run the CLI from `packages/ui`, then regenerate the registry:

```bash
cd packages/ui
pnpm exec shadcn add <component>
cd ../..
pnpm registry:generate
```

Run it from `packages/ui`, not from an app: the CLI applies the `rsc` setting of the
folder it runs in, and from the Vite or Astro app it strips `"use client"` from the
shared files, which the Next app and Next consumers need.

`DESIGN.md` and `registry/rules/design-system.md` are edited directly. `registry.json`
only names their paths, so a text change needs no regeneration; the next release ships it.

`pnpm registry:check` fails when `registry.json` does not match `packages/ui` and the
document items.
`pnpm registry:build` writes the item JSON files to `public/r/` (not committed) for
testing the registry from a local URL.

### Cut a release

On `main`, `registry.json` lists dependencies without a ref. A release tag points to a
commit on top of `main` that pins them to the tag; a commit cannot contain its own SHA,
so the tag is the ref.

```bash
pnpm release v1.2.0          # tags origin/main; pass a second argument to tag another commit
git push origin v1.2.0
```

`pnpm release` fetches `origin`, regenerates `registry.json` with `--ref v1.2.0` in a
temporary worktree, commits it and creates the annotated tag locally. It does not touch
your checkout or push anything. The release commit is on no branch; the tag keeps it.

CI runs on every pushed `v*` tag and checks that the tag's `registry.json` pins its
dependencies to that tag (`pnpm registry:check --ref <tag>`), then lints, type-checks and
builds. To undo a release before anyone uses it, delete the tag:
`git push origin :refs/tags/v1.2.0 && git tag -d v1.2.0`.

## Credits

Built on [shadcn/ui](https://ui.shadcn.com) by shadcn, used under the MIT License.

## License

[MIT](LICENSE)

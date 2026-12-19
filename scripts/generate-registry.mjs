// Generates registry.json from packages/ui so the registry always matches the source.
// Usage: node scripts/generate-registry.mjs [--check] [--ref <ref>]
//   --check      exit 1 when registry.json is out of date instead of writing it.
//   --ref <ref>  pin every registryDependency to <ref> (a release tag). The shadcn CLI
//                resolves a dependency without a ref from the default branch, even when
//                the item that depends on it was installed at a ref.

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { basename, extname, join } from "node:path"

const REPO = "PatrykPodworski/design-system"
const UI = "packages/ui"
const SRC = `${UI}/src`
const OUTPUT = "registry.json"

const uiPackage = JSON.parse(readFileSync(`${UI}/package.json`, "utf8"))
const versions = { ...uiPackage.dependencies, ...uiPackage.devDependencies }

// Provided by every React project; never listed as item dependencies.
const IMPLICIT_PACKAGES = new Set(["react", "react-dom"])

// lib/utils is written by `shadcn init` in every consumer project.
const SKIPPED_FILES = new Set(["lib/utils.ts"])

// `target` placeholders resolve to the consumer's components.json aliases.
const FOLDERS = [
  { dir: "components/ui", type: "registry:ui", target: "@ui" },
  { dir: "hooks", type: "registry:hook", target: "@hooks" },
  { dir: "lib", type: "registry:lib", target: "@lib" },
]

const refIndex = process.argv.indexOf("--ref")
const ref = refIndex === -1 ? undefined : process.argv[refIndex + 1]
if (refIndex !== -1 && !/^[\w.][\w./-]*$/.test(ref ?? "")) {
  console.error(`Invalid --ref "${ref ?? ""}". Pass a tag such as v1.2.0.`)
  process.exit(1)
}

const address = (name) => `${REPO}/${name}${ref ? `#${ref}` : ""}`

function packageName(specifier) {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
}

function readImports(source) {
  const pattern = /(?:from\s+|import\s*\(\s*|import\s+)"([^"]+)"/g
  return [...source.matchAll(pattern)].map((match) => match[1])
}

function buildItem(dir, file, type, target) {
  const path = `${SRC}/${dir}/${file}`
  const name = basename(file, extname(file))
  const dependencies = new Set()
  const registryDependencies = new Set()

  for (const specifier of readImports(readFileSync(path, "utf8"))) {
    // `#/...` imports are rewritten by the shadcn CLI to the consumer's aliases.
    if (specifier.startsWith("#/")) {
      if (specifier !== "#/lib/utils") {
        registryDependencies.add(address(specifier.split("/").pop()))
      }
      continue
    }
    if (specifier.startsWith(".") || specifier.startsWith("@workspace/")) {
      throw new Error(
        `${path}: "${specifier}" is not rewritten on install; import it with "#/..."`
      )
    }
    const pkg = packageName(specifier)
    if (IMPLICIT_PACKAGES.has(pkg)) continue
    const version = versions[pkg]
    if (!version) {
      throw new Error(`${path}: "${pkg}" is missing from ${UI}/package.json`)
    }
    // Pin only exact versions; ranges are left to the consumer's lockfile.
    dependencies.add(/^\d/.test(version) ? `${pkg}@${version}` : pkg)
  }

  return {
    name,
    type,
    ...(dependencies.size && { dependencies: [...dependencies].sort() }),
    ...(registryDependencies.size && {
      registryDependencies: [...registryDependencies].sort(),
    }),
    files: [{ path, type, target: `${target}/${file}` }],
  }
}

// Reads the declarations inside `selector { ... }` in globals.css, keyed by property.
function readBlock(css, selector) {
  const start = css.indexOf(`${selector} {`)
  if (start === -1)
    throw new Error(`globals.css: "${selector}" block not found`)
  const body = css.slice(start, css.indexOf("}", start))
  return Object.fromEntries(
    [...body.matchAll(/([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()])
  )
}

// Splits a selector list at its commas, not at the ones inside parentheses.
function splitSelectors(list) {
  const selectors = [""]
  let depth = 0
  for (const char of list) {
    if (char === "(") depth += 1
    if (char === ")") depth -= 1
    if (char === "," && depth === 0) selectors.push("")
    else selectors[selectors.length - 1] += char
  }
  return selectors.map((selector) => selector.trim())
}

// Reads a nested rule (`@media`, `@utility`, `@keyframes`) as the object the CLI expects:
// declarations by property, inner rules by selector. A selector list becomes one rule for
// each selector.
function readRule(css, start) {
  const rule = {}
  let position = css.indexOf("{", start) + 1
  for (;;) {
    const rest = css.slice(position)
    const token = /^\s*(?:(\})|([^{};]+)([{;]))/.exec(rest)
    if (!token) throw new Error("globals.css: a rule does not end")
    position += token[0].length
    if (token[1]) return { rule, end: position }
    const text = token[2].trim().replace(/\s+/g, " ")
    if (token[3] === ";" && text.startsWith("@")) {
      rule[text] = {}
    } else if (token[3] === ";") {
      const colon = text.indexOf(":")
      rule[text.slice(0, colon)] = text.slice(colon + 1).trim()
    } else {
      const inner = readRule(css, position - 1)
      const names = text.startsWith("@") ? [text] : splitSelectors(text)
      for (const name of names) rule[name] = { ...rule[name], ...inner.rule }
      position = inner.end
    }
  }
}

// The at-rules of the look: print and accessibility settings, glass, the deep color.
function readAtRules(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "")
  const headers = css.matchAll(
    /^(@(?:media|utility|keyframes|layer components)\b[^{]*?)\s*\{/gm
  )
  return Object.fromEntries(
    [...headers].map((match) => [match[1], readRule(css, match.index).rule])
  )
}

// The shadcn CLI replaces a rule on the next install only when it finds the same rule in
// the consumer's CSS file. It never finds an at-rule inside a `@utility`. It compares the
// text of selectors, and formatters put each selector of a list on its own line.
function assertReplaceable(rules, parent = "") {
  for (const [name, rule] of Object.entries(rules)) {
    if (typeof rule !== "object") continue
    if (parent.startsWith("@utility") && name.startsWith("@")) {
      throw new Error(
        `theme: the CLI duplicates "${name}" inside "${parent}"; use a class in "@layer components"`
      )
    }
    if (!name.startsWith("@") && name.includes(",")) {
      throw new Error(
        `theme: the CLI duplicates the selector list "${name}"; write one rule for each selector`
      )
    }
    assertReplaceable(rule, name)
  }
}

// The base rules that `shadcn init --pointer` writes. The theme does not repeat them.
const INIT_BASE_RULES = {
  "*": { "@apply border-border outline-ring/50": {} },
  body: { "@apply bg-background text-foreground": {} },
  "button:not(:disabled)": { cursor: "pointer" },
  '[role="button"]:not(:disabled)': { cursor: "pointer" },
}

// The rules of `@layer base`, one for each selector, see `assertReplaceable`.
function readBaseRules(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "")
  const start = css.indexOf("@layer base {")
  if (start === -1) throw new Error("globals.css: `@layer base` not found")
  return Object.fromEntries(
    Object.entries(readRule(css, start).rule).filter(
      ([selector, rule]) =>
        JSON.stringify(rule) !== JSON.stringify(INIT_BASE_RULES[selector])
    )
  )
}

// Color mappings that `shadcn init` does not create.
const OWN_COLORS = new Set([
  "--color-link",
  "--color-mark",
  "--color-deep",
  "--color-overlay",
  "--color-destructive-foreground",
  "--color-destructive-subtle",
  ...["success", "warning", "info"].flatMap((name) =>
    ["", "-foreground", "-subtle"].map((suffix) => `--color-${name}${suffix}`)
  ),
  ...["pink", "mint", "yellow"].flatMap((name) =>
    ["", "-foreground"].map((suffix) => `--color-${name}${suffix}`)
  ),
])

function buildTheme() {
  const css = readFileSync(`${SRC}/styles/globals.css`, "utf8")
  // `color-*` mappings are created by `shadcn init`, so the theme item does not
  // repeat them. The theme ships the ones in `OWN_COLORS`.
  // Font variables come from the font items.
  const fontVariables = fonts.map(({ font }) => font.variable)
  const theme = Object.fromEntries(
    Object.entries(readBlock(css, "@theme inline"))
      .filter(
        ([key]) =>
          (OWN_COLORS.has(key) || !key.startsWith("--color-")) &&
          !fontVariables.includes(key)
      )
      .map(([key, value]) => [key.slice(2), value])
  )
  // The `light` and `dark` keys of `cssVars` make the CLI write a second token block
  // for a dark class, so the `light-dark()` tokens ship as plain rules. The CLI cannot
  // remove the class-based dark variant that `shadcn init` writes; a later
  // `@custom-variant dark` replaces it.
  const darkVariant = css.match(/@custom-variant dark [^;]+/)?.[0]
  if (!darkVariant)
    throw new Error("globals.css: `@custom-variant dark` not found")
  const tokenSelectors = css.match(/^:root,[^{]*(?= \{)/m)?.[0]
  if (!tokenSelectors)
    throw new Error("globals.css: the `:root, …` token rule not found")
  const tokens = readBlock(css, tokenSelectors)
  const themeSelectors = ['[data-theme="light"]', '[data-theme="dark"]']

  const item = {
    name: "theme",
    type: "registry:theme",
    title: "Theme",
    description: "Color, radius, glass and font tokens of the design system.",
    registryDependencies: fonts.map(({ name }) => address(name)),
    cssVars: { theme },
    css: {
      [darkVariant]: {},
      ...Object.fromEntries(
        splitSelectors(tokenSelectors).map((selector) => [selector, tokens])
      ),
      ...Object.fromEntries(
        themeSelectors.map((selector) => [selector, readBlock(css, selector)])
      ),
      ...readAtRules(css),
      "@layer base": readBaseRules(css),
    },
  }
  assertReplaceable(item.css)
  return item
}

// Every font variable the theme defines comes from one of these items.
const fonts = [
  {
    name: "font-nunito",
    type: "registry:font",
    title: "Nunito",
    description: "Nunito as the sans-serif font for all text.",
    font: {
      family: "'Nunito Variable', sans-serif",
      provider: "google",
      import: "Nunito",
      variable: "--font-sans",
      subsets: ["latin", "latin-ext"],
      dependency: "@fontsource-variable/nunito",
    },
  },
  {
    name: "font-lilex",
    type: "registry:font",
    title: "Lilex",
    description:
      "Lilex as the monospace font for code and paths, with coding ligatures.",
    font: {
      family: "'Lilex Variable', monospace",
      provider: "google",
      import: "Lilex",
      variable: "--font-mono",
      subsets: ["latin", "latin-ext"],
      dependency: "@fontsource-variable/lilex",
      // Without a selector the CLI rewrites the consumer's `html { @apply font-sans }`
      // to the font installed last. An empty selector adds no base rule, so Nunito stays
      // the default and Lilex applies only through `font-mono`.
      selector: "",
    },
  },
]

// Documents copied into the consumer's project. `~/` is the consumer's project root.
function buildFile({ name, title, description, path, target, dependsOn = [] }) {
  if (!existsSync(path)) throw new Error(`${name}: "${path}" does not exist`)
  return {
    name,
    type: "registry:file",
    title,
    description,
    ...(dependsOn.length && { registryDependencies: dependsOn.map(address) }),
    files: [{ path, type: "registry:file", target }],
  }
}

const documents = [
  buildFile({
    name: "design-doc",
    title: "Design rules",
    description:
      "DESIGN.md: the rules for building UI with this design system.",
    path: "DESIGN.md",
    target: "~/DESIGN.md",
  }),
  buildFile({
    name: "design-rules",
    title: "Agent rules",
    description:
      "A Claude Code rule (.claude/rules/design-system.md) that points agents to DESIGN.md, which it installs too.",
    path: "registry/rules/design-system.md",
    target: "~/.claude/rules/design-system.md",
    dependsOn: ["design-doc"],
  }),
]

const starter = {
  name: "starter",
  type: "registry:item",
  title: "Starter",
  description:
    "The theme, DESIGN.md and the agent rule in one install. Add components separately.",
  registryDependencies: ["theme", "design-rules"].map(address),
}

const items = [buildTheme(), ...fonts, ...documents, starter]
for (const { dir, type, target } of FOLDERS) {
  const files = readdirSync(join(SRC, dir))
    .filter((file) => /\.tsx?$/.test(file))
    .filter((file) => !SKIPPED_FILES.has(`${dir}/${file}`))
    .sort()
  for (const file of files) items.push(buildItem(dir, file, type, target))
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "design-system",
  homepage: `https://github.com/${REPO}`,
  items,
}

const output = JSON.stringify(registry, null, 2) + "\n"

if (process.argv.includes("--check")) {
  let current = ""
  try {
    current = readFileSync(OUTPUT, "utf8")
  } catch {}
  if (current !== output) {
    console.error(`${OUTPUT} is out of date. Run: pnpm registry:generate`)
    process.exit(1)
  }
  console.log(`${OUTPUT} is up to date (${items.length} items).`)
} else {
  writeFileSync(OUTPUT, output)
  console.log(`Wrote ${OUTPUT} (${items.length} items).`)
}

import type * as React from "react"

import { Text } from "@workspace/ui/components/typography"

const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
]

type ThemePairProps = {
  children: React.ReactNode
}

/** Shows the same content twice: in the light theme and in the dark theme, side by side. */
export function ThemePair({ children }: ThemePairProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,30rem),1fr))] gap-4">
      {THEMES.map(({ id, label }) => (
        <section
          key={id}
          data-theme={id}
          aria-label={`${label} theme`}
          className="flex min-w-0 flex-col gap-10 rounded-2xl border bg-background p-6 text-foreground"
        >
          <Text variant="caption">{label}</Text>
          {children}
        </section>
      ))}
    </div>
  )
}

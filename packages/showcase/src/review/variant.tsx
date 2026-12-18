import * as React from "react"

import { Heading, Text } from "@workspace/ui/components/typography"

type VariantProps = {
  title: string
  note?: string
  children: React.ReactNode
}

/** One variant or state of a component, with its name above it. */
export function Variant({ title, note, children }: VariantProps) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <Heading level={4}>{title}</Heading>
        {note && <Text variant="muted">{note}</Text>}
      </div>
      <div className="flex min-w-0 flex-wrap items-start gap-4">{children}</div>
    </section>
  )
}

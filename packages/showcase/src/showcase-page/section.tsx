import type * as React from "react"

type SectionProps = {
  title: string
  children: React.ReactNode
}

/** One titled group of examples on the showcase page. */
export function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </section>
  )
}

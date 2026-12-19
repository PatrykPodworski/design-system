"use client"

import { Badge } from "@workspace/ui/components/badge"
import { Heading, Link, Text } from "@workspace/ui/components/typography"

import { DecisionSummary } from "./decision-summary"
import { DECISION_TONES, DECISIONS } from "./decisions"
import { componentEntries, pageEntries, tokenEntries } from "./review-entries"
import { useVerdicts } from "./use-verdicts"

const entries = [...componentEntries, ...tokenEntries]

/** The start page of the review: every entry with its decision, and the sample pages. */
export function ReviewIndex() {
  const { verdicts } = useVerdicts()
  const decided = entries.filter(({ id }) => verdicts[id]?.decision).length

  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-12">
      <div className="flex max-w-reading flex-col gap-3">
        <Heading level={1}>Review the new components</Heading>
        <Text variant="lead">
          Each component has one page: all its variants in the light and the
          dark theme, two examples of use, and your decision.
        </Text>
      </div>
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <Heading>Components and tokens</Heading>
          <Text variant="muted" className="tabular-nums">
            {decided} of {entries.length} decided
          </Text>
        </div>
        <ul className="flex glass flex-col rounded-2xl">
          {entries.map(({ id, title, job }) => {
            const verdict = verdicts[id]
            const decision = DECISIONS.find(
              ({ value }) => value === verdict?.decision
            )
            return (
              <li
                key={id}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-3.5 not-first:border-t"
              >
                <Link
                  href={`#/review/${id}`}
                  className="basis-40 font-semibold"
                >
                  {title}
                </Link>
                <Text variant="muted" className="flex-1 basis-64">
                  {verdict?.remarks || job}
                </Text>
                {decision ? (
                  <Badge variant={DECISION_TONES[decision.value]}>
                    {decision.label}
                  </Badge>
                ) : (
                  <Badge variant="outline">Not decided</Badge>
                )}
              </li>
            )
          })}
        </ul>
      </section>
      <DecisionSummary entries={entries} />
      <section className="flex flex-col gap-4">
        <Heading>The components inside a page</Heading>
        <ul className="flex glass flex-col rounded-2xl">
          {pageEntries.map(({ id, title, job }) => (
            <li
              key={id}
              className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-3.5 not-first:border-t"
            >
              <Link
                href={`#/review/pages/${id}`}
                className="basis-40 font-semibold"
              >
                {title}
              </Link>
              <Text variant="muted" className="flex-1 basis-64">
                {job}
              </Text>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

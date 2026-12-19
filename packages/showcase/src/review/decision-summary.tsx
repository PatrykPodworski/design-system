"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import { Textarea } from "@workspace/ui/components/textarea"
import { Heading, Text } from "@workspace/ui/components/typography"

import { DECISIONS } from "./decisions"
import { type ReviewEntry } from "./review-entries"
import { useVerdicts, type Verdicts } from "./use-verdicts"

type DecisionSummaryProps = {
  entries: ReviewEntry[]
}

function summarize(entries: ReviewEntry[], verdicts: Verdicts) {
  return entries
    .map(({ id, title }) => {
      const verdict = verdicts[id]
      const decision = DECISIONS.find(
        ({ value }) => value === verdict?.decision
      )
      const remarks = verdict?.remarks?.trim()
      return `- ${title} (${id}): ${decision?.label ?? "not decided"}${remarks ? `. ${remarks}` : ""}`
    })
    .join("\n")
}

/** All decisions as text, to copy and hand over. */
export function DecisionSummary({ entries }: DecisionSummaryProps) {
  const { verdicts } = useVerdicts()
  const [copied, setCopied] = React.useState(false)
  const summary = summarize(entries, verdicts)

  function copy() {
    navigator.clipboard.writeText(summary).then(
      () => setCopied(true),
      () => setCopied(false)
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex flex-col gap-1">
          <Heading>Your decisions as text</Heading>
          <Text variant="muted">
            The decisions stay in this browser. Copy them to hand them over.
          </Text>
        </div>
        <Button variant="outline" onClick={copy}>
          {copied ? "Copied" : "Copy the decisions"}
        </Button>
      </div>
      <Textarea
        readOnly
        aria-label="Your decisions as text"
        className="font-mono"
        value={summary}
        onFocus={(event) => event.target.select()}
      />
    </section>
  )
}

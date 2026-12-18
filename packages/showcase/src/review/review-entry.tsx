"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/toggle-group"
import { Heading, InlineCode, Text } from "@workspace/ui/components/typography"

import { type ReviewEntry } from "./review-entries"

type ReviewEntryViewProps = {
  entry: ReviewEntry
  previous: ReviewEntry | undefined
  next: ReviewEntry | undefined
}

/** One component on its own: every variant, on the page color or on the deep color. */
export function ReviewEntryView({
  entry,
  previous,
  next,
}: ReviewEntryViewProps) {
  const [surface, setSurface] = React.useState("page")
  const { Demo } = entry

  return (
    <div className="flex min-w-0 flex-col gap-10">
      <div className="flex flex-col gap-4">
        <div className="flex max-w-reading flex-col gap-3">
          <Heading level={1}>{entry.title}</Heading>
          <Text variant="lead">{entry.job}</Text>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <InlineCode>{entry.id}</InlineCode>
          <ToggleGroup
            aria-label="Surface"
            variant="outline"
            size="sm"
            value={[surface]}
            onValueChange={([value]) => value && setSurface(value)}
          >
            <ToggleGroupItem value="page">On the page</ToggleGroupItem>
            <ToggleGroupItem value="deep">On the deep color</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      <div
        key={entry.id}
        className={
          surface === "deep"
            ? "flex flex-col gap-10 rounded-2xl deep p-6"
            : "flex flex-col gap-10"
        }
      >
        <Demo />
      </div>
      <div className="pbs-6 flex flex-wrap justify-between gap-3 border-t">
        {previous ? (
          <a
            href={`#/review/${previous.id}`}
            className={buttonVariants({ variant: "outline" })}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            {previous.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a
            href={`#/review/${next.id}`}
            className={buttonVariants({ variant: "outline" })}
          >
            {next.title}
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        )}
      </div>
    </div>
  )
}

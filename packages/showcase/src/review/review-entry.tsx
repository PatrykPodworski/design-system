import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Heading, InlineCode, Text } from "@workspace/ui/components/typography"

import { DecisionBar } from "./decision-bar"
import { type ReviewEntry } from "./review-entries"
import { ThemePair } from "./theme-pair"
import { Variant } from "./variant"
import { ButtonLink } from "../button-link"

type ReviewEntryViewProps = {
  entry: ReviewEntry
  previous: ReviewEntry | undefined
  next: ReviewEntry | undefined
}

/** One component on its own page: every variant and its compositions, in both themes. */
export function ReviewEntryView({
  entry,
  previous,
  next,
}: ReviewEntryViewProps) {
  const { Demo, compositions } = entry

  return (
    <div key={entry.id} className="flex min-w-0 flex-col gap-12">
      <div className="flex max-w-reading flex-col items-start gap-3">
        <Heading level={1}>{entry.title}</Heading>
        <Text variant="lead">{entry.job}</Text>
        <InlineCode>{entry.id}</InlineCode>
      </div>
      <DecisionBar
        entryId={entry.id}
        title={entry.title}
        next={
          next
            ? { href: `#/review/${next.id}`, title: next.title }
            : { href: "#/review", title: "all decisions" }
        }
      />
      <section className="flex flex-col gap-4">
        <Heading>Variants</Heading>
        <ThemePair>
          <Demo />
        </ThemePair>
      </section>
      {compositions.length > 0 && (
        <section className="flex flex-col gap-4">
          <Heading>In use</Heading>
          <ThemePair>
            {compositions.map(({ title, note, Example }) => (
              <Variant key={title} title={title} note={note}>
                <Example />
              </Variant>
            ))}
          </ThemePair>
        </section>
      )}
      <div className="pbs-6 flex flex-wrap justify-between gap-3 border-t">
        {previous ? (
          <ButtonLink href={`#/review/${previous.id}`} variant="outline">
            <ArrowLeftIcon data-icon="inline-start" />
            {previous.title}
          </ButtonLink>
        ) : (
          <span />
        )}
        {next && (
          <ButtonLink href={`#/review/${next.id}`} variant="outline">
            {next.title}
            <ArrowRightIcon data-icon="inline-end" />
          </ButtonLink>
        )}
      </div>
    </div>
  )
}

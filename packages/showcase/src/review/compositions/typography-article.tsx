import { Badge } from "@workspace/ui/components/badge"
import {
  Blockquote,
  Heading,
  InlineCode,
  Link,
  Mark,
  Text,
} from "@workspace/ui/components/typography"

/** The opening of an article: kind, title, lead, byline and the first paragraphs. */
export function TypographyArticle() {
  return (
    <article className="flex w-full flex-col items-start gap-4">
      <Badge variant="mint">Guide</Badge>
      <Heading level={1}>How to remember a new word for good</Heading>
      <Text variant="lead">
        You forget most new words in a day. Three short repeats change that.
      </Text>
      <Text variant="muted">Lucía Ortega · 18 December 2026 · 4 minutes</Text>
      <Text>
        Read the word, say it aloud, then use it in one sentence of your own.{" "}
        <Mark>Repeat it after one day, three days and one week.</Mark> The{" "}
        <Link href="#/review/typography">study on spaced repeats</Link> shows
        the numbers.
      </Text>
      <Blockquote>A word you used once is a word you keep.</Blockquote>
      <Text>
        In the app, type <InlineCode>/repeat</InlineCode> to see the words that
        are due today.
      </Text>
    </article>
  )
}

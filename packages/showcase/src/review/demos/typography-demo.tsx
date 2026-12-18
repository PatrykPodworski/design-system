import {
  Blockquote,
  Heading,
  InlineCode,
  Link,
  List,
  ListItem,
  Mark,
  Prose,
  Text,
} from "@workspace/ui/components/typography"

import { Variant } from "../variant"

export function TypographyDemo() {
  return (
    <>
      <Variant title="Heading, level 1 to 4">
        <div className="flex flex-col gap-3">
          <Heading level={1}>Learn Spanish in 15 minutes a day</Heading>
          <Heading level={2}>What you learn in week one</Heading>
          <Heading level={3}>Greetings and names</Heading>
          <Heading level={4}>Words for this lesson</Heading>
        </div>
      </Variant>
      <Variant title="Text: lead, body, small, muted, caption">
        <div className="flex max-w-reading flex-col gap-3">
          <Text variant="lead">
            A lead opens a page. It says in one or two sentences what the page
            is about.
          </Text>
          <Text>
            Body text is for everything a person reads from start to end. A line
            holds about 70 characters, so the eye finds the next line without
            effort.
          </Text>
          <Text variant="small">
            Small text is for dense places such as a card or a table cell.
          </Text>
          <Text variant="muted">
            Muted text gives a detail that helps but is not needed.
          </Text>
          <Text variant="caption">Caption: updated on 18 December 2026</Text>
        </div>
      </Variant>
      <Variant title="Link, inline code and mark">
        <Text className="max-w-reading">
          Install the theme with <InlineCode>shadcn add</InlineCode>, then read{" "}
          <Link href="#/review/typography">the design rules</Link>. A search
          result shows <Mark>the words that match</Mark> with a mark.
        </Text>
      </Variant>
      <Variant title="Blockquote">
        <Blockquote className="max-w-reading">
          Say what the thing does, in plain words.
        </Blockquote>
      </Variant>
      <Variant title="List: bullets and numbers">
        <List>
          <ListItem>Onest was the first font</ListItem>
          <ListItem>Nunito replaced it in December</ListItem>
          <ListItem>Lilex is the font for code</ListItem>
        </List>
        <List ordered>
          <ListItem>Add the theme</ListItem>
          <ListItem>Add the components you need</ListItem>
          <ListItem>Delete the old dark mode block</ListItem>
        </List>
      </Variant>
      <Variant
        title="Prose"
        note="Plain HTML from Markdown or a CMS, styled by one wrapper."
      >
        <Prose>
          <h2>How the theme picks a color</h2>
          <p>
            Each token holds a light and a dark value in one{" "}
            <code>light-dark()</code>. The page follows the system setting until
            the app sets <code>data-theme</code> on <a href="#/review">html</a>.
          </p>
          <h3>What changes for you</h3>
          <ul>
            <li>
              No <code>dark:</code> overrides for colors
            </li>
            <li>
              One attribute, set <strong>before first paint</strong>
            </li>
          </ul>
          <blockquote>
            The tokens switch, the markup does not change.
          </blockquote>
          <p>
            A build turns the function into a fallback that works{" "}
            <mark>only on the root element</mark>.
          </p>
        </Prose>
      </Variant>
    </>
  )
}

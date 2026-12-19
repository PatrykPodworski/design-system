import { PageBar } from "@workspace/ui/components/page-bar"
import { PageHeader } from "@workspace/ui/components/page-header"
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@workspace/ui/components/stepper"
import { Tag, TagGroup } from "@workspace/ui/components/tag"
import { Heading, Link, Prose, Text } from "@workspace/ui/components/typography"

import { BackLink } from "../back-link"
import { BlogAside } from "./blog-aside"

const steps = [
  {
    title: "Write each color once",
    text: "Put the light and the dark value in one light-dark().",
  },
  {
    title: "Let the system choose",
    text: "Set color-scheme: light dark on the root element.",
  },
  {
    title: "Let the person choose",
    text: "Set data-theme on html before the first paint.",
  },
]

/** A sample blog post, built from the new components. */
export function BlogPost() {
  return (
    <>
      <PageBar>
        <div className="mx-auto flex max-w-page items-center gap-2">
          <BackLink />
          <span className="me-auto font-semibold">Notes</span>
          <Link href="#/review/pages/blog">All posts</Link>
        </div>
      </PageBar>
      <PageHeader>
        <div className="mx-auto flex max-w-page flex-col items-start gap-5">
          <Heading level={1} className="max-w-reading">
            Dark mode without a second set of styles
          </Heading>
          <Text variant="lead" className="max-w-reading">
            How one CSS function replaced a class, a script and 40 overrides in
            our design system.
          </Text>
          <TagGroup aria-label="Topics">
            <li>
              <Tag>CSS</Tag>
            </li>
            <li>
              <Tag>Dark mode</Tag>
            </li>
            <li>
              <Tag>Design tokens</Tag>
            </li>
          </TagGroup>
        </div>
      </PageHeader>
      <main className="px-6 py-12 md:py-16">
        <div className="mx-auto flex max-w-page flex-wrap items-start gap-x-16 gap-y-12">
          <article className="flex flex-999 basis-96 flex-col gap-10">
            <Prose>
              <p>
                For two years our dark mode was a <code>.dark</code> class on
                the page and a second block of tokens under it. It worked, but
                every new color had to be written twice, and a page showed the
                wrong theme for a moment when it loaded.
              </p>
              <h2>One function for both themes</h2>
              <p>
                <code>light-dark()</code> takes two colors and returns the one
                that fits the <code>color-scheme</code> of the element. So a
                token holds both values, and{" "}
                <mark>nothing else has to change</mark> when the theme does. The{" "}
                <a href="#/review/pages/blog">specification</a> has the details.
              </p>
              <blockquote>
                The tokens switch, the markup does not change.
              </blockquote>
              <h2>What we removed</h2>
              <ul>
                <li>The second token block, 46 lines</li>
                <li>
                  Every <code>dark:</code> override for a color
                </li>
                <li>The script that added the class before first paint</li>
              </ul>
              <h2>How to move a project</h2>
              <p>The move takes three steps, and each one works on its own.</p>
            </Prose>
            <Stepper orientation="vertical" className="max-w-reading">
              {steps.map(({ title, text }, index) => (
                <StepperItem key={title}>
                  <StepperIndicator>{index + 1}</StepperIndicator>
                  <StepperContent>
                    <StepperTitle>{title}</StepperTitle>
                    <StepperDescription>{text}</StepperDescription>
                  </StepperContent>
                </StepperItem>
              ))}
            </Stepper>
            <Prose>
              <h2>One thing to know</h2>
              <p>
                Some builds turn the function into a fallback that switches only
                on the root element. So set the theme on <code>html</code>, not
                on a part of the page.
              </p>
            </Prose>
          </article>
          <BlogAside />
        </div>
      </main>
    </>
  )
}

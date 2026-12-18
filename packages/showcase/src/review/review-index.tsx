import { Heading, Link, Text } from "@workspace/ui/components/typography"

import { componentEntries, pageEntries, tokenEntries } from "./review-entries"

const groups = [
  {
    title: "Each component alone, with all its variants",
    links: [...componentEntries, ...tokenEntries].map(({ id, title, job }) => ({
      href: `#/review/${id}`,
      title,
      job,
    })),
  },
  {
    title: "The components inside a page",
    links: pageEntries.map(({ id, title, job }) => ({
      href: `#/review/pages/${id}`,
      title,
      job,
    })),
  },
]

export function ReviewIndex() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex max-w-reading flex-col gap-3">
        <Heading level={1}>Review the new components</Heading>
        <Text variant="lead">
          15 components and 4 token groups from issue #52. Check each one alone,
          then in the three sample pages. Press d to change the theme.
        </Text>
      </div>
      {groups.map(({ title, links }) => (
        <section key={title} className="flex flex-col gap-4">
          <Heading>{title}</Heading>
          <ul className="flex glass flex-col rounded-2xl">
            {links.map(({ href, title: name, job }) => (
              <li
                key={href}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-3.5 not-first:border-t"
              >
                <Link href={href} className="basis-40 font-semibold">
                  {name}
                </Link>
                <Text variant="muted" className="flex-1 basis-64">
                  {job}
                </Text>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

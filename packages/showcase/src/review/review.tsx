"use client"

import * as React from "react"
import {
  NativeSelect,
  NativeSelectOption,
} from "@workspace/ui/components/native-select"
import { Toaster } from "@workspace/ui/components/toast"
import { TooltipProvider } from "@workspace/ui/components/tooltip"
import { Link } from "@workspace/ui/components/typography"

import { componentEntries, pageEntries, tokenEntries } from "./review-entries"
import { ReviewEntryView } from "./review-entry"
import { ReviewIndex } from "./review-index"

type ReviewProps = {
  /** The hash route, such as "/review/tag" or "/review/pages/blog". */
  route: string
}

const entries = [...componentEntries, ...tokenEntries]

const destinations = [
  { href: "/review", title: "Overview" },
  ...entries.map(({ id, title }) => ({ href: `/review/${id}`, title })),
  ...pageEntries.map(({ id, title }) => ({
    href: `/review/pages/${id}`,
    title: `Page: ${title}`,
  })),
]

/** Pages for deciding on the new components: one page for each, and three sample pages. */
export function Review({ route }: ReviewProps) {
  const path = route.replace(/\/$/, "")

  // A hash change keeps the scroll position, so the next page would open in its middle.
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [path])

  const page = pageEntries.find(({ id }) => path === `/review/pages/${id}`)
  const index = entries.findIndex(({ id }) => path === `/review/${id}`)

  if (page) {
    return (
      <TooltipProvider>
        <Toaster>
          <page.Page />
        </Toaster>
      </TooltipProvider>
    )
  }

  return (
    <TooltipProvider>
      <Toaster>
        <div className="mx-auto flex max-w-[110rem] flex-col gap-10 px-6 py-6 md:py-8">
          <nav
            aria-label="Review"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <Link href="#/review" className="font-semibold">
              Review
            </Link>
            <NativeSelect
              aria-label="Review page"
              value={path}
              onChange={(event) => {
                window.location.hash = event.target.value
              }}
            >
              {destinations.map(({ href, title }) => (
                <NativeSelectOption key={href} value={href}>
                  {title}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            <Link href="#/" className="ms-auto text-sm">
              Back to the showcase
            </Link>
          </nav>
          <main className="min-w-0">
            {index === -1 ? (
              <ReviewIndex />
            ) : (
              <ReviewEntryView
                entry={entries[index]}
                previous={entries[index - 1]}
                next={entries[index + 1]}
              />
            )}
          </main>
        </div>
      </Toaster>
    </TooltipProvider>
  )
}

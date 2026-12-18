"use client"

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
import { ReviewNav } from "./review-nav"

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

/** Pages for checking the new components: each one alone, and inside sample pages. */
export function Review({ route }: ReviewProps) {
  const path = route.replace(/\/$/, "")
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
        <div className="mx-auto flex max-w-[84rem] flex-wrap items-start gap-x-12 gap-y-6 px-6 py-8 md:py-12">
          <aside className="lg:inset-bs-8 flex flex-1 basis-52 flex-col gap-6 lg:sticky">
            <Link href="#/" className="self-start text-sm">
              Back to the showcase
            </Link>
            <NativeSelect
              aria-label="Review page"
              className="lg:hidden"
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
            <div className="max-lg:hidden">
              <ReviewNav current={path} />
            </div>
          </aside>
          <main className="min-w-0 flex-999 basis-[36rem]">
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

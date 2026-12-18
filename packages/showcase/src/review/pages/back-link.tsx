import { ArrowLeftIcon } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"

/** Leads from a sample page back to the list of review pages. */
export function BackLink() {
  return (
    <a
      href="#/review"
      className={buttonVariants({ variant: "ghost", size: "sm" })}
    >
      <ArrowLeftIcon data-icon="inline-start" />
      Review
    </a>
  )
}

import { ArrowLeftIcon } from "lucide-react"

import { ButtonLink } from "../../button-link"

/** Leads from a sample page back to the list of review pages. */
export function BackLink() {
  return (
    <ButtonLink href="#/review" variant="ghost" size="sm">
      <ArrowLeftIcon data-icon="inline-start" />
      Review
    </ButtonLink>
  )
}

import { Button } from "@workspace/ui/components/button"
import { PageBar } from "@workspace/ui/components/page-bar"

import { ButtonLink } from "../button-link"

/** The bar at the top of the showcase page. */
export function ShowcaseBar() {
  return (
    <PageBar>
      <div className="mx-auto flex max-w-page items-center justify-between">
        <span className="font-semibold">Design system</span>
        <div className="flex items-center gap-2">
          <ButtonLink href="#/review" variant="ghost" size="sm">
            Review pages
          </ButtonLink>
          <Button size="sm">Install</Button>
        </div>
      </div>
    </PageBar>
  )
}

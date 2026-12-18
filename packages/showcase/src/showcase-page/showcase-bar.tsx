import { Button, buttonVariants } from "@workspace/ui/components/button"
import { PageBar } from "@workspace/ui/components/page-bar"

/** The bar at the top of the showcase page. */
export function ShowcaseBar() {
  return (
    <PageBar>
      <div className="mx-auto flex max-w-page items-center justify-between">
        <span className="font-semibold">Design system</span>
        <div className="flex items-center gap-2">
          <a
            href="#/review"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Review pages
          </a>
          <Button size="sm">Install</Button>
        </div>
      </div>
    </PageBar>
  )
}

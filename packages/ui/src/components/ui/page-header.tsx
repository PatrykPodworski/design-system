import * as React from "react"
import { cn } from "cn"

/**
 * The head of a page on the deep color, from one window edge to the other. Put it in a
 * full-width parent, with the page's own container inside.
 */
function PageHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="page-header"
      className={cn("deep px-6 pt-8 pb-12 md:pt-12 md:pb-16", className)}
      {...props}
    />
  )
}

export { PageHeader }

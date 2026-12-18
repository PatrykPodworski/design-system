"use client"

import * as React from "react"
import { cn } from "cn"

/**
 * A bar that stays at the top of the window. It has the deep color while the page's
 * `PageHeader` is in view, and is floating glass after that. Use both on the same page.
 */
function PageBar({ className, ...props }: React.ComponentProps<"div">) {
  const [overHeader, setOverHeader] = React.useState(true)

  React.useEffect(() => {
    const header = document.querySelector('[data-slot="page-header"]')
    if (!header) return
    const observer = new IntersectionObserver(([entry]) =>
      setOverHeader(entry.isIntersecting)
    )
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      data-slot="page-bar"
      data-over-header={overHeader}
      className={cn(
        "sticky top-0 z-10 px-6 py-2 print:static",
        overHeader ? "deep" : "glass-floating",
        className
      )}
      {...props}
    />
  )
}

export { PageBar }

import * as React from "react"
import { cn } from "cn"

type BacklightProps = React.ComponentProps<"div"> & {
  /** `hero` for a page with a hero, `reading` for a page for reading. */
  variant?: "hero" | "reading"
}

/**
 * Soft light from the corners of the window, so that glass has something to show.
 * Put it first in a parent with `relative isolate min-h-svh`. It stays in place
 * when the page scrolls.
 */
function Backlight({ className, variant = "hero", ...props }: BacklightProps) {
  return (
    <div
      aria-hidden
      data-slot="backlight"
      data-variant={variant}
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 *:absolute *:inset-0 print:hidden",
        className
      )}
      {...props}
    >
      {variant === "hero" && <div className="backlight-pink" />}
      <div className="backlight-violet" />
    </div>
  )
}

export { Backlight }

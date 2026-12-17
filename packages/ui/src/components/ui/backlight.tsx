import * as React from "react"
import { cn } from "cn"

type BacklightProps = React.ComponentProps<"div"> & {
  /** `moving` for a page with a hero, `still` for a page for reading. */
  variant?: "moving" | "still"
}

/**
 * Soft light behind a page, so that glass has something to show. Put it first in
 * a parent with `relative isolate min-h-svh`. Each light is a layer larger than the page,
 * so it can move without showing an edge, and it repeats on a long page.
 */
function Backlight({
  className,
  variant = "moving",
  ...props
}: BacklightProps) {
  return (
    <div
      aria-hidden
      data-slot="backlight"
      data-variant={variant}
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-clip rounded-[inherit] *:absolute *:-inset-48 *:[background-size:100%_76rem] *:[background-position:0_12rem] print:hidden",
        className
      )}
      {...props}
    >
      {variant === "moving" && (
        <div className="bg-[radial-gradient(26rem_24rem_at_calc(88%-9rem)_25rem,var(--backlight-1),transparent)] motion-safe:animate-backlight-1" />
      )}
      <div
        className={cn(
          "bg-[radial-gradient(30rem_26rem_at_calc(6%+10.5rem)_48rem,var(--backlight-2),transparent)]",
          variant === "moving" && "motion-safe:animate-backlight-2"
        )}
      />
    </div>
  )
}

export { Backlight }

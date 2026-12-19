import * as React from "react"
import { cn } from "cn"

type ActionBarProps = React.ComponentProps<"div"> & {
  open: boolean
  /** `fixed` stays at the bottom of the window, `sticky` at the bottom of its scroll area. */
  position?: "fixed" | "sticky"
}

/**
 * A bar that appears while items are selected or a task is open, with the actions for
 * them. Give it an `aria-label`.
 */
function ActionBar({
  className,
  open,
  position = "fixed",
  ...props
}: ActionBarProps) {
  if (!open) return null

  return (
    <div
      role="group"
      data-slot="action-bar"
      data-position={position}
      className={cn(
        "inset-be-[max(--spacing(4),env(safe-area-inset-bottom))] z-10 mx-auto flex w-fit max-w-[calc(100%-2rem)] flex-wrap items-center gap-2 rounded-4xl glass-floating p-2 text-sm duration-base ease-out data-[position=fixed]:fixed data-[position=fixed]:inset-x-4 data-[position=sticky]:sticky motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 print:hidden",
        className
      )}
      {...props}
    />
  )
}

function ActionBarLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="action-bar-label"
      aria-live="polite"
      className={cn("px-3 font-semibold tabular-nums", className)}
      {...props}
    />
  )
}

function ActionBarSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="action-bar-separator"
      aria-hidden="true"
      className={cn("h-5 w-px shrink-0 bg-border", className)}
      {...props}
    />
  )
}

export { ActionBar, ActionBarLabel, ActionBarSeparator }

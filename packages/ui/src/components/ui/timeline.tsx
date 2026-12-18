import * as React from "react"
import { cn } from "cn"

function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn("flex w-full flex-col text-sm", className)}
      {...props}
    />
  )
}

function TimelineItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="timeline-item"
      className={cn(
        "relative flex min-w-0 gap-3 pbe-6 after:absolute after:inset-s-3.5 after:inset-bs-9 after:inset-be-2 after:w-px after:bg-border last:pbe-0 last:after:hidden",
        className
      )}
      {...props}
    />
  )
}

/** A dot by default. Put an icon inside to show what kind of event it is. */
function TimelineMarker({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="timeline-marker"
      aria-hidden="true"
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-4xl bg-secondary text-foreground [&>svg]:size-3.5",
        className
      )}
      {...props}
    >
      {children ?? <span className="size-2 rounded-4xl bg-muted-foreground" />}
    </span>
  )
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-1 pbs-1", className)}
      {...props}
    />
  )
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-title"
      className={cn("font-semibold", className)}
      {...props}
    />
  )
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return (
    <time
      data-slot="timeline-time"
      className={cn("text-xs text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

function TimelineDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Timeline,
  TimelineItem,
  TimelineMarker,
  TimelineContent,
  TimelineTitle,
  TimelineTime,
  TimelineDescription,
}

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react"

/**
 * One box for numbers that belong together, with lines between them. A single `Stat`
 * goes in a `Card` or a `glass` box.
 */
function StatGroup({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-group"
      className={cn(
        "glass overflow-clip rounded-2xl in-data-[slot=card]:rounded-xl in-data-[slot=card]:border in-data-[slot=card]:bg-none in-data-[slot=card]:shadow-none",
        className
      )}
      {...props}
    >
      {/* The lines are at the end of each cell, and the box cuts off the last ones. A last
          row with fewer numbers then still has a full line above it. */}
      <div className="-me-px -mbe-px grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] *:data-[slot=stat]:border-e *:data-[slot=stat]:border-b *:data-[slot=stat]:p-6">
        {children}
      </div>
    </div>
  )
}

function Stat({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat"
      className={cn("flex min-w-0 flex-col gap-1", className)}
      {...props}
    />
  )
}

function StatLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-label"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function StatValue({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-value"
      className={cn(
        "text-3xl font-semibold tabular-nums [&>small]:ms-1 [&>small]:text-base [&>small]:font-normal [&>small]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

const statChangeVariants = cva(
  "inline-flex w-fit items-center gap-1 text-sm font-semibold tabular-nums [&>svg]:size-3.5 [&>svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "text-muted-foreground",
        success: "text-success",
        destructive: "text-destructive",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
)

const TREND_ICONS = {
  up: ArrowUpIcon,
  down: ArrowDownIcon,
  flat: ArrowRightIcon,
}

const TREND_NAMES = {
  up: "Up",
  down: "Down",
  flat: "No change",
}

type StatChangeProps = React.ComponentProps<"div"> &
  VariantProps<typeof statChangeVariants> & {
    trend: keyof typeof TREND_ICONS
    /** Names the trend for a screen reader. */
    trendLabel?: string
  }

/** `trend` is the direction. `tone` says if that direction is good or bad. */
function StatChange({
  className,
  trend,
  trendLabel = TREND_NAMES[trend],
  tone = "neutral",
  children,
  ...props
}: StatChangeProps) {
  const Icon = TREND_ICONS[trend]

  return (
    <div
      data-slot="stat-change"
      data-trend={trend}
      className={cn(statChangeVariants({ tone }), className)}
      {...props}
    >
      <Icon aria-hidden="true" />
      <span className="sr-only">{trendLabel}</span>
      {children}
    </div>
  )
}

function StatDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { StatGroup, Stat, StatLabel, StatValue, StatChange, StatDescription }

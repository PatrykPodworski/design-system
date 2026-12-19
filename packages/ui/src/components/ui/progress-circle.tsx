import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const progressCircleVariants = cva(
  "relative inline-grid shrink-0 place-items-center font-semibold tabular-nums *:[grid-area:1/1]",
  {
    variants: {
      size: {
        sm: "size-6 text-[0px]",
        default: "size-12 text-xs",
        lg: "size-20 text-lg",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

type ProgressCircleProps = React.ComponentProps<"div"> &
  VariantProps<typeof progressCircleVariants> & {
    value: number
    max?: number
  }

/** Progress in a small space. The children are the text in the middle; `sm` shows none. */
function ProgressCircle({
  className,
  size = "default",
  value,
  max = 100,
  children,
  ...props
}: ProgressCircleProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      data-slot="progress-circle"
      data-size={size}
      className={cn(progressCircleVariants({ size }), className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        fill="none"
        strokeWidth="4"
        className="size-full -rotate-90"
      >
        <circle cx="18" cy="18" r="16" className="stroke-muted" />
        <circle
          cx="18"
          cy="18"
          r="16"
          pathLength="100"
          strokeDasharray={`${percent} 100`}
          strokeLinecap="round"
          className={cn(
            "stroke-primary motion-safe:transition-[stroke-dasharray] motion-safe:duration-slow motion-safe:ease-out",
            percent === 0 && "invisible"
          )}
        />
      </svg>
      {children && <span>{children}</span>}
    </div>
  )
}

export { ProgressCircle }

import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

type StepperProps = React.ComponentProps<"ol"> & {
  /** Horizontal fits up to five steps with short titles. Use vertical for more text. */
  orientation?: "horizontal" | "vertical"
}

function Stepper({
  className,
  orientation = "horizontal",
  ...props
}: StepperProps) {
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn(
        "group/stepper flex w-full text-sm data-[orientation=horizontal]:gap-2 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

type StepperItemProps = React.ComponentProps<"li"> & {
  /** Leave it out when the steps explain a process and nobody is on a step. */
  state?: "complete" | "current" | "upcoming"
}

function StepperItem({ className, state, ...props }: StepperItemProps) {
  return (
    <li
      data-slot="stepper-item"
      data-state={state}
      aria-current={state === "current" ? "step" : undefined}
      className={cn(
        "group/step relative flex min-w-0 gap-3 after:absolute after:bg-border last:after:hidden data-[state=complete]:after:bg-foreground/50",
        "group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:gap-2 group-data-[orientation=horizontal]/stepper:after:inset-s-9 group-data-[orientation=horizontal]/stepper:after:inset-e-0 group-data-[orientation=horizontal]/stepper:after:inset-bs-3.5 group-data-[orientation=horizontal]/stepper:after:h-px",
        "group-data-[orientation=vertical]/stepper:pbe-6 group-data-[orientation=vertical]/stepper:after:inset-s-3.5 group-data-[orientation=vertical]/stepper:after:inset-bs-9 group-data-[orientation=vertical]/stepper:after:inset-be-2 group-data-[orientation=vertical]/stepper:after:w-px group-data-[orientation=vertical]/stepper:last:pbe-0",
        className
      )}
      {...props}
    />
  )
}

type StepperIndicatorProps = React.ComponentProps<"span"> & {
  /** A screen reader says it before the title of a complete step. */
  completeLabel?: string
  /** A screen reader says it before the title of the current step. */
  currentLabel?: string
}

/** Holds the number of the step. A complete step shows a check in its place. */
function StepperIndicator({
  className,
  completeLabel = "Done:",
  currentLabel = "Current:",
  children,
  ...props
}: StepperIndicatorProps) {
  return (
    <span
      data-slot="stepper-indicator"
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-4xl border border-transparent bg-secondary text-xs font-semibold text-foreground tabular-nums group-data-[state=current]/step:bg-primary group-data-[state=current]/step:text-primary-foreground group-data-[state=upcoming]/step:border-input group-data-[state=upcoming]/step:bg-transparent group-data-[state=upcoming]/step:text-muted-foreground",
        className
      )}
      {...props}
    >
      <span className="group-data-[state=complete]/step:hidden">
        {children}
      </span>
      <CheckIcon
        aria-hidden="true"
        className="hidden size-3.5 group-data-[state=complete]/step:block"
      />
      <span className="sr-only">
        <span className="hidden group-data-[state=complete]/step:inline">
          {completeLabel}
        </span>
        <span className="hidden group-data-[state=current]/step:inline">
          {currentLabel}
        </span>
      </span>
    </span>
  )
}

function StepperContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stepper-content"
      className={cn(
        "flex min-w-0 flex-col gap-0.5 group-data-[orientation=horizontal]/stepper:pe-3 group-data-[orientation=vertical]/stepper:pbs-1",
        className
      )}
      {...props}
    />
  )
}

function StepperTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stepper-title"
      className={cn(
        "font-semibold group-data-[state=upcoming]/step:font-normal group-data-[state=upcoming]/step:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function StepperDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stepper-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Stepper,
  StepperItem,
  StepperIndicator,
  StepperContent,
  StepperTitle,
  StepperDescription,
}

"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { cn } from "cn"

import { buttonVariants } from "#/components/ui/button"

/** A row of controls for one area. Arrow keys move between them. */
function Toolbar({ className, ...props }: ToolbarPrimitive.Root.Props) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      className={cn(
        "flex w-fit max-w-full glass items-center gap-1 rounded-4xl p-1 in-data-[slot=card]:bg-none in-data-[slot=card]:p-0 in-data-[slot=card]:shadow-none data-[orientation=vertical]:flex-col data-[orientation=vertical]:rounded-2xl",
        className
      )}
      {...props}
    />
  )
}

const toolbarButton = cn(
  buttonVariants({ variant: "ghost", size: "sm" }),
  "min-w-8 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
)

function ToolbarButton({ className, ...props }: ToolbarPrimitive.Button.Props) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      className={cn(toolbarButton, className)}
      {...props}
    />
  )
}

/** A button that stays pressed, such as "Bold". */
function ToolbarToggle({ className, ...props }: TogglePrimitive.Props) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-toggle"
      className={cn(toolbarButton, className)}
      render={<TogglePrimitive {...props} />}
    />
  )
}

function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function ToolbarSeparator({
  className,
  ...props
}: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn(
        "mx-1 shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:w-px",
        className
      )}
      {...props}
    />
  )
}

function ToolbarLink({ className, ...props }: ToolbarPrimitive.Link.Props) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn(
        "rounded-4xl px-3 text-sm text-link underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

export {
  Toolbar,
  ToolbarButton,
  ToolbarToggle,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarLink,
}

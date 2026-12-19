"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggleVariants } from "#/components/ui/toggle"

type ToggleGroupStyleProps = Omit<
  VariantProps<typeof toggleVariants>,
  "variant"
> & {
  variant?: VariantProps<typeof toggleVariants>["variant"] | "segmented"
}

const segmentedItemVariants = cva(
  "relative group-data-horizontal/toggle-group:after:absolute group-data-horizontal/toggle-group:after:inset-x-0 group-data-vertical/toggle-group:pointer-coarse:h-11",
  {
    variants: {
      size: {
        default: "h-7.5 pointer-coarse:after:-inset-y-[7px]",
        sm: "h-6.5 pointer-coarse:after:-inset-y-[9px]",
        lg: "h-8.5 pointer-coarse:after:-inset-y-[5px]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const ToggleGroupContext = React.createContext<
  ToggleGroupStyleProps & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  onValueChange,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  ToggleGroupStyleProps & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  const groupSpacing = variant === "segmented" ? undefined : spacing

  const handleValueChange: ToggleGroupPrimitive.Props["onValueChange"] = (
    value,
    eventDetails
  ) => {
    if (variant === "segmented" && value.length === 0) {
      eventDetails.cancel()
      return
    }
    onValueChange?.(value, eventDetails)
  }

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={groupSpacing}
      data-orientation={orientation}
      orientation={orientation}
      onValueChange={handleValueChange}
      style={{ "--gap": groupSpacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-[spacing=0]:data-[variant=outline]:rounded-4xl data-vertical:flex-col data-vertical:items-stretch",
        variant === "segmented" &&
          "inline-grid auto-cols-fr grid-flow-col gap-0 rounded-4xl bg-muted p-[3px] data-vertical:grid-flow-row data-vertical:rounded-lg",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing: groupSpacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & ToggleGroupStyleProps) {
  const context = React.useContext(ToggleGroupContext)
  const itemVariant = context.variant || variant
  const itemSize = context.size || size
  const isSegmented = itemVariant === "segmented"

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={itemVariant}
      data-size={itemSize}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-3 group-data-[spacing=0]/toggle-group:shadow-none focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-2.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-2.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-3xl group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-3xl group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-3xl group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-3xl data-[state=on]:bg-muted group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({
          variant: isSegmented ? "default" : itemVariant,
          size: itemSize,
        }),
        isSegmented && segmentedItemVariants({ size: itemSize }),
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }

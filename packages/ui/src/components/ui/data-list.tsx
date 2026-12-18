import * as React from "react"
import { cn } from "cn"

type DataListProps = React.ComponentProps<"dl"> & {
  orientation?: "horizontal" | "vertical"
  divided?: boolean
}

/** A list of labels with their values, such as the facts of an order. */
function DataList({
  className,
  orientation = "horizontal",
  divided = false,
  ...props
}: DataListProps) {
  return (
    <dl
      data-slot="data-list"
      data-orientation={orientation}
      data-divided={divided || undefined}
      className={cn(
        "group/data-list grid gap-x-6 gap-y-3 text-sm data-[orientation=horizontal]:grid-cols-[minmax(6rem,auto)_1fr] data-[orientation=vertical]:gap-y-4",
        className
      )}
      {...props}
    />
  )
}

function DataListItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-list-item"
      className={cn(
        "grid gap-x-6 gap-y-1 group-data-divided/data-list:not-first:border-t group-data-divided/data-list:not-first:pbs-3 group-data-[orientation=horizontal]/data-list:col-span-2 group-data-[orientation=horizontal]/data-list:grid-cols-subgrid group-data-[orientation=horizontal]/data-list:items-baseline",
        className
      )}
      {...props}
    />
  )
}

function DataListLabel({ className, ...props }: React.ComponentProps<"dt">) {
  return (
    <dt
      data-slot="data-list-label"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

function DataListValue({ className, ...props }: React.ComponentProps<"dd">) {
  return (
    <dd
      data-slot="data-list-value"
      className={cn("min-w-0 wrap-break-word", className)}
      {...props}
    />
  )
}

export { DataList, DataListItem, DataListLabel, DataListValue }

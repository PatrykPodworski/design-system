import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { XIcon } from "lucide-react"

const tagVariants = cva(
  "group/tag inline-flex h-6 w-fit max-w-full shrink-0 items-center gap-1 rounded-4xl border border-transparent px-2.5 text-xs font-semibold whitespace-nowrap text-foreground has-data-[slot=tag-remove]:pe-0.5 [&>svg]:pointer-events-none [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-secondary",
        outline: "border-input bg-transparent",
        pink: "bg-pink text-pink-foreground",
        mint: "bg-mint text-mint-foreground",
        yellow: "bg-yellow text-yellow-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type TagProps = React.ComponentProps<"span"> & VariantProps<typeof tagVariants>

function Tag({ className, variant = "default", ...props }: TagProps) {
  return (
    <span
      data-slot="tag"
      data-variant={variant}
      className={cn(tagVariants({ variant }), className)}
      {...props}
    />
  )
}

function TagLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tag-label"
      className={cn("truncate", className)}
      {...props}
    />
  )
}

/** Give it an `aria-label` that names the tag, such as "Remove design". */
function TagRemove({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="tag-remove"
      className={cn(
        "relative inline-flex size-5 shrink-0 items-center justify-center rounded-4xl text-current/70 outline-none after:absolute after:-inset-2 hover:bg-current/10 hover:text-current focus-visible:ring-[3px] focus-visible:ring-ring/50 active:bg-current/15 disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-3",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </button>
  )
}

function TagGroup({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="tag-group"
      className={cn(
        "flex flex-wrap items-center gap-1.5 *:[li]:flex *:[li]:max-w-full",
        className
      )}
      {...props}
    />
  )
}

export { Tag, TagLabel, TagRemove, TagGroup }

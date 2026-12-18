import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const headingVariants = cva("font-heading font-semibold text-balance", {
  variants: {
    level: {
      1: "text-display",
      2: "text-2xl",
      3: "text-xl",
      4: "text-base",
    },
  },
  defaultVariants: {
    level: 2,
  },
})

type HeadingLevel = 1 | 2 | 3 | 4

type HeadingProps = React.ComponentProps<"h2"> & {
  level?: HeadingLevel
}

function Heading({ className, level = 2, ...props }: HeadingProps) {
  const Tag = `h${level}` as const

  return (
    <Tag
      data-slot="heading"
      data-level={level}
      className={cn(headingVariants({ level }), className)}
      {...props}
    />
  )
}

const textVariants = cva("text-pretty", {
  variants: {
    variant: {
      body: "text-base leading-7",
      lead: "text-lg leading-7 text-muted-foreground md:text-xl md:leading-8",
      small: "text-sm leading-6",
      muted: "text-sm leading-6 text-muted-foreground",
      caption: "text-xs leading-5 text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "body",
  },
})

type TextProps = useRender.ComponentProps<"p"> &
  VariantProps<typeof textVariants>

function Text({ className, variant = "body", render, ...props }: TextProps) {
  return useRender({
    defaultTagName: "p",
    props: mergeProps<"p">(
      { className: cn(textVariants({ variant }), className) },
      props
    ),
    render,
    state: {
      slot: "text",
      variant,
    },
  })
}

type LinkProps = useRender.ComponentProps<"a">

function Link({ className, render, ...props }: LinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "rounded-sm text-link underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "link",
    },
  })
}

function Blockquote({
  className,
  ...props
}: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="blockquote"
      className={cn(
        "border-s-2 border-input ps-5 text-lg leading-7 text-pretty",
        className
      )}
      {...props}
    />
  )
}

type ListProps = React.ComponentProps<"ul"> & {
  ordered?: boolean
}

function List({ className, ordered = false, ...props }: ListProps) {
  const Tag = ordered ? "ol" : "ul"

  return (
    <Tag
      data-slot="list"
      className={cn(
        "flex flex-col gap-2 ps-5 text-base leading-7 marker:text-muted-foreground",
        ordered ? "list-decimal" : "list-disc",
        className
      )}
      {...(props as React.ComponentProps<"ul"> & React.ComponentProps<"ol">)}
    />
  )
}

function ListItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li data-slot="list-item" className={cn("ps-1", className)} {...props} />
  )
}

function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="inline-code"
      className={cn(
        "rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.875em]",
        className
      )}
      {...props}
    />
  )
}

function Mark({ className, ...props }: React.ComponentProps<"mark">) {
  return (
    <mark
      data-slot="mark"
      className={cn(
        "rounded-sm bg-mark box-decoration-clone px-0.5 text-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Styles HTML that the page does not write itself, such as Markdown or CMS output. In
 * your own markup use `Heading`, `Text` and the other parts.
 */
function Prose({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="prose"
      className={cn(
        "max-w-reading text-base leading-7 text-pretty [&>*+*]:mbs-[var(--flow,--spacing(5))]",
        "[&_:is(h1,h2,h3,h4)]:font-heading [&_:is(h1,h2,h3,h4)]:font-semibold [&_:is(h1,h2,h3,h4)]:text-balance [&_h1]:text-display [&_h2]:text-2xl [&_h3]:text-xl [&_h4]:text-base",
        "[&>:is(h2,h3,h4)]:[--flow:--spacing(10)] [&>:is(h2,h3,h4)+*]:[--flow:--spacing(3)]",
        "[&_a]:rounded-sm [&_a]:text-link [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a]:outline-none [&_a]:hover:decoration-2 [&_a]:focus-visible:ring-[3px] [&_a]:focus-visible:ring-ring/50",
        "[&_:is(ul,ol)]:flex [&_:is(ul,ol)]:flex-col [&_:is(ul,ol)]:gap-2 [&_:is(ul,ol)]:ps-5 [&_li]:ps-1 [&_li]:marker:text-muted-foreground [&_ol]:list-decimal [&_ul]:list-disc",
        "[&_blockquote]:border-s-2 [&_blockquote]:border-input [&_blockquote]:ps-5 [&_blockquote]:text-lg",
        "[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em]",
        "[&_mark]:rounded-sm [&_mark]:bg-mark [&_mark]:box-decoration-clone [&_mark]:px-0.5 [&_mark]:text-foreground",
        "[&_figcaption]:mbs-2 [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground [&_hr]:border-border [&_img]:rounded-2xl [&_strong]:font-semibold",
        className
      )}
      {...props}
    />
  )
}

export {
  Heading,
  Text,
  Link,
  Blockquote,
  List,
  ListItem,
  InlineCode,
  Mark,
  Prose,
}

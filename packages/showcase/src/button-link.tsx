import type * as React from "react"

import { Button } from "@workspace/ui/components/button"

type ButtonLinkProps = Omit<
  React.ComponentProps<typeof Button>,
  "render" | "nativeButton"
> & {
  href: string
}

/** A link that looks like a button. */
export function ButtonLink({ href, children, ...props }: ButtonLinkProps) {
  return (
    <Button
      nativeButton={false}
      render={<a href={href}>{children}</a>}
      {...props}
    />
  )
}

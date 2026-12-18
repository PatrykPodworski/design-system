import { cn } from "@workspace/ui/lib/utils"

import { componentEntries, pageEntries, tokenEntries } from "./review-entries"

type ReviewNavProps = {
  current: string | undefined
}

const groups = [
  {
    title: "Components",
    links: componentEntries.map(({ id, title }) => ({
      href: `/review/${id}`,
      title,
    })),
  },
  {
    title: "Tokens",
    links: tokenEntries.map(({ id, title }) => ({
      href: `/review/${id}`,
      title,
    })),
  },
  {
    title: "In a page",
    links: pageEntries.map(({ id, title }) => ({
      href: `/review/pages/${id}`,
      title,
    })),
  },
]

export function ReviewNav({ current }: ReviewNavProps) {
  return (
    <nav aria-label="Review pages" className="flex flex-col gap-6 text-sm">
      {groups.map(({ title, links }) => (
        <div key={title} className="flex flex-col gap-1">
          <div className="pbe-1 px-3 font-semibold">{title}</div>
          {links.map((link) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              aria-current={link.href === current ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 active:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
              )}
            >
              {link.title}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

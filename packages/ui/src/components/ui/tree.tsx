"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronRightIcon } from "lucide-react"

type TreeNode = {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  children?: TreeNode[]
}

type TreeContextValue = {
  expanded: string[]
  selected: string | undefined
  active: string | undefined
  toggle: (id: string) => void
  select: (id: string) => void
  setActive: (id: string) => void
}

const TreeContext = React.createContext<TreeContextValue | null>(null)

function useTree() {
  const context = React.useContext(TreeContext)
  if (!context) throw new Error("TreeItem must be used within a Tree")
  return context
}

type TreeProps = Omit<React.ComponentProps<"ul">, "children"> & {
  nodes: TreeNode[]
  defaultExpanded?: string[]
  selected?: string
  defaultSelected?: string
  onSelectedChange?: (id: string) => void
}

const ITEM = '[role="treeitem"]'

type TreeKeyActions = {
  toggle: () => void
  activate: () => void
}

function handleTreeKey(
  event: React.KeyboardEvent<HTMLLIElement>,
  { toggle, activate }: TreeKeyActions
) {
  const item = event.currentTarget
  const tree = item.closest('[role="tree"]')
  const items = [...(tree?.querySelectorAll<HTMLElement>(ITEM) ?? [])]
  const index = items.indexOf(item)
  const expanded = item.getAttribute("aria-expanded")

  const actions: Record<string, () => void> = {
    ArrowDown: () => items[index + 1]?.focus(),
    ArrowUp: () => items[index - 1]?.focus(),
    Home: () => items[0]?.focus(),
    End: () => items.at(-1)?.focus(),
    ArrowRight: () =>
      expanded === "false" ? toggle() : items[index + 1]?.focus(),
    ArrowLeft: () =>
      expanded === "true"
        ? toggle()
        : item.parentElement?.closest<HTMLElement>(ITEM)?.focus(),
    Enter: activate,
    " ": activate,
  }

  const action = actions[event.key]
  if (!action) return
  event.preventDefault()
  action()
}

/** A list with levels that open and close, such as folders and files. */
function Tree({
  className,
  nodes,
  defaultExpanded = [],
  selected,
  defaultSelected,
  onSelectedChange,
  ...props
}: TreeProps) {
  const [expanded, setExpanded] = React.useState(defaultExpanded)
  const [innerSelected, setInnerSelected] = React.useState(defaultSelected)
  const chosen = selected ?? innerSelected
  const [active, setActive] = React.useState(chosen ?? nodes[0]?.id)

  const context = React.useMemo<TreeContextValue>(
    () => ({
      expanded,
      selected: chosen,
      active,
      setActive,
      toggle: (id) =>
        setExpanded((current) =>
          current.includes(id)
            ? current.filter((other) => other !== id)
            : [...current, id]
        ),
      select: (id) => {
        setInnerSelected(id)
        onSelectedChange?.(id)
      },
    }),
    [expanded, chosen, active, onSelectedChange]
  )

  return (
    <TreeContext.Provider value={context}>
      <ul
        role="tree"
        data-slot="tree"
        className={cn("flex w-full flex-col gap-0.5 text-sm", className)}
        {...props}
      >
        {nodes.map((node) => (
          <TreeItem key={node.id} node={node} depth={0} />
        ))}
      </ul>
    </TreeContext.Provider>
  )
}

type TreeItemProps = {
  node: TreeNode
  depth: number
}

function TreeItem({ node, depth }: TreeItemProps) {
  const tree = useTree()
  const children = node.children ?? []
  const isBranch = children.length > 0
  const isExpanded = tree.expanded.includes(node.id)

  function toggle() {
    tree.toggle(node.id)
  }

  function activate() {
    tree.select(node.id)
    if (isBranch) toggle()
  }

  return (
    <li
      role="treeitem"
      data-slot="tree-item"
      aria-expanded={isBranch ? isExpanded : undefined}
      aria-selected={tree.selected === node.id}
      tabIndex={tree.active === node.id ? 0 : -1}
      className="flex flex-col gap-0.5 outline-none [&:focus-visible>div]:ring-[3px] [&:focus-visible>div]:ring-ring/50 [&[aria-selected=true]>div]:bg-muted [&[aria-selected=true]>div]:font-semibold"
      onFocus={(event) => {
        if (event.target === event.currentTarget) tree.setActive(node.id)
      }}
      onClick={(event) => {
        event.stopPropagation()
        const onRow = (event.target as HTMLElement).closest(
          "[data-slot=tree-row]"
        )
        if (onRow) activate()
      }}
      onKeyDown={(event) => {
        event.stopPropagation()
        handleTreeKey(event, { toggle, activate })
      }}
    >
      <div
        data-slot="tree-row"
        style={{ "--depth": depth } as React.CSSProperties}
        className="flex min-h-8 cursor-pointer items-center gap-2 rounded-md ps-[calc(var(--depth)*--spacing(5)+--spacing(2))] pe-2 select-none hover:bg-muted active:bg-muted pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0"
      >
        <ChevronRightIcon
          aria-hidden="true"
          className={cn(
            "text-muted-foreground motion-safe:transition-transform motion-safe:duration-fast motion-safe:ease-out",
            isExpanded && "rotate-90",
            !isBranch && "invisible"
          )}
        />
        {node.icon}
        <span className="min-w-0 truncate">{node.label}</span>
      </div>
      {isBranch && isExpanded && (
        <ul role="group" className="flex flex-col gap-0.5">
          {children.map((child) => (
            <TreeItem key={child.id} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export { Tree, type TreeNode }

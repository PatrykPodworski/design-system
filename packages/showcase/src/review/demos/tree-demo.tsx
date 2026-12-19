"use client"

import * as React from "react"
import { FileIcon, FolderIcon } from "lucide-react"

import { Text } from "@workspace/ui/components/typography"
import { Tree, type TreeNode } from "@workspace/ui/components/tree"

import { Variant } from "../variant"

function folder(id: string, children: TreeNode[]): TreeNode {
  return {
    id,
    label: id.split("/").at(-1),
    icon: <FolderIcon aria-hidden="true" className="text-muted-foreground" />,
    children,
  }
}

function file(id: string): TreeNode {
  return {
    id,
    label: id.split("/").at(-1),
    icon: <FileIcon aria-hidden="true" className="text-muted-foreground" />,
  }
}

const files: TreeNode[] = [
  folder("packages", [
    folder("packages/ui", [
      folder("packages/ui/components", [
        file("packages/ui/components/button.tsx"),
        file("packages/ui/components/tree.tsx"),
        file(
          "packages/ui/components/a-file-with-a-very-long-name-that-does-not-fit.tsx"
        ),
      ]),
      file("packages/ui/globals.css"),
    ]),
    folder("packages/showcase", [file("packages/showcase/showcase.tsx")]),
  ]),
  file("DESIGN.md"),
  file("README.md"),
]

const outline: TreeNode[] = [
  {
    id: "week-1",
    label: "Week 1: first words",
    children: [
      { id: "l01", label: "Greetings and names" },
      { id: "l02", label: "Numbers to 100" },
    ],
  },
  {
    id: "week-2",
    label: "Week 2: out in the city",
    children: [
      { id: "l03", label: "Ordering food" },
      { id: "l04", label: "Asking the way" },
    ],
  },
]

export function TreeDemo() {
  const [selected, setSelected] = React.useState(
    "packages/ui/components/tree.tsx"
  )

  return (
    <>
      <Variant
        title="Files, with icons"
        note="Arrow keys move and open, Home and End jump, Enter selects."
      >
        <div className="flex w-full max-w-xs flex-col gap-3">
          <Tree
            aria-label="Files"
            nodes={files}
            defaultExpanded={[
              "packages",
              "packages/ui",
              "packages/ui/components",
            ]}
            selected={selected}
            onSelectedChange={setSelected}
          />
          <Text variant="caption">Selected: {selected}</Text>
        </div>
      </Variant>
      <Variant title="Text only, all closed">
        <div className="w-full max-w-xs">
          <Tree aria-label="Course outline" nodes={outline} />
        </div>
      </Variant>
    </>
  )
}

"use client"

import * as React from "react"

import { Tree, type TreeNode } from "@workspace/ui/components/tree"
import { Heading, Text } from "@workspace/ui/components/typography"

const chapters: TreeNode[] = [
  {
    id: "start",
    label: "Start here",
    children: [
      { id: "start/test", label: "The placement test" },
      { id: "start/goal", label: "Your daily goal" },
    ],
  },
  {
    id: "sounds",
    label: "Sounds",
    children: [
      { id: "sounds/vowels", label: "The five vowels" },
      { id: "sounds/r", label: "The two sounds of r" },
      { id: "sounds/stress", label: "Where the stress falls" },
    ],
  },
  {
    id: "grammar",
    label: "Grammar",
    children: [{ id: "grammar/ser-estar", label: "Ser and estar" }],
  },
]

const texts: Record<string, string> = {
  "sounds/vowels": "Spanish has five vowel sounds, and each letter has one.",
  "sounds/r": "One r is a tap. A double r, or an r at the start, is a roll.",
  "sounds/stress": "Words that end in a vowel have the stress before the end.",
}

function titleOf(id: string) {
  const all = chapters.flatMap((chapter) => [
    chapter,
    ...(chapter.children ?? []),
  ])
  return all.find((node) => node.id === id)?.label
}

/** The contents of a guide beside its text. The tree is the navigation. */
export function TreeContents() {
  const [selected, setSelected] = React.useState("sounds/r")

  return (
    <div className="flex w-full flex-wrap items-start gap-x-8 gap-y-6">
      <nav aria-label="Guide" className="flex flex-1 basis-48 flex-col gap-2">
        <Text variant="caption">In this guide</Text>
        <Tree
          aria-label="Chapters of the guide"
          nodes={chapters}
          defaultExpanded={["sounds"]}
          selected={selected}
          onSelectedChange={setSelected}
        />
      </nav>
      <article
        aria-live="polite"
        className="flex flex-999 basis-56 flex-col gap-2"
      >
        <Heading level={3}>{titleOf(selected)}</Heading>
        <Text>
          {texts[selected] ?? "Open a chapter and pick a page to read it."}
        </Text>
      </article>
    </div>
  )
}

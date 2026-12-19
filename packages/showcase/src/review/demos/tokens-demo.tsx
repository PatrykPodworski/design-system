"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Heading,
  InlineCode,
  Mark,
  Text,
} from "@workspace/ui/components/typography"

import { Variant } from "../variant"

const MOTIONS = [
  {
    name: "duration-fast ease-out",
    use: "Press, hover",
    className: "duration-fast ease-out",
  },
  {
    name: "duration-base ease-out",
    use: "Menus, popovers",
    className: "duration-base ease-out",
  },
  {
    name: "duration-slow ease-out",
    use: "Dialogs, sheets",
    className: "duration-slow ease-out",
  },
  {
    name: "duration-slow ease-in-out",
    use: "Things that move across the screen",
    className: "duration-slow ease-in-out",
  },
]

const WIDTHS = [
  {
    name: "max-w-reading",
    use: "42rem: long text",
    className: "max-w-reading",
  },
  {
    name: "max-w-page",
    use: "64rem: header, bar and content of a page",
    className: "max-w-page",
  },
]

export function TokensDemo() {
  const [moved, setMoved] = React.useState(false)

  return (
    <>
      <Variant
        title="Motion: three durations, two curves"
        note="With reduced motion on, the dots jump."
      >
        <div className="flex w-full max-w-xl flex-col gap-4">
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => setMoved(!moved)}
          >
            Play
          </Button>
          {MOTIONS.map(({ name, use, className }) => (
            <div key={name} className="flex flex-col gap-1.5">
              <Text variant="small">
                <InlineCode>{name}</InlineCode> {use}
              </Text>
              <div className="rounded-4xl bg-muted p-1">
                <div
                  data-moved={moved || undefined}
                  className={`size-4 rounded-4xl bg-primary data-moved:ms-[calc(100%-1rem)] motion-safe:transition-[margin] ${className}`}
                />
              </div>
            </div>
          ))}
        </div>
      </Variant>
      <Variant title="Widths">
        <div className="flex w-full flex-col gap-3">
          {WIDTHS.map(({ name, use, className }) => (
            <div
              key={name}
              className={`rounded-md bg-muted px-3 py-2 text-sm ${className}`}
            >
              <InlineCode>{name}</InlineCode> {use}
            </div>
          ))}
        </div>
      </Variant>
      <Variant
        title="Display size"
        note="text-display grows with the window, from 36px to 48px."
      >
        <Heading level={1}>One look for every page</Heading>
      </Variant>
      <Variant title="Mark color">
        <Text>
          <Mark>bg-mark</Mark> is a tint of the main color, for marked words
          only.
        </Text>
      </Variant>
    </>
  )
}

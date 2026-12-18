"use client"

import * as React from "react"
import { ArchiveIcon, Trash2Icon, XIcon } from "lucide-react"

import {
  ActionBar,
  ActionBarLabel,
  ActionBarSeparator,
} from "@workspace/ui/components/action-bar"
import { Button } from "@workspace/ui/components/button"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Label } from "@workspace/ui/components/label"
import { Switch } from "@workspace/ui/components/switch"

import { lessons } from "../lessons"
import { Variant } from "../variant"

type BarProps = {
  count: number
  position: "fixed" | "sticky"
  onClear: () => void
}

function Bar({ count, position, onClear }: BarProps) {
  return (
    <ActionBar
      open={count > 0}
      position={position}
      aria-label="Actions for the selected lessons"
    >
      <ActionBarLabel>{count} selected</ActionBarLabel>
      <ActionBarSeparator />
      <Button variant="ghost" size="sm">
        <ArchiveIcon data-icon="inline-start" />
        Archive
      </Button>
      <Button variant="destructive" size="sm">
        <Trash2Icon data-icon="inline-start" />
        Delete
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Clear the selection"
        onClick={onClear}
      >
        <XIcon />
      </Button>
    </ActionBar>
  )
}

export function ActionBarDemo() {
  const [selected, setSelected] = React.useState(["l02", "l03"])
  const [fixed, setFixed] = React.useState(false)

  const selectedIds = new Set(selected)

  function toggle(id: string, checked: boolean) {
    setSelected(
      checked ? [...selected, id] : selected.filter((other) => other !== id)
    )
  }

  return (
    <>
      <Variant
        title="Sticky, in a scroll area"
        note="Select a lesson to show the bar. It stays at the bottom while the list scrolls."
      >
        <div className="relative h-72 w-full max-w-md overflow-y-auto rounded-2xl border">
          <ul className="pbe-16 flex flex-col p-2">
            {lessons.map(({ id, title }) => (
              <li key={id} className="flex items-center gap-3 px-3 py-2.5">
                <Checkbox
                  id={`bar-${id}`}
                  checked={selectedIds.has(id)}
                  onCheckedChange={(checked) => toggle(id, checked)}
                />
                <Label htmlFor={`bar-${id}`}>{title}</Label>
              </li>
            ))}
          </ul>
          <Bar
            count={selected.length}
            position="sticky"
            onClear={() => setSelected([])}
          />
        </div>
      </Variant>
      <Variant
        title="Fixed to the window"
        note="The default. Turn it on to see it at the bottom of this window."
      >
        <div className="flex items-center gap-2">
          <Switch id="bar-fixed" checked={fixed} onCheckedChange={setFixed} />
          <Label htmlFor="bar-fixed">Show the fixed bar</Label>
        </div>
        <Bar
          count={fixed ? 3 : 0}
          position="fixed"
          onClear={() => setFixed(false)}
        />
      </Variant>
    </>
  )
}

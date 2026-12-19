"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import {
  ActionBar,
  ActionBarLabel,
  ActionBarSeparator,
} from "@workspace/ui/components/action-bar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Label } from "@workspace/ui/components/label"
import { Heading, Text } from "@workspace/ui/components/typography"

const courses = [
  {
    id: "a1",
    name: "Spanish A1",
    level: "Beginner",
    facts: "6 weeks, €49",
    tone: "mint",
  },
  {
    id: "a2",
    name: "Spanish A2",
    level: "Beginner",
    facts: "8 weeks, €69",
    tone: "mint",
  },
  {
    id: "b1",
    name: "Spanish B1",
    level: "Middle",
    facts: "10 weeks, €89",
    tone: "yellow",
  },
  {
    id: "talk",
    name: "Talk club",
    level: "Advanced",
    facts: "4 weeks, €39",
    tone: "pink",
  },
] as const

const MAX = 3

/** Course cards on a landing page. The bar counts the picks and starts the comparison. */
export function ActionBarCompare() {
  const id = React.useId()
  const [picked, setPicked] = React.useState<string[]>(["a1", "b1"])

  function toggle(course: string, checked: boolean) {
    setPicked(
      checked ? [...picked, course] : picked.filter((other) => other !== course)
    )
  }

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Compare the courses</Heading>
        <Text variant="muted">Pick two or three.</Text>
      </div>
      <div className="h-80 overflow-y-auto rounded-2xl border p-3">
        <ul className="pbe-16 grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-3">
          {courses.map(({ id: courseId, name, level, facts, tone }) => {
            const checked = picked.includes(courseId)
            return (
              <li
                key={courseId}
                className="flex glass flex-col items-start gap-2 rounded-2xl p-4"
              >
                <Badge variant={tone}>{level}</Badge>
                <span className="font-semibold">{name}</span>
                <Text variant="muted">{facts}</Text>
                <span className="flex items-center gap-2">
                  <Checkbox
                    id={`${id}-${courseId}`}
                    checked={checked}
                    disabled={!checked && picked.length >= MAX}
                    onCheckedChange={(next) => toggle(courseId, next)}
                  />
                  <Label htmlFor={`${id}-${courseId}`}>Compare</Label>
                </span>
              </li>
            )
          })}
        </ul>
        <ActionBar
          open={picked.length > 0}
          position="sticky"
          aria-label="Comparison"
        >
          <ActionBarLabel>
            {picked.length} of {MAX} picked
          </ActionBarLabel>
          <ActionBarSeparator />
          <Button size="sm" disabled={picked.length < 2}>
            Compare
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Clear the picks"
            onClick={() => setPicked([])}
          >
            <XIcon />
          </Button>
        </ActionBar>
      </div>
    </section>
  )
}

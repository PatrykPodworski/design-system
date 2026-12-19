"use client"

import * as React from "react"
import { RotateCcwIcon, XIcon } from "lucide-react"

import {
  ActionBar,
  ActionBarLabel,
  ActionBarSeparator,
} from "@workspace/ui/components/action-bar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  DataTable,
  type DataTableColumn,
} from "@workspace/ui/components/data-table"
import { Heading, Text } from "@workspace/ui/components/typography"

import { LESSON_TONES, lessons, type Lesson } from "../lessons"

const columns: DataTableColumn<Lesson>[] = [
  {
    id: "title",
    header: "Lesson",
    cell: (lesson) => lesson.title,
    sortValue: (lesson) => lesson.title,
  },
  {
    id: "score",
    header: "Score",
    cell: (lesson) => (lesson.score === null ? "" : `${lesson.score}%`),
    sortValue: (lesson) => lesson.score ?? -1,
    align: "end",
  },
  {
    id: "status",
    header: "Status",
    cell: (lesson) => (
      <Badge variant={LESSON_TONES[lesson.status]}>{lesson.status}</Badge>
    ),
  },
]

/** The lessons of a progress report. Selected rows get an action bar. */
export function DataTableLessons() {
  const [selected, setSelected] = React.useState<string[]>(["l04", "l05"])

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Your lessons</Heading>
        <Text variant="muted">Select the lessons you want to repeat.</Text>
      </div>
      <div className="flex flex-col gap-3">
        <DataTable
          label="Your lessons"
          columns={columns}
          rows={lessons}
          rowId={(lesson) => lesson.id}
          rowLabel={(lesson) => lesson.title}
          selectable
          selected={selected}
          onSelectedChange={setSelected}
          defaultSort={{ column: "score", direction: "ascending" }}
        />
        <ActionBar
          open={selected.length > 0}
          position="sticky"
          aria-label="Actions for the selected lessons"
        >
          <ActionBarLabel>{selected.length} selected</ActionBarLabel>
          <ActionBarSeparator />
          <Button size="sm">
            <RotateCcwIcon data-icon="inline-start" />
            Repeat
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Clear the selection"
            onClick={() => setSelected([])}
          >
            <XIcon />
          </Button>
        </ActionBar>
      </div>
    </section>
  )
}

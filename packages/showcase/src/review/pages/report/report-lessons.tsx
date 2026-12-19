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

import { LESSON_TONES, lessons, type Lesson } from "../../lessons"

const columns: DataTableColumn<Lesson>[] = [
  {
    id: "title",
    header: "Lesson",
    cell: (lesson) => lesson.title,
    sortValue: (lesson) => lesson.title,
  },
  {
    id: "week",
    header: "Week",
    cell: (lesson) => lesson.week,
    sortValue: (lesson) => lesson.week,
    align: "end",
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

export function ReportLessons() {
  const [selected, setSelected] = React.useState<string[]>([])

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading className="print:break-after-avoid">Lessons</Heading>
        <Text variant="muted" className="print:hidden">
          Select lessons to repeat them.
        </Text>
      </div>
      <DataTable
        label="Lessons"
        columns={columns}
        rows={lessons}
        rowId={(lesson) => lesson.id}
        rowLabel={(lesson) => lesson.title}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
      />
      <ActionBar
        open={selected.length > 0}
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
    </section>
  )
}

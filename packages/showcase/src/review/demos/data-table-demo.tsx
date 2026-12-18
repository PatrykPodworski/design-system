import { Badge } from "@workspace/ui/components/badge"
import {
  DataTable,
  type DataTableColumn,
} from "@workspace/ui/components/data-table"

import { LESSON_TONES, lessons, type Lesson } from "../lessons"
import { Variant } from "../variant"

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
    id: "minutes",
    header: "Minutes",
    cell: (lesson) => lesson.minutes,
    sortValue: (lesson) => lesson.minutes,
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

export function DataTableDemo() {
  return (
    <>
      <Variant
        title="Sortable"
        note="Click a header: up, down, then back to the first order. Status cannot be sorted."
      >
        <DataTable
          label="Lessons"
          className="w-full"
          columns={columns}
          rows={lessons.slice(0, 5)}
          rowId={(lesson) => lesson.id}
          defaultSort={{ column: "minutes", direction: "descending" }}
        />
      </Variant>
      <Variant title="With row selection and pages">
        <DataTable
          label="Lessons, with selection"
          className="w-full"
          columns={columns}
          rows={lessons}
          rowId={(lesson) => lesson.id}
          rowLabel={(lesson) => lesson.title}
          selectable
          defaultSelected={["l02", "l03"]}
          pageSize={4}
        />
      </Variant>
      <Variant title="Empty">
        <DataTable
          label="Lessons, none yet"
          className="w-full"
          columns={columns}
          rows={[]}
          rowId={(lesson) => lesson.id}
          empty="No lessons yet."
        />
      </Variant>
    </>
  )
}

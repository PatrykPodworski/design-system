import { Badge } from "@workspace/ui/components/badge"
import {
  DataTable,
  type DataTableColumn,
} from "@workspace/ui/components/data-table"
import { Heading, Text } from "@workspace/ui/components/typography"

import { ButtonLink } from "../../button-link"

type Course = {
  id: string
  name: string
  level: "Beginner" | "Middle" | "Advanced"
  starts: Date
  weeks: number
  price: number
}

const LEVEL_TONES = {
  Beginner: "mint",
  Middle: "yellow",
  Advanced: "pink",
} as const

const courses: Course[] = [
  {
    id: "a1",
    name: "Spanish A1",
    level: "Beginner",
    starts: new Date(2027, 0, 11),
    weeks: 6,
    price: 49,
  },
  {
    id: "a2",
    name: "Spanish A2",
    level: "Beginner",
    starts: new Date(2027, 1, 22),
    weeks: 8,
    price: 69,
  },
  {
    id: "b1",
    name: "Spanish B1",
    level: "Middle",
    starts: new Date(2027, 0, 25),
    weeks: 10,
    price: 89,
  },
  {
    id: "talk",
    name: "Talk club",
    level: "Advanced",
    starts: new Date(2027, 0, 4),
    weeks: 4,
    price: 39,
  },
]

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" })
const euro = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})

const columns: DataTableColumn<Course>[] = [
  {
    id: "name",
    header: "Course",
    cell: (course) => course.name,
    sortValue: (course) => course.name,
  },
  {
    id: "level",
    header: "Level",
    cell: (course) => (
      <Badge variant={LEVEL_TONES[course.level]}>{course.level}</Badge>
    ),
  },
  {
    id: "starts",
    header: "Starts",
    cell: (course) => day.format(course.starts),
    sortValue: (course) => course.starts.getTime(),
    align: "end",
  },
  {
    id: "price",
    header: "Price",
    cell: (course) => euro.format(course.price),
    sortValue: (course) => course.price,
    align: "end",
  },
]

/** The courses on a landing page. The visitor sorts by start date or by price. */
export function DataTableCourses() {
  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Courses that start soon</Heading>
        <Text variant="muted">Sort by the start date or by the price.</Text>
      </div>
      <DataTable
        label="Courses that start soon"
        columns={columns}
        rows={courses}
        rowId={(course) => course.id}
        defaultSort={{ column: "starts", direction: "ascending" }}
      />
      <ButtonLink href="#/review/data-table" className="self-start">
        Book a place
      </ButtonLink>
    </section>
  )
}

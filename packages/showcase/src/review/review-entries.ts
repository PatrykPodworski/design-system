import type * as React from "react"

import { ActionBarDemo } from "./demos/action-bar-demo"
import { DataListDemo } from "./demos/data-list-demo"
import { DataTableDemo } from "./demos/data-table-demo"
import { DatePickerDemo } from "./demos/date-picker-demo"
import { FileUploadDemo } from "./demos/file-upload-demo"
import { NumberFieldDemo } from "./demos/number-field-demo"
import { ProgressCircleDemo } from "./demos/progress-circle-demo"
import { StatDemo } from "./demos/stat-demo"
import { StepperDemo } from "./demos/stepper-demo"
import { TagDemo } from "./demos/tag-demo"
import { TagsInputDemo } from "./demos/tags-input-demo"
import { TimelineDemo } from "./demos/timeline-demo"
import { TokensDemo } from "./demos/tokens-demo"
import { ToolbarDemo } from "./demos/toolbar-demo"
import { TreeDemo } from "./demos/tree-demo"
import { TypographyDemo } from "./demos/typography-demo"
import { BlogPost } from "./pages/blog/blog-post"
import { LandingPage } from "./pages/landing/landing-page"
import { ReportPage } from "./pages/report/report-page"

export type ReviewEntry = {
  id: string
  title: string
  job: string
  Demo: React.ComponentType
}

export type ReviewPage = {
  id: string
  title: string
  job: string
  Page: React.ComponentType
}

export const componentEntries: ReviewEntry[] = [
  {
    id: "typography",
    title: "Typography",
    job: "Headings, text, links, quotes, lists, inline code and marks. Prose styles HTML that the page does not write itself.",
    Demo: TypographyDemo,
  },
  {
    id: "tag",
    title: "Tag",
    job: "A label that a person gave to a thing, such as a topic. It can be removed. A status uses a badge.",
    Demo: TagDemo,
  },
  {
    id: "tags-input",
    title: "Tags input",
    job: "A field that holds free-text tags.",
    Demo: TagsInputDemo,
  },
  {
    id: "number-field",
    title: "Number field",
    job: "A number that a person types or steps up and down.",
    Demo: NumberFieldDemo,
  },
  {
    id: "date-picker",
    title: "Date picker",
    job: "A field that opens a calendar, for one date or a range.",
    Demo: DatePickerDemo,
  },
  {
    id: "data-table",
    title: "Data table",
    job: "A table that sorts its rows, and can select them and split them into pages.",
    Demo: DataTableDemo,
  },
  {
    id: "data-list",
    title: "Data list",
    job: "Labels with their values, such as the facts of an order.",
    Demo: DataListDemo,
  },
  {
    id: "stat",
    title: "Stat",
    job: "One number with its label, and how it changed.",
    Demo: StatDemo,
  },
  {
    id: "stepper",
    title: "Stepper",
    job: "The steps of a process, and which one is current.",
    Demo: StepperDemo,
  },
  {
    id: "timeline",
    title: "Timeline",
    job: "Events in the order they happened.",
    Demo: TimelineDemo,
  },
  {
    id: "tree",
    title: "Tree",
    job: "A list with levels that open and close, such as folders and files.",
    Demo: TreeDemo,
  },
  {
    id: "file-upload",
    title: "File upload",
    job: "An area that takes dropped files or opens the file dialog, and lists the files.",
    Demo: FileUploadDemo,
  },
  {
    id: "progress-circle",
    title: "Progress circle",
    job: "Progress of a task in a small space, such as a row or a card.",
    Demo: ProgressCircleDemo,
  },
  {
    id: "toolbar",
    title: "Toolbar",
    job: "A row of controls for one area, such as an editor.",
    Demo: ToolbarDemo,
  },
  {
    id: "action-bar",
    title: "Action bar",
    job: "A bar that appears while items are selected, with the actions for them.",
    Demo: ActionBarDemo,
  },
]

export const tokenEntries: ReviewEntry[] = [
  {
    id: "tokens",
    title: "New tokens",
    job: "Motion, widths, the display size and the mark color.",
    Demo: TokensDemo,
  },
]

export const pageEntries: ReviewPage[] = [
  {
    id: "landing",
    title: "Landing page",
    job: "Typography, stepper, stat, timeline, data list, tag, progress circle, and a form with date picker, number field, tags input and file upload.",
    Page: LandingPage,
  },
  {
    id: "blog",
    title: "Blog post",
    job: "Prose, tag, stepper, data list and tree.",
    Page: BlogPost,
  },
  {
    id: "report",
    title: "Report (prints on A4)",
    job: "Stat, data table with action bar, progress circle, timeline, data list and toolbar.",
    Page: ReportPage,
  },
]

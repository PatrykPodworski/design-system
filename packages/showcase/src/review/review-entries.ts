import type * as React from "react"

import { TypographyArticle } from "./compositions/typography-article"
import { TypographySection } from "./compositions/typography-section"
import { TagPostCard } from "./compositions/tag-post-card"
import { TagFilters } from "./compositions/tag-filters"
import { TagsInputNewsletter } from "./compositions/tags-input-newsletter"
import { TagsInputShare } from "./compositions/tags-input-share"
import { NumberFieldGoal } from "./compositions/number-field-goal"
import { NumberFieldOrder } from "./compositions/number-field-order"
import { DatePickerTrial } from "./compositions/date-picker-trial"
import { DatePickerPause } from "./compositions/date-picker-pause"
import { DataTableLessons } from "./compositions/data-table-lessons"
import { DataTableCourses } from "./compositions/data-table-courses"
import { DataListBooking } from "./compositions/data-list-booking"
import { DataListTeacher } from "./compositions/data-list-teacher"
import { StatNumbers } from "./compositions/stat-numbers"
import { StatWeek } from "./compositions/stat-week"
import { StepperHow } from "./compositions/stepper-how"
import { StepperSignup } from "./compositions/stepper-signup"
import { TimelinePlan } from "./compositions/timeline-plan"
import { TimelineNews } from "./compositions/timeline-news"
import { TreeContents } from "./compositions/tree-contents"
import { TreeFiles } from "./compositions/tree-files"
import { FileUploadHomework } from "./compositions/file-upload-homework"
import { FileUploadTeacher } from "./compositions/file-upload-teacher"
import { ProgressCircleNext } from "./compositions/progress-circle-next"
import { ProgressCircleWeeks } from "./compositions/progress-circle-weeks"
import { ToolbarEditor } from "./compositions/toolbar-editor"
import { ToolbarReport } from "./compositions/toolbar-report"
import { ActionBarWords } from "./compositions/action-bar-words"
import { ActionBarCompare } from "./compositions/action-bar-compare"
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

export type Composition = {
  title: string
  note: string
  Example: React.ComponentType
}

export type ReviewEntry = {
  id: string
  title: string
  job: string
  Demo: React.ComponentType
  /** Examples of the component in use, as on a real page. */
  /** A component has at least two. The tokens entry has none. */
  compositions: [] | [Composition, Composition, ...Composition[]]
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
    compositions: [
      {
        title: "An article opening",
        note: "Kind, title, lead, byline, then text with a link, a mark, a quote and code.",
        Example: TypographyArticle,
      },
      {
        title: "A landing page section",
        note: "Heading and lead, a numbered list in a card, small text and a caption.",
        Example: TypographySection,
      },
    ],
  },
  {
    id: "tag",
    title: "Tag",
    job: "A label that a person adds and can remove, such as a topic or a filter. It can have a tone. A label that the page sets is a badge.",
    Demo: TagDemo,
    compositions: [
      {
        title: "Topics on post cards",
        note: "Each topic has its own tone.",
        Example: TagPostCard,
      },
      {
        title: "Active filters above a list",
        note: "Remove a filter to see the list change.",
        Example: TagFilters,
      },
    ],
  },
  {
    id: "tags-input",
    title: "Tags input",
    job: "A field that holds free-text tags.",
    Demo: TagsInputDemo,
    compositions: [
      {
        title: "Newsletter form",
        note: "The reader names topics in free text.",
        Example: TagsInputNewsletter,
      },
      {
        title: "Form with a limit",
        note: "More than three tags is an error. Remove one to clear it.",
        Example: TagsInputShare,
      },
    ],
  },
  {
    id: "number-field",
    title: "Number field",
    job: "A number that a person types or steps up and down.",
    Demo: NumberFieldDemo,
    compositions: [
      {
        title: "A goal with a result",
        note: "Change the minutes: the text under the field follows.",
        Example: NumberFieldGoal,
      },
      {
        title: "An order with a total",
        note: "Change the places: the total follows.",
        Example: NumberFieldOrder,
      },
    ],
  },
  {
    id: "date-picker",
    title: "Date picker",
    job: "A field that opens a calendar, for one date or a range.",
    Demo: DatePickerDemo,
    compositions: [
      {
        title: "Booking form",
        note: "One day, next to a text field and a segmented choice.",
        Example: DatePickerTrial,
      },
      {
        title: "A range with a rule",
        note: "A pause longer than 14 days shows an error.",
        Example: DatePickerPause,
      },
    ],
  },
  {
    id: "data-table",
    title: "Data table",
    job: "A table that sorts its rows, and can select them and split them into pages.",
    Demo: DataTableDemo,
    compositions: [
      {
        title: "Lessons with an action bar",
        note: "Select rows: the bar counts them. Sort by score.",
        Example: DataTableLessons,
      },
      {
        title: "Courses on a landing page",
        note: "Sort by start date or price. Tones mark the level.",
        Example: DataTableCourses,
      },
    ],
  },
  {
    id: "data-list",
    title: "Data list",
    job: "Labels with their values, such as the facts of an order.",
    Demo: DataListDemo,
    compositions: [
      {
        title: "Booking confirmation",
        note: "Facts in a card with lines, and a state badge.",
        Example: DataListBooking,
      },
      {
        title: "Teacher profile",
        note: "Stacked labels in columns that wrap.",
        Example: DataListTeacher,
      },
    ],
  },
  {
    id: "stat",
    title: "Stat",
    job: "One number with its label, and how it changed.",
    Demo: StatDemo,
    compositions: [
      {
        title: "Numbers on a landing page",
        note: "One group with a description under each number.",
        Example: StatNumbers,
      },
      {
        title: "Weekly summary",
        note: "A group in a card, each number with its change.",
        Example: StatWeek,
      },
    ],
  },
  {
    id: "stepper",
    title: "Stepper",
    job: "The steps of a process, and which one is current.",
    Demo: StepperDemo,
    compositions: [
      {
        title: '"How it works"',
        note: "No state: the steps explain a process.",
        Example: StepperHow,
      },
      {
        title: "Sign-up in three steps",
        note: "Back and Next move the current step.",
        Example: StepperSignup,
      },
    ],
  },
  {
    id: "timeline",
    title: "Timeline",
    job: "Events in the order they happened.",
    Demo: TimelineDemo,
    compositions: [
      {
        title: "Course plan",
        note: "One item for each week, with a tone for its topic.",
        Example: TimelinePlan,
      },
      {
        title: '"What is new"',
        note: "Dates and icons, in a card.",
        Example: TimelineNews,
      },
    ],
  },
  {
    id: "tree",
    title: "Tree",
    job: "A list with levels that open and close, such as folders and files.",
    Demo: TreeDemo,
    compositions: [
      {
        title: "Contents of a guide",
        note: "Pick a page: the text beside the tree follows.",
        Example: TreeContents,
      },
      {
        title: "Files of a course",
        note: "With icons, in a card.",
        Example: TreeFiles,
      },
    ],
  },
  {
    id: "file-upload",
    title: "File upload",
    job: "An area that takes dropped files or opens the file dialog, and lists the files.",
    Demo: FileUploadDemo,
    compositions: [
      {
        title: "Homework form",
        note: "Several files with limits. A wrong file shows an error.",
        Example: FileUploadHomework,
      },
      {
        title: "Job form",
        note: "One PDF, already chosen. Remove it to turn the button off.",
        Example: FileUploadTeacher,
      },
    ],
  },
  {
    id: "progress-circle",
    title: "Progress circle",
    job: "Progress of a task in a small space, such as a row or a card.",
    Demo: ProgressCircleDemo,
    compositions: [
      {
        title: "Next lesson card",
        note: "The large circle with text inside.",
        Example: ProgressCircleNext,
      },
      {
        title: "Rows of a report",
        note: "The small circle in each row.",
        Example: ProgressCircleWeeks,
      },
    ],
  },
  {
    id: "toolbar",
    title: "Toolbar",
    job: "A row of controls for one area, such as an editor.",
    Demo: ToolbarDemo,
    compositions: [
      {
        title: "Note editor",
        note: "In a card, with toggles that change the text.",
        Example: ToolbarEditor,
      },
      {
        title: "Actions of a document",
        note: "Text buttons and a link, on glass.",
        Example: ToolbarReport,
      },
    ],
  },
  {
    id: "action-bar",
    title: "Action bar",
    job: "A bar that appears while items are selected, with the actions for them.",
    Demo: ActionBarDemo,
    compositions: [
      {
        title: "Saved words",
        note: "Sticky in a list that scrolls.",
        Example: ActionBarWords,
      },
      {
        title: "Compare courses",
        note: "The bar counts the picks. Compare needs two.",
        Example: ActionBarCompare,
      },
    ],
  },
]

export const tokenEntries: ReviewEntry[] = [
  {
    id: "tokens",
    title: "New tokens",
    job: "Motion, widths, the display size and the mark color.",
    Demo: TokensDemo,
    compositions: [],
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

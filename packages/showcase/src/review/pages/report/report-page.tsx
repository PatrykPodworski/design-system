"use client"

import { PrinterIcon } from "lucide-react"

import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"
import { PageBar } from "@workspace/ui/components/page-bar"
import { PageHeader } from "@workspace/ui/components/page-header"
import {
  Toolbar,
  ToolbarButton,
  ToolbarLink,
  ToolbarSeparator,
} from "@workspace/ui/components/toolbar"
import { Heading, Text } from "@workspace/ui/components/typography"

import { BackLink } from "../back-link"
import { ReportLessons } from "./report-lessons"
import { ReportSummary } from "./report-summary"
import { ReportWeeks } from "./report-weeks"

/** A sample report that prints on A4, built from the new components. */
export function ReportPage() {
  return (
    <>
      <PageBar className="print:hidden">
        <div className="mx-auto flex max-w-page items-center gap-2">
          <BackLink />
          <span className="me-auto font-semibold">Despacio</span>
        </div>
      </PageBar>
      <PageHeader>
        <div className="mx-auto flex max-w-page flex-wrap items-end gap-x-16 gap-y-8">
          <div className="flex flex-999 basis-96 flex-col gap-4">
            <Heading level={1}>Progress report, December 2026</Heading>
            <Text variant="lead">
              Half of the course is done. The scores are high, and the time in
              lessons went down in the last week.
            </Text>
          </div>
          <DataList className="flex-1 basis-64">
            <DataListItem>
              <DataListLabel>Student</DataListLabel>
              <DataListValue>Marta Nowak</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Course</DataListLabel>
              <DataListValue>Spanish A1</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Period</DataListLabel>
              <DataListValue>1 to 18 December</DataListValue>
            </DataListItem>
          </DataList>
        </div>
      </PageHeader>
      <main className="px-6 py-12 md:py-16 print:p-0">
        <div className="mx-auto flex max-w-page flex-col gap-12">
          <Toolbar aria-label="Report" className="print:hidden">
            <ToolbarButton onClick={() => window.print()}>
              <PrinterIcon data-icon="inline-start" />
              Print or save as PDF
            </ToolbarButton>
            <ToolbarSeparator />
            <ToolbarLink href="#/review/pages/report">
              November report
            </ToolbarLink>
          </Toolbar>
          <ReportSummary />
          <ReportWeeks />
          <ReportLessons />
        </div>
      </main>
    </>
  )
}

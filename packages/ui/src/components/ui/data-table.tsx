"use client"

import * as React from "react"
import { cn } from "cn"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
} from "lucide-react"

import { Button } from "#/components/ui/button"
import { Checkbox } from "#/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table"

type SortDirection = "ascending" | "descending"

type DataTableSort = {
  column: string
  direction: SortDirection
}

type DataTableColumn<Row> = {
  id: string
  header: string
  cell: (row: Row) => React.ReactNode
  /** The value to sort by. Without it the column cannot be sorted. */
  sortValue?: (row: Row) => string | number
  align?: "start" | "end"
}

type DataTableLabels = {
  previousPage: string
  nextPage: string
  page: (page: number, pageCount: number) => string
  selectAll: string
  selectRow: (rowLabel: string) => string
  selected: (count: number, total: number) => string
}

function withDefaultLabels({
  previousPage = "Previous page",
  nextPage = "Next page",
  page = (number, pageCount) => `Page ${number} of ${pageCount}`,
  selectAll = "Select all rows",
  selectRow = (rowLabel) => `Select ${rowLabel}`,
  selected = (count, total) => `${count} of ${total} selected`,
}: Partial<DataTableLabels> = {}): DataTableLabels {
  return { previousPage, nextPage, page, selectAll, selectRow, selected }
}

type DataTableProps<Row> = {
  columns: DataTableColumn<Row>[]
  rows: Row[]
  rowId: (row: Row) => string
  /** Names the table for a screen reader. */
  label: string
  defaultSort?: DataTableSort
  /** Shows a checkbox on each row. `rowLabel` names the row for a screen reader. */
  selectable?: boolean
  rowLabel?: (row: Row) => string
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (selected: string[]) => void
  /** Splits the rows into pages of this size. */
  pageSize?: number
  empty?: React.ReactNode
  /** Replaces the English text of the controls. Labels left out stay in English. */
  labels?: Partial<DataTableLabels>
  className?: string
}

const collator = new Intl.Collator(undefined, { numeric: true })

function sortRows<Row>(
  rows: Row[],
  columns: DataTableColumn<Row>[],
  sort: DataTableSort | undefined
) {
  const sortValue = columns.find(({ id }) => id === sort?.column)?.sortValue
  if (!sort || !sortValue) return rows
  const sign = sort.direction === "ascending" ? 1 : -1

  return [...rows].sort((a, b) => {
    const left = sortValue(a)
    const right = sortValue(b)
    if (typeof left === "number" && typeof right === "number") {
      return (left - right) * sign
    }
    return collator.compare(String(left), String(right)) * sign
  })
}

function nextSort(
  sort: DataTableSort | undefined,
  column: string
): DataTableSort | undefined {
  if (sort?.column !== column) return { column, direction: "ascending" }
  if (sort.direction === "ascending") return { column, direction: "descending" }
  return undefined
}

type DataTableSortButtonProps = {
  direction: SortDirection | undefined
  onClick: () => void
  children: React.ReactNode
}

function DataTableSortButton({
  direction,
  onClick,
  children,
}: DataTableSortButtonProps) {
  let Icon = ChevronsUpDownIcon
  if (direction === "ascending") Icon = ArrowUpIcon
  if (direction === "descending") Icon = ArrowDownIcon

  return (
    <button
      type="button"
      data-slot="data-table-sort"
      className="-mx-2 inline-flex h-7 items-center gap-1 rounded-md px-2 font-semibold outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:bg-muted data-sorted:text-foreground"
      data-sorted={direction ? "" : undefined}
      onClick={onClick}
    >
      {children}
      <Icon aria-hidden="true" className="size-3.5 shrink-0 print:hidden" />
    </button>
  )
}

type DataTablePagerProps = {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  labels: DataTableLabels
}

function DataTablePager({
  page,
  pageCount,
  onPageChange,
  labels,
}: DataTablePagerProps) {
  return (
    <div className="ms-auto flex items-center gap-2">
      <span className="tabular-nums">{labels.page(page + 1, pageCount)}</span>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={labels.previousPage}
        className="print:hidden"
        disabled={page === 0}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon />
      </Button>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={labels.nextPage}
        className="print:hidden"
        disabled={page >= pageCount - 1}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRightIcon />
      </Button>
    </div>
  )
}

/** A table that sorts its rows, and can select them and split them into pages. */
function DataTable<Row>({
  columns,
  rows,
  rowId,
  label,
  defaultSort,
  selectable = false,
  rowLabel = rowId,
  selected,
  defaultSelected = [],
  onSelectedChange,
  pageSize,
  empty = "Nothing to show.",
  labels,
  className,
}: DataTableProps<Row>) {
  const text = withDefaultLabels(labels)
  const [sort, setSort] = React.useState(defaultSort)
  const [requestedPage, setRequestedPage] = React.useState(0)
  const [innerSelected, setInnerSelected] = React.useState(defaultSelected)
  const chosen = selected ?? innerSelected

  const sorted = sortRows(rows, columns, sort)
  const pageCount = pageSize
    ? Math.max(1, Math.ceil(rows.length / pageSize))
    : 1
  const page = Math.min(requestedPage, pageCount - 1)
  const visible = pageSize
    ? sorted.slice(page * pageSize, (page + 1) * pageSize)
    : sorted

  function select(next: string[]) {
    setInnerSelected(next)
    onSelectedChange?.(next)
  }

  function toggleRow(id: string, checked: boolean) {
    select(checked ? [...chosen, id] : chosen.filter((other) => other !== id))
  }

  const chosenIds = new Set(chosen)
  const allSelected = rows.length > 0 && chosen.length === rows.length
  const paged = pageSize !== undefined

  return (
    <div
      data-slot="data-table"
      className={cn(
        "glass overflow-clip rounded-2xl text-sm in-data-[slot=card]:rounded-none in-data-[slot=card]:bg-none in-data-[slot=card]:shadow-none",
        className
      )}
    >
      <Table aria-label={label}>
        <TableHeader>
          <TableRow>
            {selectable && (
              <TableHead className="w-0 print:hidden">
                <Checkbox
                  aria-label={text.selectAll}
                  checked={allSelected}
                  indeterminate={chosen.length > 0 && !allSelected}
                  onCheckedChange={(checked) =>
                    select(checked ? rows.map(rowId) : [])
                  }
                />
              </TableHead>
            )}
            {columns.map((column) => {
              const direction =
                sort?.column === column.id ? sort.direction : undefined
              return (
                <TableHead
                  key={column.id}
                  aria-sort={
                    column.sortValue ? (direction ?? "none") : undefined
                  }
                  className={cn(column.align === "end" && "text-end")}
                >
                  {column.sortValue ? (
                    <DataTableSortButton
                      direction={direction}
                      onClick={() => setSort(nextSort(sort, column.id))}
                    >
                      {column.header}
                    </DataTableSortButton>
                  ) : (
                    column.header
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="h-24 text-center text-muted-foreground"
              >
                {empty}
              </TableCell>
            </TableRow>
          )}
          {visible.map((row) => {
            const id = rowId(row)
            const isSelected = chosenIds.has(id)
            return (
              <TableRow
                key={id}
                data-state={isSelected ? "selected" : undefined}
              >
                {selectable && (
                  <TableCell className="w-0 print:hidden">
                    <Checkbox
                      aria-label={text.selectRow(rowLabel(row))}
                      checked={isSelected}
                      onCheckedChange={(checked) => toggleRow(id, checked)}
                    />
                  </TableCell>
                )}
                {columns.map((column, index) => (
                  <TableCell
                    key={column.id}
                    className={cn(
                      index === 0 && "font-semibold",
                      column.align === "end" && "text-end tabular-nums"
                    )}
                  >
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      {(selectable || paged) && (
        <div
          data-slot="data-table-footer"
          className={cn(
            "flex min-h-12 flex-wrap items-center gap-x-4 gap-y-2 border-t px-7 py-2 text-muted-foreground",
            !paged && "print:hidden"
          )}
        >
          {selectable && (
            <span aria-live="polite" className="tabular-nums print:hidden">
              {text.selected(chosen.length, rows.length)}
            </span>
          )}
          {paged && (
            <DataTablePager
              page={page}
              pageCount={pageCount}
              onPageChange={setRequestedPage}
              labels={text}
            />
          )}
        </div>
      )}
    </div>
  )
}

export {
  DataTable,
  type DataTableColumn,
  type DataTableLabels,
  type DataTableSort,
}

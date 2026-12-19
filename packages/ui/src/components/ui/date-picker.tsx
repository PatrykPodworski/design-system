"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarIcon } from "lucide-react"
import { type DateRange } from "react-day-picker"

import { Calendar } from "#/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#/components/ui/popover"

type DateFormat = Intl.DateTimeFormatOptions

const DEFAULT_FORMAT: DateFormat = {
  day: "numeric",
  month: "short",
  year: "numeric",
}

function useDateFormatter(locale?: string, format?: DateFormat) {
  return React.useMemo(
    () => new Intl.DateTimeFormat(locale, format ?? DEFAULT_FORMAT),
    [locale, format]
  )
}

type DatePickerTriggerProps = React.ComponentProps<typeof PopoverTrigger> & {
  empty: boolean
}

function DatePickerTrigger({
  className,
  empty,
  children,
  ...props
}: DatePickerTriggerProps) {
  return (
    <PopoverTrigger
      data-slot="date-picker-trigger"
      data-placeholder={empty || undefined}
      className={cn(
        "flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-card/60 px-3 text-base whitespace-nowrap tabular-nums transition-colors outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive not-focus-visible:aria-invalid:ring-[3px] not-focus-visible:aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-2 data-placeholder:text-muted-foreground md:text-sm dark:hover:bg-card dark:not-focus-visible:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <CalendarIcon
        aria-hidden="true"
        className="pointer-events-none size-4 shrink-0 text-muted-foreground"
      />
    </PopoverTrigger>
  )
}

type PickerFieldProps = Omit<
  React.ComponentProps<typeof PopoverTrigger>,
  "value" | "defaultValue" | "children"
> & {
  placeholder?: string
  /** A BCP 47 tag such as "en-GB". Without it the browser's language is used. */
  locale?: string
  format?: DateFormat
}

type DatePickerProps = PickerFieldProps & {
  value?: Date
  defaultValue?: Date
  onValueChange?: (value: Date | undefined) => void
  calendarProps?: Omit<
    React.ComponentProps<typeof Calendar>,
    "mode" | "selected" | "onSelect"
  >
}

function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  locale,
  format,
  calendarProps,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const date = value ?? inner
  const formatter = useDateFormatter(locale, format)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <DatePickerTrigger empty={!date} {...props}>
        {date ? formatter.format(date) : placeholder}
      </DatePickerTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          {...calendarProps}
          mode="single"
          selected={date}
          defaultMonth={date}
          onSelect={(next: Date | undefined) => {
            setInner(next)
            onValueChange?.(next)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

type DateRangePickerProps = PickerFieldProps & {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange | undefined) => void
  calendarProps?: Omit<
    React.ComponentProps<typeof Calendar>,
    "mode" | "selected" | "onSelect"
  >
}

function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick dates",
  locale,
  format,
  calendarProps,
  ...props
}: DateRangePickerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const range = value ?? inner
  const formatter = useDateFormatter(locale, format)

  let label = placeholder
  if (range?.from && range.to) {
    label = formatter.formatRange(range.from, range.to)
  } else if (range?.from) {
    label = formatter.format(range.from)
  }

  return (
    <Popover>
      <DatePickerTrigger empty={!range?.from} {...props}>
        {label}
      </DatePickerTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          {...calendarProps}
          mode="range"
          selected={range}
          defaultMonth={range?.from}
          onSelect={(next: DateRange | undefined) => {
            setInner(next)
            onValueChange?.(next)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }

"use client"

import * as React from "react"

import { Alert, AlertDescription } from "@workspace/ui/components/alert"
import { Button } from "@workspace/ui/components/button"
import { DateRangePicker } from "@workspace/ui/components/date-picker"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@workspace/ui/components/field"
import { Heading, Text } from "@workspace/ui/components/typography"

const DAY = 24 * 60 * 60 * 1000

type Range = React.ComponentProps<typeof DateRangePicker>["value"]

/** A range with a result: the days between the two dates do not count. */
export function DatePickerPause() {
  const id = React.useId()
  const [range, setRange] = React.useState<Range>({
    from: new Date(2026, 11, 24),
    to: new Date(2027, 0, 2),
  })
  const days =
    range?.from && range.to
      ? Math.round((range.to.getTime() - range.from.getTime()) / DAY) + 1
      : 0

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Pause the course</Heading>
        <Text variant="muted">
          Your days in a row stay as they are during a pause.
        </Text>
      </div>
      <Field className="max-w-80">
        <FieldLabel htmlFor={`${id}-pause`}>Pause from and to</FieldLabel>
        <DateRangePicker
          id={`${id}-pause`}
          value={range}
          onValueChange={setRange}
          locale="en-GB"
        />
        <FieldDescription>At most 14 days.</FieldDescription>
      </Field>
      {days > 14 ? (
        <Alert variant="destructive">
          <AlertDescription>
            {days} days is too long. Pick 14 days or fewer.
          </AlertDescription>
        </Alert>
      ) : (
        <Text aria-live="polite">
          {days > 0 ? `The pause is ${days} days long.` : "Pick both dates."}
        </Text>
      )}
      <Button className="self-start" disabled={days === 0 || days > 14}>
        Pause the course
      </Button>
    </section>
  )
}

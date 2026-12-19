"use client"

import * as React from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@workspace/ui/components/field"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@workspace/ui/components/number-field"

const COURSE_MINUTES = 24 * 15

/** A setting with a result: the minutes a day decide when the course ends. */
export function NumberFieldGoal() {
  const id = React.useId()
  const [minutes, setMinutes] = React.useState<number | null>(15)
  const days = Math.ceil(COURSE_MINUTES / (minutes || 5))

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your daily goal</CardTitle>
        <CardDescription>You can change it at any time.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field className="max-w-44">
          <FieldLabel htmlFor={`${id}-minutes`}>Minutes a day</FieldLabel>
          <NumberField
            id={`${id}-minutes`}
            value={minutes}
            onValueChange={setMinutes}
            min={5}
            max={60}
            step={5}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <FieldDescription aria-live="polite">
            You finish the course in {days} days.
          </FieldDescription>
        </Field>
      </CardContent>
    </Card>
  )
}

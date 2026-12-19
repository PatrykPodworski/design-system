import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { DatePicker } from "@workspace/ui/components/date-picker"
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/toggle-group"

/** A booking form: a name, one day and the part of the day. */
export function DatePickerTrial() {
  const id = React.useId()

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Book a trial lesson</CardTitle>
        <CardDescription>
          It is free and takes 20 minutes. A teacher calls you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
            <Input id={`${id}-name`} autoComplete="name" />
          </Field>
          <Field className="max-w-64">
            <FieldLabel htmlFor={`${id}-day`}>Day</FieldLabel>
            <DatePicker id={`${id}-day`} placeholder="Pick a day" />
          </Field>
          <div className="grid justify-items-start gap-2">
            <Label id={`${id}-time`}>Part of the day</Label>
            <ToggleGroup
              variant="segmented"
              defaultValue={["evening"]}
              aria-labelledby={`${id}-time`}
            >
              <ToggleGroupItem value="morning">Morning</ToggleGroupItem>
              <ToggleGroupItem value="afternoon">Afternoon</ToggleGroupItem>
              <ToggleGroupItem value="evening">Evening</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button>Book the lesson</Button>
      </CardFooter>
    </Card>
  )
}

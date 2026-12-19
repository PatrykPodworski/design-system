import * as React from "react"

import {
  DatePicker,
  DateRangePicker,
} from "@workspace/ui/components/date-picker"
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field"

import { Variant } from "../variant"

const START = new Date(2027, 0, 11)
const END = new Date(2027, 1, 19)

export function DatePickerDemo() {
  const id = React.useId()
  return (
    <>
      <Variant title="One date, empty">
        <Field className="w-56">
          <FieldLabel htmlFor={`${id}-date-empty`}>Start date</FieldLabel>
          <DatePicker id={`${id}-date-empty`} />
        </Field>
      </Variant>
      <Variant title="One date, chosen">
        <Field className="w-56">
          <FieldLabel htmlFor={`${id}-date-chosen`}>Start date</FieldLabel>
          <DatePicker id={`${id}-date-chosen`} defaultValue={START} />
        </Field>
      </Variant>
      <Variant title="A range">
        <Field className="w-72">
          <FieldLabel htmlFor={`${id}-date-range`}>Course dates</FieldLabel>
          <DateRangePicker
            id={`${id}-date-range`}
            defaultValue={{ from: START, to: END }}
          />
        </Field>
      </Variant>
      <Variant
        title="Other language and format"
        note='locale="pl-PL" with a long month.'
      >
        <Field className="w-56">
          <FieldLabel htmlFor={`${id}-date-locale`}>Start date</FieldLabel>
          <DatePicker
            id={`${id}-date-locale`}
            defaultValue={START}
            locale="pl-PL"
            format={{ day: "numeric", month: "long", year: "numeric" }}
          />
        </Field>
      </Variant>
      <Variant title="Invalid">
        <Field className="w-56" data-invalid>
          <FieldLabel htmlFor={`${id}-date-invalid`}>Start date</FieldLabel>
          <DatePicker id={`${id}-date-invalid`} aria-invalid />
          <FieldError>Pick a start date.</FieldError>
        </Field>
      </Variant>
      <Variant title="Disabled">
        <Field className="w-56" data-disabled>
          <FieldLabel htmlFor={`${id}-date-disabled`}>Start date</FieldLabel>
          <DatePicker
            id={`${id}-date-disabled`}
            defaultValue={START}
            disabled
          />
        </Field>
      </Variant>
    </>
  )
}

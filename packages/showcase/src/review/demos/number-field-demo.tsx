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

import { Variant } from "../variant"

export function NumberFieldDemo() {
  return (
    <>
      <Variant title="Default">
        <Field className="w-40">
          <FieldLabel htmlFor="number-default">Minutes a day</FieldLabel>
          <NumberField id="number-default" defaultValue={15}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
      </Variant>
      <Variant
        title="With limits and a step"
        note="From 5 to 60, in steps of 5."
      >
        <Field className="w-40">
          <FieldLabel htmlFor="number-limits">Minutes a day</FieldLabel>
          <NumberField
            id="number-limits"
            defaultValue={60}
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
          <FieldDescription>The plus button is off at 60.</FieldDescription>
        </Field>
      </Variant>
      <Variant title="Currency format">
        <Field className="w-48">
          <FieldLabel htmlFor="number-price">Price</FieldLabel>
          <NumberField
            id="number-price"
            defaultValue={49}
            min={0}
            format={{ style: "currency", currency: "EUR" }}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
      </Variant>
      <Variant title="Without buttons">
        <Field className="w-32">
          <FieldLabel htmlFor="number-plain">Seats</FieldLabel>
          <NumberField id="number-plain" defaultValue={2} min={1}>
            <NumberFieldGroup>
              <NumberFieldInput className="text-start" />
            </NumberFieldGroup>
          </NumberField>
        </Field>
      </Variant>
      <Variant title="Disabled">
        <Field className="w-40" data-disabled>
          <FieldLabel htmlFor="number-disabled">Minutes a day</FieldLabel>
          <NumberField id="number-disabled" defaultValue={15} disabled>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
      </Variant>
    </>
  )
}

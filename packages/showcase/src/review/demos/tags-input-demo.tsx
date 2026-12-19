import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/field"
import { TagsInput } from "@workspace/ui/components/tags-input"

import { Variant } from "../variant"

export function TagsInputDemo() {
  const id = React.useId()
  return (
    <>
      <Variant title="Empty">
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor={`${id}-tags-empty`}>Topics</FieldLabel>
          <TagsInput id={`${id}-tags-empty`} placeholder="Add a topic" />
          <FieldDescription>
            Press Enter or a comma after each topic.
          </FieldDescription>
        </Field>
      </Variant>
      <Variant
        title="With tags"
        note="Backspace in the empty field removes the last tag."
      >
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor={`${id}-tags-filled`}>Topics</FieldLabel>
          <TagsInput
            id={`${id}-tags-filled`}
            defaultValue={["Grammar", "Travel", "Food", "Small talk"]}
          />
        </Field>
      </Variant>
      <Variant title="Invalid">
        <Field className="w-full max-w-sm" data-invalid>
          <FieldLabel htmlFor={`${id}-tags-invalid`}>Topics</FieldLabel>
          <TagsInput
            id={`${id}-tags-invalid`}
            aria-invalid
            placeholder="Add a topic"
          />
          <FieldError>Add at least one topic.</FieldError>
        </Field>
      </Variant>
      <Variant title="Disabled">
        <Field className="w-full max-w-sm" data-disabled>
          <FieldLabel htmlFor={`${id}-tags-disabled`}>Topics</FieldLabel>
          <TagsInput
            id={`${id}-tags-disabled`}
            disabled
            defaultValue={["Grammar", "Travel"]}
          />
        </Field>
      </Variant>
    </>
  )
}

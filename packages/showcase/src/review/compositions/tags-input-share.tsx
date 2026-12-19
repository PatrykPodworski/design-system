"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import { TagsInput } from "@workspace/ui/components/tags-input"
import { Textarea } from "@workspace/ui/components/textarea"
import { Heading, Text } from "@workspace/ui/components/typography"

const MAX_TAGS = 3

/** A form under a blog post. The tags have a limit, and the field shows the error. */
export function TagsInputShare() {
  const id = React.useId()
  const [tags, setTags] = React.useState(["Madrid", "Food", "Phrases", "Tips"])
  const tooMany = tags.length > MAX_TAGS

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Share your own tip</Heading>
        <Text variant="muted">We publish the best tips each month.</Text>
      </div>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={`${id}-tip`}>Your tip</FieldLabel>
          <Textarea
            id={`${id}-tip`}
            defaultValue="Order the menú del día at lunch. It is cheap, and you hear the same phrases each day."
          />
        </Field>
        <Field data-invalid={tooMany}>
          <FieldLabel htmlFor={`${id}-tags`}>Tags</FieldLabel>
          <TagsInput
            id={`${id}-tags`}
            value={tags}
            onValueChange={setTags}
            aria-invalid={tooMany}
            placeholder="Add a tag"
          />
          {tooMany && (
            <FieldError>
              Use at most {MAX_TAGS} tags. Remove {tags.length - MAX_TAGS}.
            </FieldError>
          )}
        </Field>
      </FieldGroup>
      <Button className="self-start" disabled={tooMany}>
        Send the tip
      </Button>
    </section>
  )
}

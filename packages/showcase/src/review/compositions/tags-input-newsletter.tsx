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
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { TagsInput } from "@workspace/ui/components/tags-input"

/** A newsletter form. The reader names the topics in free text. */
export function TagsInputNewsletter() {
  const id = React.useId()

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>One Spanish tip each Friday</CardTitle>
        <CardDescription>Tell us what you want to read about.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
            <Input
              id={`${id}-email`}
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-topics`}>Topics</FieldLabel>
            <TagsInput
              id={`${id}-topics`}
              defaultValue={["Travel", "Food"]}
              placeholder="Add a topic"
            />
            <FieldDescription>
              Press Enter or a comma after each topic.
            </FieldDescription>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button>Send me the tips</Button>
      </CardFooter>
    </Card>
  )
}

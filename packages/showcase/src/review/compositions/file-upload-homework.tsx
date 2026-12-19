"use client"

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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
} from "@workspace/ui/components/file-upload"
import { Textarea } from "@workspace/ui/components/textarea"

const MAX_SIZE = 2 * 1024 * 1024

/** A homework form: a note and several files, with a limit on type and size. */
export function FileUploadHomework() {
  const id = React.useId()
  const [rejected, setRejected] = React.useState<string[]>([])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Send your homework</CardTitle>
        <CardDescription>
          Week 2: write five sentences about your city.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-note`}>Note for the teacher</FieldLabel>
            <Textarea id={`${id}-note`} placeholder="What was hard for you?" />
          </Field>
          <Field data-invalid={rejected.length > 0}>
            <FieldLabel htmlFor={`${id}-files`}>Your pages</FieldLabel>
            <FileUpload
              multiple
              accept="image/*,.pdf"
              maxSize={MAX_SIZE}
              onValueChange={() => setRejected([])}
              onReject={(files) => setRejected(files.map((file) => file.name))}
            >
              <FileUploadDropzone
                inputProps={{
                  id: `${id}-files`,
                  "aria-invalid": rejected.length > 0,
                }}
              />
              <FileUploadList />
            </FileUpload>
            {rejected.length > 0 ? (
              <FieldError>
                Not added: {rejected.join(", ")}. Use a photo or a PDF up to 2
                MB.
              </FieldError>
            ) : (
              <FieldDescription>
                Photos or PDF files, up to 2 MB each.
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button>Send to Lucía</Button>
      </CardFooter>
    </Card>
  )
}

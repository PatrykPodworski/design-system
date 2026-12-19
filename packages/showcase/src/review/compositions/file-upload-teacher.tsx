"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
} from "@workspace/ui/components/file-upload"
import { Input } from "@workspace/ui/components/input"
import { Heading, Text } from "@workspace/ui/components/typography"

function sampleFile() {
  return [
    new File([new Uint8Array(312_000)], "lucia-ortega-cv.pdf", {
      type: "application/pdf",
    }),
  ]
}

/** A job form on a careers page: one PDF, already chosen. */
export function FileUploadTeacher() {
  const id = React.useId()
  const [files, setFiles] = React.useState(sampleFile)

  return (
    <section className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Teach with us</Heading>
        <Text variant="muted">We answer in five working days.</Text>
      </div>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
          <Input
            id={`${id}-name`}
            autoComplete="name"
            defaultValue="Lucía Ortega"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-cv`}>Your CV</FieldLabel>
          <FileUpload accept=".pdf" value={files} onValueChange={setFiles}>
            <FileUploadDropzone inputProps={{ id: `${id}-cv` }} />
            <FileUploadList />
          </FileUpload>
          <FieldDescription>One PDF file.</FieldDescription>
        </Field>
      </FieldGroup>
      <Button className="self-start" disabled={files.length === 0}>
        Send the application
      </Button>
    </section>
  )
}

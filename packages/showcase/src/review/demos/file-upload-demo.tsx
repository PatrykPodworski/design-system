"use client"

import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/field"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
} from "@workspace/ui/components/file-upload"

import { Variant } from "../variant"

const MAX_SIZE = 2 * 1024 * 1024

function sampleFiles() {
  return [
    new File([new Uint8Array(184_000)], "placement-test.pdf", {
      type: "application/pdf",
    }),
    new File([new Uint8Array(2_400)], "notes-from-the-first-lesson.txt", {
      type: "text/plain",
    }),
  ]
}

export function FileUploadDemo() {
  const id = React.useId()
  const [rejected, setRejected] = React.useState<string[]>([])

  return (
    <>
      <Variant title="One file">
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor={`${id}-upload-one`}>Placement test</FieldLabel>
          <FileUpload>
            <FileUploadDropzone inputProps={{ id: `${id}-upload-one` }} />
            <FileUploadList />
          </FileUpload>
        </Field>
      </Variant>
      <Variant
        title="Many files, with limits"
        note="Images and PDF files up to 2 MB. Drop another type to see the error."
      >
        <Field className="w-full max-w-sm" data-invalid={rejected.length > 0}>
          <FieldLabel htmlFor={`${id}-upload-many`}>Homework</FieldLabel>
          <FileUpload
            multiple
            accept="image/*,.pdf"
            maxSize={MAX_SIZE}
            onValueChange={() => setRejected([])}
            onReject={(files) => setRejected(files.map((file) => file.name))}
          >
            <FileUploadDropzone
              inputProps={{
                id: `${id}-upload-many`,
                "aria-invalid": rejected.length > 0,
              }}
            />
            <FileUploadList />
          </FileUpload>
          {rejected.length > 0 ? (
            <FieldError>
              Not added: {rejected.join(", ")}. Use an image or a PDF up to 2
              MB.
            </FieldError>
          ) : (
            <FieldDescription>
              Images and PDF files, up to 2 MB each.
            </FieldDescription>
          )}
        </Field>
      </Variant>
      <Variant title="With files">
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor={`${id}-upload-filled`}>Homework</FieldLabel>
          <FileUpload multiple defaultValue={sampleFiles()}>
            <FileUploadDropzone inputProps={{ id: `${id}-upload-filled` }} />
            <FileUploadList />
          </FileUpload>
        </Field>
      </Variant>
      <Variant title="Disabled">
        <Field className="w-full max-w-sm" data-disabled>
          <FieldLabel htmlFor={`${id}-upload-disabled`}>Homework</FieldLabel>
          <FileUpload
            multiple
            disabled
            defaultValue={sampleFiles().slice(0, 1)}
          >
            <FileUploadDropzone inputProps={{ id: `${id}-upload-disabled` }} />
            <FileUploadList />
          </FileUpload>
        </Field>
      </Variant>
    </>
  )
}

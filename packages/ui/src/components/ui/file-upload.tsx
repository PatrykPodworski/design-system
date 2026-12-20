"use client"

import * as React from "react"
import { cn } from "cn"
import { FileIcon, UploadIcon, XIcon } from "lucide-react"

import { Button } from "#/components/ui/button"

type FileUploadContextValue = {
  files: File[]
  accept: string | undefined
  multiple: boolean
  disabled: boolean
  addFiles: (files: File[]) => void
  removeFile: (file: File) => void
}

const FileUploadContext = React.createContext<FileUploadContextValue | null>(
  null
)

function useFileUpload() {
  const context = React.useContext(FileUploadContext)
  if (!context) {
    throw new Error("FileUpload parts must be used within a FileUpload")
  }
  return context
}

function matchesAccept(file: File, accept: string | undefined) {
  if (!accept) return true
  return accept.split(",").some((entry) => {
    const rule = entry.trim().toLowerCase()
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule)
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1))
    return file.type === rule
  })
}

function formatBytes(bytes: number) {
  const units = ["B", "KB", "MB", "GB"]
  const power = Math.min(
    units.length - 1,
    Math.floor(Math.log(Math.max(bytes, 1)) / Math.log(1024))
  )
  const value = bytes / 1024 ** power
  return `${value.toFixed(power === 0 || value >= 10 ? 0 : 1)} ${units[power]}`
}

function fileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`
}

type FileUploadProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  /** The same format as the `accept` attribute, such as "image/*,.pdf". */
  accept?: string
  multiple?: boolean
  disabled?: boolean
  /** The largest file size, in bytes. */
  maxSize?: number
  value?: File[]
  defaultValue?: File[]
  onValueChange?: (files: File[]) => void
  /** Called with the files that have a wrong type or are too large. */
  onReject?: (files: File[]) => void
}

function FileUpload({
  className,
  accept,
  multiple = false,
  disabled = false,
  maxSize = Infinity,
  value,
  defaultValue = [],
  onValueChange,
  onReject,
  ...props
}: FileUploadProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const files = value ?? inner

  const context = React.useMemo<FileUploadContextValue>(() => {
    function commit(next: File[]) {
      setInner(next)
      onValueChange?.(next)
    }

    function addFiles(incoming: File[]) {
      const allowed = (file: File) =>
        matchesAccept(file, accept) && file.size <= maxSize
      const accepted = incoming.filter(allowed)
      const rejected = incoming.filter((file) => !allowed(file))
      const known = new Set(files.map(fileKey))
      const fresh = accepted.filter((file) => !known.has(fileKey(file)))

      if (accepted.length && !multiple) commit(accepted.slice(0, 1))
      if (fresh.length && multiple) commit([...files, ...fresh])
      if (rejected.length) onReject?.(rejected)
    }

    return {
      files,
      accept,
      multiple,
      disabled,
      addFiles,
      removeFile: (file) => commit(files.filter((other) => other !== file)),
    }
  }, [files, accept, multiple, disabled, maxSize, onValueChange, onReject])

  return (
    <FileUploadContext.Provider value={context}>
      <div
        data-slot="file-upload"
        className={cn("flex w-full flex-col gap-3", className)}
        {...props}
      />
    </FileUploadContext.Provider>
  )
}

type FileUploadDropzoneProps = Omit<React.ComponentProps<"label">, "onDrop"> & {
  /** Props for the hidden file input, such as `id`, `name` and `aria-invalid`. */
  inputProps?: Omit<
    React.ComponentProps<"input">,
    "type" | "accept" | "multiple" | "disabled" | "onChange"
  >
}

/** The area that takes dropped files and opens the file dialog. Its children are the text inside. */
function FileUploadDropzone({
  className,
  children,
  inputProps,
  ...props
}: FileUploadDropzoneProps) {
  const upload = useFileUpload()
  const [dragging, setDragging] = React.useState(false)

  return (
    <label
      data-slot="file-upload-dropzone"
      data-dragging={dragging || undefined}
      className={cn(
        "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-input bg-card/60 px-6 py-8 text-center text-sm text-muted-foreground transition-colors hover:bg-muted has-focus-visible:border-ring has-focus-visible:ring-1 has-focus-visible:ring-ring has-disabled:pointer-events-none has-disabled:opacity-50 has-aria-invalid:border-destructive has-aria-invalid:has-focus-visible:ring-2 data-dragging:border-ring data-dragging:bg-muted [&>svg]:size-5",
        className
      )}
      onDragOver={(event) => {
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault()
        setDragging(false)
        upload.addFiles([...event.dataTransfer.files])
      }}
      {...props}
    >
      <input
        {...inputProps}
        type="file"
        className="sr-only"
        accept={upload.accept}
        multiple={upload.multiple}
        disabled={upload.disabled}
        onChange={(event) => {
          upload.addFiles([...(event.target.files ?? [])])
          event.target.value = ""
        }}
      />
      {children ?? (
        <>
          <UploadIcon aria-hidden="true" />
          <span>
            Drop {upload.multiple ? "files" : "a file"} here or{" "}
            <span className="font-semibold text-foreground underline decoration-1 underline-offset-4">
              choose from your device
            </span>
          </span>
        </>
      )}
    </label>
  )
}

type FileUploadListProps = React.ComponentProps<"ul"> & {
  /** Names the remove button of a file for a screen reader. */
  removeLabel?: (file: File) => string
}

function FileUploadList({
  className,
  removeLabel = (file) => `Remove ${file.name}`,
  ...props
}: FileUploadListProps) {
  const upload = useFileUpload()
  if (upload.files.length === 0) return null

  return (
    <ul
      data-slot="file-upload-list"
      className={cn("flex flex-col rounded-2xl border text-sm", className)}
      {...props}
    >
      {upload.files.map((file) => (
        <li
          key={fileKey(file)}
          data-slot="file-upload-item"
          className="flex items-center gap-3 py-2 ps-4 pe-2 not-first:border-t"
        >
          <FileIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          <span className="min-w-0 flex-1 truncate font-semibold">
            {file.name}
          </span>
          <span className="shrink-0 text-muted-foreground tabular-nums">
            {formatBytes(file.size)}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={removeLabel(file)}
            disabled={upload.disabled}
            onClick={() => upload.removeFile(file)}
          >
            <XIcon />
          </Button>
        </li>
      ))}
    </ul>
  )
}

export { FileUpload, FileUploadDropzone, FileUploadList }

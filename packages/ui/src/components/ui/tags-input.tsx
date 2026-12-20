"use client"

import * as React from "react"
import { cn } from "cn"

import { Tag, TagLabel, TagRemove } from "#/components/ui/tag"

type TagsInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange"
> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Names the remove button of a tag for a screen reader. */
  removeLabel?: (tag: string) => string
}

/** A field that holds free-text tags. Enter or a comma adds one, Backspace removes the last. Pasted text with commas adds several. */
function TagsInput({
  className,
  value,
  defaultValue = [],
  onValueChange,
  removeLabel = (tag) => `Remove ${tag}`,
  name,
  disabled,
  "aria-invalid": invalid,
  ...props
}: TagsInputProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState("")
  const tags = value ?? inner

  function commit(next: string[]) {
    setInner(next)
    onValueChange?.(next)
  }

  function add(texts: string[]) {
    const fresh = texts.map((text) => text.trim()).filter(Boolean)
    const next = [...new Set([...tags, ...fresh])]
    if (next.length > tags.length) commit(next)
  }

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const parts = event.target.value.split(",")
    setDraft(parts.pop() ?? "")
    add(parts)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault()
      add([draft])
      setDraft("")
    } else if (event.key === "Backspace" && !draft && tags.length) {
      commit(tags.slice(0, -1))
    }
  }

  function onBlur() {
    add([draft])
    setDraft("")
  }

  return (
    <div
      data-slot="tags-input"
      data-disabled={disabled || undefined}
      className={cn(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-card/60 px-1.5 py-1.25 text-base transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring has-aria-invalid:border-destructive not-focus-within:has-aria-invalid:ring-[3px] not-focus-within:has-aria-invalid:ring-destructive/20 has-aria-invalid:focus-within:ring-2 md:text-sm dark:not-focus-within:has-aria-invalid:ring-destructive/40 data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
    >
      {tags.map((tag) => (
        <Tag key={tag}>
          <TagLabel>{tag}</TagLabel>
          <TagRemove
            aria-label={removeLabel(tag)}
            disabled={disabled}
            onClick={() => commit(tags.filter((other) => other !== tag))}
          />
          {name && <input type="hidden" name={name} value={tag} />}
        </Tag>
      ))}
      <input
        data-slot="tags-input-field"
        className="h-6 min-w-16 flex-1 bg-transparent px-1.5 outline-none placeholder:text-muted-foreground"
        value={draft}
        disabled={disabled}
        aria-invalid={invalid}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        {...props}
      />
    </div>
  )
}

export { TagsInput }

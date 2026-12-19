"use client"

import * as React from "react"
import { PlayIcon, Trash2Icon, XIcon } from "lucide-react"

import {
  ActionBar,
  ActionBarLabel,
  ActionBarSeparator,
} from "@workspace/ui/components/action-bar"
import { Button } from "@workspace/ui/components/button"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Label } from "@workspace/ui/components/label"
import { Heading, Text } from "@workspace/ui/components/typography"

const words = [
  { id: "ayer", word: "ayer", meaning: "yesterday" },
  { id: "mercado", word: "el mercado", meaning: "the market" },
  { id: "queso", word: "el queso", meaning: "the cheese" },
  { id: "manzana", word: "la manzana", meaning: "the apple" },
  { id: "comprar", word: "comprar", meaning: "to buy" },
  { id: "barato", word: "barato", meaning: "cheap" },
  { id: "cuenta", word: "la cuenta", meaning: "the bill" },
]

/** A list of saved words. The bar shows while words are selected. */
export function ActionBarWords() {
  const id = React.useId()
  const [selected, setSelected] = React.useState(["mercado", "queso"])
  const selectedIds = new Set(selected)

  function toggle(word: string, checked: boolean) {
    setSelected(
      checked ? [...selected, word] : selected.filter((other) => other !== word)
    )
  }

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Heading level={3}>Your saved words</Heading>
        <Text variant="muted">Select words to practice them again.</Text>
      </div>
      <div className="h-80 glass overflow-y-auto rounded-2xl">
        <ul className="pbe-16 flex flex-col">
          {words.map(({ id: wordId, word, meaning }) => (
            <li
              key={wordId}
              className="flex items-center gap-3 px-5 py-3 not-first:border-t"
            >
              <Checkbox
                id={`${id}-${wordId}`}
                checked={selectedIds.has(wordId)}
                onCheckedChange={(checked) => toggle(wordId, checked)}
              />
              <Label htmlFor={`${id}-${wordId}`} className="flex-1" lang="es">
                {word}
              </Label>
              <Text variant="muted">{meaning}</Text>
            </li>
          ))}
        </ul>
        <ActionBar
          open={selected.length > 0}
          position="sticky"
          aria-label="Actions for the selected words"
        >
          <ActionBarLabel>{selected.length} selected</ActionBarLabel>
          <ActionBarSeparator />
          <Button size="sm">
            <PlayIcon data-icon="inline-start" />
            Practice
          </Button>
          <Button variant="ghost" size="sm">
            <Trash2Icon data-icon="inline-start" />
            Remove
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Clear the selection"
            onClick={() => setSelected([])}
          >
            <XIcon />
          </Button>
        </ActionBar>
      </div>
    </section>
  )
}

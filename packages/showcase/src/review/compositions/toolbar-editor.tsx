"use client"

import * as React from "react"
import {
  BoldIcon,
  ItalicIcon,
  ListIcon,
  RedoIcon,
  UnderlineIcon,
  UndoIcon,
} from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card"
import { Textarea } from "@workspace/ui/components/textarea"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarToggle,
} from "@workspace/ui/components/toolbar"

const styles = [
  { id: "bold", label: "Bold", icon: BoldIcon, className: "font-semibold" },
  { id: "italic", label: "Italic", icon: ItalicIcon, className: "italic" },
  {
    id: "underline",
    label: "Underline",
    icon: UnderlineIcon,
    className: "underline",
  },
]

/** A small editor for a note. The toolbar is in a card, so it has no glass of its own. */
export function ToolbarEditor() {
  const [pressed, setPressed] = React.useState(() => new Set(["bold"]))

  function toggle(id: string, on: boolean) {
    const next = new Set(pressed)
    if (on) next.add(id)
    else next.delete(id)
    setPressed(next)
  }

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col gap-3">
        <Toolbar aria-label="Text of the note">
          <ToolbarGroup aria-label="History">
            <ToolbarButton aria-label="Undo">
              <UndoIcon />
            </ToolbarButton>
            <ToolbarButton aria-label="Redo" disabled>
              <RedoIcon />
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup aria-label="Text style">
            {styles.map(({ id, label, icon: Icon }) => (
              <ToolbarToggle
                key={id}
                aria-label={label}
                pressed={pressed.has(id)}
                onPressedChange={(on) => toggle(id, on)}
              >
                <Icon />
              </ToolbarToggle>
            ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarButton>
            <ListIcon data-icon="inline-start" />
            List
          </ToolbarButton>
        </Toolbar>
        <Textarea
          aria-label="Note"
          className={styles
            .filter(({ id }) => pressed.has(id))
            .map(({ className }) => className)
            .join(" ")}
          defaultValue="Ayer fui al mercado. Compré pan, queso y dos manzanas."
        />
      </CardContent>
      <CardFooter>
        <Button>Save the note</Button>
      </CardFooter>
    </Card>
  )
}

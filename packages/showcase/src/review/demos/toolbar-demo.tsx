import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  PrinterIcon,
  RedoIcon,
  UnderlineIcon,
  UndoIcon,
} from "lucide-react"

import { Card, CardContent } from "@workspace/ui/components/card"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarLink,
  ToolbarSeparator,
  ToolbarToggle,
} from "@workspace/ui/components/toolbar"
import { Text } from "@workspace/ui/components/typography"

import { Variant } from "../variant"

function TextTools() {
  return (
    <>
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
        <ToolbarToggle aria-label="Bold" defaultPressed>
          <BoldIcon />
        </ToolbarToggle>
        <ToolbarToggle aria-label="Italic">
          <ItalicIcon />
        </ToolbarToggle>
        <ToolbarToggle aria-label="Underline">
          <UnderlineIcon />
        </ToolbarToggle>
      </ToolbarGroup>
    </>
  )
}

export function ToolbarDemo() {
  return (
    <>
      <Variant
        title="Icons, toggles and groups"
        note="Tab enters the toolbar once. Arrow keys move between the controls."
      >
        <Toolbar aria-label="Text">
          <TextTools />
        </Toolbar>
      </Variant>
      <Variant title="With text buttons and a link">
        <Toolbar aria-label="Document">
          <ToolbarButton>
            <PrinterIcon data-icon="inline-start" />
            Print
          </ToolbarButton>
          <ToolbarButton>Export</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarLink href="#/review/toolbar">Version history</ToolbarLink>
        </Toolbar>
      </Variant>
      <Variant title="Vertical">
        <Toolbar aria-label="Alignment" orientation="vertical">
          <ToolbarToggle aria-label="Align left" defaultPressed>
            <AlignLeftIcon />
          </ToolbarToggle>
          <ToolbarToggle aria-label="Align center">
            <AlignCenterIcon />
          </ToolbarToggle>
          <ToolbarToggle aria-label="Align right">
            <AlignRightIcon />
          </ToolbarToggle>
        </Toolbar>
      </Variant>
      <Variant title="In a card" note="The toolbar drops its own glass.">
        <Card className="w-full max-w-sm">
          <CardContent className="flex flex-col gap-4">
            <Toolbar aria-label="Text in a card">
              <TextTools />
            </Toolbar>
            <Text variant="small">
              <strong>Hola, me llamo Lucía.</strong> Soy de Valencia.
            </Text>
          </CardContent>
        </Card>
      </Variant>
    </>
  )
}

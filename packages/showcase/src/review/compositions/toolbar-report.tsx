import { DownloadIcon, PrinterIcon, Share2Icon } from "lucide-react"

import {
  Toolbar,
  ToolbarButton,
  ToolbarLink,
  ToolbarSeparator,
} from "@workspace/ui/components/toolbar"
import { Heading, Text } from "@workspace/ui/components/typography"

/** The actions of a document under its title: text buttons and a link, on glass. */
export function ToolbarReport() {
  return (
    <section className="flex w-full flex-col items-start gap-4">
      <div className="flex flex-col gap-2">
        <Heading>Progress report, December 2026</Heading>
        <Text variant="lead">
          Half of the course is done, and the scores are high.
        </Text>
      </div>
      <Toolbar aria-label="Report">
        <ToolbarButton>
          <PrinterIcon data-icon="inline-start" />
          Print
        </ToolbarButton>
        <ToolbarButton>
          <DownloadIcon data-icon="inline-start" />
          PDF
        </ToolbarButton>
        <ToolbarButton>
          <Share2Icon data-icon="inline-start" />
          Share
        </ToolbarButton>
        <ToolbarSeparator />
        <ToolbarLink href="#/review/toolbar">November report</ToolbarLink>
      </Toolbar>
    </section>
  )
}

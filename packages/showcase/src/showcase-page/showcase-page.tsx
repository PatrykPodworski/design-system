"use client"

import { Separator } from "@workspace/ui/components/separator"
import { Toaster } from "@workspace/ui/components/toast"
import { TooltipProvider } from "@workspace/ui/components/tooltip"

import { componentEntries } from "../review/review-entries"
import { AlertStates } from "./alert-states"
import { BadgeKinds } from "./badge-kinds"
import { ButtonKinds } from "./button-kinds"
import { ChartKinds } from "./chart-kinds"
import { ContainerKinds } from "./container-kinds"
import { FormControls } from "./form-controls"
import { InvoiceTable } from "./invoice-table"
import { Overlays } from "./overlays"
import { Section } from "./section"
import { ShowcaseBar } from "./showcase-bar"
import { ShowcaseHeader } from "./showcase-header"
import { ToneTiles } from "./tone-tiles"

type ShowcasePageProps = {
  framework: string
}

/** Renders a sample of the design system's components. */
export function ShowcasePage({ framework }: ShowcasePageProps) {
  return (
    <TooltipProvider>
      <Toaster>
        <ShowcaseBar />
        <ShowcaseHeader framework={framework} />
        <main className="px-6 py-12 md:py-16">
          <div className="mx-auto flex max-w-page flex-col gap-16">
            <Section title="Typography">
              <div className="flex flex-col gap-2">
                <p className="text-3xl font-semibold">Nunito for headings</p>
                <p>Nunito for body text, labels and controls.</p>
                <p className="font-mono text-sm">
                  {"Lilex for code: (a) => a !== b && a >= 10"}
                </p>
              </div>
            </Section>

            <Section title="Buttons">
              <ButtonKinds />
            </Section>
            <Section title="Badges and avatars">
              <BadgeKinds />
            </Section>
            <Section title="Tones">
              <ToneTiles />
            </Section>
            <Section title="Alert">
              <AlertStates />
            </Section>
            <Section title="Form controls">
              <FormControls />
            </Section>
            <Section title="Overlays">
              <Overlays />
            </Section>
            <Section title="Card, tabs and accordion">
              <ContainerKinds />
            </Section>
            <Section title="Charts">
              <ChartKinds />
            </Section>
            <Separator />
            <Section title="Table">
              <InvoiceTable />
            </Section>
            {componentEntries.map(({ id, title, Demo }) => (
              <Section key={id} title={title}>
                <div className="flex w-full min-w-0 flex-col gap-8">
                  <Demo />
                </div>
              </Section>
            ))}
          </div>
        </main>
      </Toaster>
    </TooltipProvider>
  )
}

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Kbd } from "@workspace/ui/components/kbd"
import { PageHeader } from "@workspace/ui/components/page-header"

import { invoices } from "./invoices"

type ShowcaseHeaderProps = {
  framework: string
}

/** The deep-color header of the showcase page. */
export function ShowcaseHeader({ framework }: ShowcaseHeaderProps) {
  return (
    <PageHeader>
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-16 gap-y-8">
        <div className="flex flex-1 basis-96 flex-col items-start gap-4">
          <h1 className="text-4xl font-semibold text-balance md:text-5xl">
            One look for every page
          </h1>
          <p className="text-lg text-muted-foreground">
            Reference app: {framework}. Press <Kbd>d</Kbd> to toggle dark mode.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Read the rules</Button>
            <Button variant="secondary">See the components</Button>
          </div>
        </div>
        <Card className="flex-1 basis-80">
          <CardHeader>
            <CardTitle>Invoices</CardTitle>
            <CardDescription>Three states on the deep color</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {invoices.map(({ id, status, tone }) => (
              <div key={id} className="flex justify-between gap-4">
                <span>{id}</span>
                <Badge variant={tone}>{status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageHeader>
  )
}

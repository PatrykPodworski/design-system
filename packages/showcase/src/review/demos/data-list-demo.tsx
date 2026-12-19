import { Badge } from "@workspace/ui/components/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"

import { Variant } from "../variant"

const facts = [
  { label: "Level", value: "A1, beginner" },
  { label: "Length", value: "6 weeks, 24 lessons" },
  { label: "Starts", value: "11 January 2027" },
  { label: "Teacher", value: "Lucía Ortega" },
]

type FactsProps = {
  orientation?: "horizontal" | "vertical"
  divided?: boolean
}

function Facts({ orientation, divided }: FactsProps) {
  return (
    <DataList orientation={orientation} divided={divided}>
      {facts.map(({ label, value }) => (
        <DataListItem key={label}>
          <DataListLabel>{label}</DataListLabel>
          <DataListValue>{value}</DataListValue>
        </DataListItem>
      ))}
      <DataListItem>
        <DataListLabel>Places</DataListLabel>
        <DataListValue>
          <Badge variant="warning">3 left</Badge>
        </DataListValue>
      </DataListItem>
    </DataList>
  )
}

export function DataListDemo() {
  return (
    <>
      <Variant title="Horizontal" note="The labels share one column.">
        <div className="w-full max-w-sm">
          <Facts />
        </div>
      </Variant>
      <Variant title="Vertical">
        <div className="w-full max-w-sm">
          <Facts orientation="vertical" />
        </div>
      </Variant>
      <Variant title="Divided, in a card">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Course facts</CardTitle>
          </CardHeader>
          <CardContent>
            <Facts divided />
          </CardContent>
        </Card>
      </Variant>
      <Variant title="Long value in a narrow place">
        <div className="w-60 rounded-md border border-dashed p-3">
          <DataList>
            <DataListItem>
              <DataListLabel>File</DataListLabel>
              <DataListValue>
                packages/ui/src/components/ui/data-list.tsx
              </DataListValue>
            </DataListItem>
          </DataList>
        </div>
      </Variant>
    </>
  )
}

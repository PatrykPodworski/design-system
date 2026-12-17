import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

import { ChartSplit } from "./chart-split"
import { ChartTotal } from "./chart-total"

export function ChartKinds() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Steps per day</CardTitle>
          <CardDescription>Thursday was the best day.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartTotal />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Minutes per week</CardTitle>
          <CardDescription>Walks, runs and rest.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartSplit />
        </CardContent>
      </Card>
    </div>
  )
}

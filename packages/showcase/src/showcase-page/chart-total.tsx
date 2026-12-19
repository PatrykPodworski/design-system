import { Bar, BarChart, Cell, LabelList, XAxis } from "recharts"

import {
  ChartContainer,
  type ChartConfig,
} from "@workspace/ui/components/chart"

const days = [
  { day: "Mon", steps: 6200 },
  { day: "Tue", steps: 8400 },
  { day: "Wed", steps: 5100 },
  { day: "Thu", steps: 11300 },
  { day: "Fri", steps: 7600 },
]
const highest = Math.max(...days.map(({ steps }) => steps))

const config = {
  steps: { label: "Steps", color: "var(--chart-2)" },
} satisfies ChartConfig

/** One series: one tone for all bars, the main color for the bar that matters. */
export function ChartTotal() {
  return (
    <ChartContainer config={config} className="h-52 w-full">
      <BarChart
        accessibilityLayer
        data={days}
        margin={{ top: 24, right: 0, bottom: 0, left: 0 }}
      >
        <XAxis dataKey="day" axisLine={false} tickLine={false} />
        <Bar dataKey="steps" radius={8} isAnimationActive={false}>
          {days.map(({ day, steps }) => (
            <Cell
              key={day}
              fill={steps === highest ? "var(--chart-1)" : "var(--color-steps)"}
              fillOpacity={steps === highest ? 1 : 0.38}
            />
          ))}
          <LabelList
            dataKey="steps"
            position="top"
            offset={8}
            className="fill-foreground font-semibold tabular-nums"
            formatter={(value) => Number(value).toLocaleString("en")}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}

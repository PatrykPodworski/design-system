import { Bar, BarChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@workspace/ui/components/chart"

const weeks = [
  { week: "Week 1", walk: 120, run: 40, rest: 20 },
  { week: "Week 2", walk: 150, run: 35, rest: 30 },
  { week: "Week 3", walk: 110, run: 60, rest: 25 },
  { week: "Week 4", walk: 170, run: 55, rest: 15 },
]

const config = {
  walk: { label: "Walk", color: "var(--chart-1)" },
  run: { label: "Run", color: "var(--chart-2)" },
  rest: { label: "Rest", color: "var(--chart-3)" },
} satisfies ChartConfig

/** A split: each part has its own color, and the legend names it. */
export function ChartSplit() {
  return (
    <ChartContainer config={config} className="h-52 w-full">
      <BarChart accessibilityLayer data={weeks}>
        <XAxis dataKey="week" axisLine={false} tickLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        {["rest", "run", "walk"].map((part) => (
          <Bar
            key={part}
            dataKey={part}
            stackId="minutes"
            fill={`var(--color-${part})`}
            stroke="var(--card)"
            strokeWidth={2}
            radius={5}
            isAnimationActive={false}
          />
        ))}
      </BarChart>
    </ChartContainer>
  )
}

import {
  Stat,
  StatChange,
  StatDescription,
  StatGroup,
  StatLabel,
  StatValue,
} from "@workspace/ui/components/stat"

export function ReportSummary() {
  return (
    <StatGroup>
      <Stat>
        <StatLabel>Lessons done</StatLabel>
        <StatValue>
          4<small>of 8</small>
        </StatValue>
        <StatDescription>one in progress</StatDescription>
      </Stat>
      <Stat>
        <StatLabel>Average score</StatLabel>
        <StatValue>87%</StatValue>
        <StatChange trend="up" tone="success">
          4 points since November
        </StatChange>
      </Stat>
      <Stat>
        <StatLabel>Time in lessons</StatLabel>
        <StatValue>
          59<small>min</small>
        </StatValue>
        <StatChange trend="down" tone="destructive">
          21 min less
        </StatChange>
      </Stat>
      <Stat>
        <StatLabel>Days in a row</StatLabel>
        <StatValue>9</StatValue>
        <StatChange trend="flat">Same as last month</StatChange>
      </Stat>
    </StatGroup>
  )
}

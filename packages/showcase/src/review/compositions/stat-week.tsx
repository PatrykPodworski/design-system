import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Stat,
  StatChange,
  StatGroup,
  StatLabel,
  StatValue,
} from "@workspace/ui/components/stat"
import { Text } from "@workspace/ui/components/typography"

/** The weekly summary in an email or a report: each number with its change. */
export function StatWeek() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your week, 14 to 20 December</CardTitle>
        <CardDescription>Compared with the week before.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <StatGroup>
          <Stat>
            <StatLabel>Lessons done</StatLabel>
            <StatValue>5</StatValue>
            <StatChange trend="up" tone="success">
              2 more
            </StatChange>
          </Stat>
          <Stat>
            <StatLabel>Average score</StatLabel>
            <StatValue>87%</StatValue>
            <StatChange trend="up" tone="success">
              4 points
            </StatChange>
          </Stat>
          <Stat>
            <StatLabel>Mistakes per lesson</StatLabel>
            <StatValue>6.1</StatValue>
            <StatChange trend="up" tone="destructive">
              1.3 more
            </StatChange>
          </Stat>
          <Stat>
            <StatLabel>Days in a row</StatLabel>
            <StatValue>9</StatValue>
            <StatChange trend="flat">Same as last week</StatChange>
          </Stat>
        </StatGroup>
        <Text variant="small">
          Most mistakes were in the past tense. Lesson 5 is worth a repeat.
        </Text>
      </CardContent>
    </Card>
  )
}

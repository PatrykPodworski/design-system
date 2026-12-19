import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Stat,
  StatChange,
  StatDescription,
  StatGroup,
  StatLabel,
  StatValue,
} from "@workspace/ui/components/stat"

import { Variant } from "../variant"

export function StatDemo() {
  return (
    <>
      <Variant title="One number, on glass">
        <Stat className="glass rounded-2xl p-6">
          <StatLabel>Lessons done</StatLabel>
          <StatValue>
            14<small>of 24</small>
          </StatValue>
        </Stat>
      </Variant>
      <Variant
        title="Change: direction and tone"
        note="The arrow is the direction. The color says if it is good or bad, so up can be red."
      >
        <Stat>
          <StatLabel>Average score</StatLabel>
          <StatValue>86%</StatValue>
          <StatChange trend="up" tone="success">
            4 points
          </StatChange>
        </Stat>
        <Stat>
          <StatLabel>Mistakes per lesson</StatLabel>
          <StatValue>7.2</StatValue>
          <StatChange trend="up" tone="destructive">
            1.3 more
          </StatChange>
        </Stat>
        <Stat>
          <StatLabel>Minutes a day</StatLabel>
          <StatValue>12</StatValue>
          <StatChange trend="down">3 fewer</StatChange>
        </Stat>
        <Stat>
          <StatLabel>Days in a row</StatLabel>
          <StatValue>9</StatValue>
          <StatChange trend="flat">Same as last week</StatChange>
        </Stat>
      </Variant>
      <Variant
        title="Group"
        note="One box with lines between the numbers. It wraps when the box is narrow."
      >
        <StatGroup className="w-full">
          <Stat>
            <StatLabel>Lessons done</StatLabel>
            <StatValue>14</StatValue>
            <StatDescription>of 24 in the course</StatDescription>
          </Stat>
          <Stat>
            <StatLabel>Average score</StatLabel>
            <StatValue>86%</StatValue>
            <StatChange trend="up" tone="success">
              4 points
            </StatChange>
          </Stat>
          <Stat>
            <StatLabel>Time this week</StatLabel>
            <StatValue>
              1:24<small>h</small>
            </StatValue>
            <StatChange trend="down" tone="destructive">
              21 min
            </StatChange>
          </Stat>
        </StatGroup>
      </Variant>
      <Variant
        title="Group that wraps"
        note="Five numbers in a narrow box. The last row has fewer numbers and keeps its lines."
      >
        <StatGroup className="w-full max-w-lg">
          {[
            ["Lessons done", "14"],
            ["Average score", "86%"],
            ["New words", "42"],
            ["Days in a row", "9"],
            ["Mistakes per lesson", "7.2"],
          ].map(([label, value]) => (
            <Stat key={label}>
              <StatLabel>{label}</StatLabel>
              <StatValue>{value}</StatValue>
            </Stat>
          ))}
        </StatGroup>
      </Variant>
      <Variant title="Group in a card">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>This week</CardTitle>
          </CardHeader>
          <CardContent>
            <StatGroup>
              <Stat>
                <StatLabel>Lessons</StatLabel>
                <StatValue>3</StatValue>
              </Stat>
              <Stat>
                <StatLabel>New words</StatLabel>
                <StatValue>42</StatValue>
              </Stat>
            </StatGroup>
          </CardContent>
        </Card>
      </Variant>
    </>
  )
}

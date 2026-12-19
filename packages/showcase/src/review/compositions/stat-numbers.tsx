import {
  Stat,
  StatDescription,
  StatGroup,
  StatLabel,
  StatValue,
} from "@workspace/ui/components/stat"
import { Heading, Text } from "@workspace/ui/components/typography"

const numbers = [
  {
    label: "Finished the course",
    value: "71%",
    description: "880 of 1,240 people",
  },
  {
    label: "Time for one lesson",
    value: "14",
    unit: "min",
    description: "the middle value",
  },
  {
    label: "Words after six weeks",
    value: "620",
    description: "that people still knew in the test",
  },
]

/** A band of a landing page: three numbers about the course in one group. */
export function StatNumbers() {
  return (
    <section className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Heading>The course in numbers</Heading>
        <Text variant="lead">From the 1,240 people who took it in 2026.</Text>
      </div>
      <StatGroup>
        {numbers.map(({ label, value, unit, description }) => (
          <Stat key={label}>
            <StatLabel>{label}</StatLabel>
            <StatValue>
              {value}
              {unit ? <small>{unit}</small> : null}
            </StatValue>
            <StatDescription>{description}</StatDescription>
          </Stat>
        ))}
      </StatGroup>
    </section>
  )
}

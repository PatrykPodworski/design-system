import { ProgressCircle } from "@workspace/ui/components/progress-circle"
import { Heading, Text } from "@workspace/ui/components/typography"

const weeks = [
  { name: "Week 1: first words", done: 7, of: 7 },
  { name: "Week 2: out in the city", done: 7, of: 7 },
  { name: "Week 3: yesterday", done: 3, of: 7 },
  { name: "Week 4: other people", done: 0, of: 7 },
]

/** Rows of a report: a small circle in each row shows how much of the week is done. */
export function ProgressCircleWeeks() {
  return (
    <section className="flex w-full flex-col gap-4">
      <Heading level={3}>Your weeks</Heading>
      <ul className="flex glass flex-col rounded-2xl">
        {weeks.map(({ name, done, of }) => (
          <li
            key={name}
            className="flex items-center gap-3 px-5 py-3 not-first:border-t"
          >
            <ProgressCircle
              size="sm"
              value={done}
              max={of}
              aria-label={`${name}, ${done} of ${of} lessons done`}
            />
            <span className="flex-1 font-semibold">{name}</span>
            <Text variant="muted" className="tabular-nums">
              {done} of {of}
            </Text>
          </li>
        ))}
      </ul>
    </section>
  )
}

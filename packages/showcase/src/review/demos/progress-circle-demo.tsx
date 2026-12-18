import { ProgressCircle } from "@workspace/ui/components/progress-circle"

import { Variant } from "../variant"

const VALUES = [0, 25, 60, 100]

export function ProgressCircleDemo() {
  return (
    <>
      <Variant
        title="Small"
        note="No text inside. Give it a label for screen readers."
      >
        {VALUES.map((value) => (
          <ProgressCircle
            key={value}
            size="sm"
            value={value}
            aria-label={`Lesson progress, ${value}%`}
          />
        ))}
      </Variant>
      <Variant title="Default">
        {VALUES.map((value) => (
          <ProgressCircle
            key={value}
            value={value}
            aria-label="Lesson progress"
          >
            {value}%
          </ProgressCircle>
        ))}
      </Variant>
      <Variant title="Large">
        {VALUES.map((value) => (
          <ProgressCircle
            key={value}
            size="lg"
            value={value}
            aria-label="Lesson progress"
          >
            {value}%
          </ProgressCircle>
        ))}
      </Variant>
      <Variant title="Other scale" note="14 of 24 lessons.">
        <ProgressCircle size="lg" value={14} max={24} aria-label="Lessons done">
          14/24
        </ProgressCircle>
      </Variant>
    </>
  )
}

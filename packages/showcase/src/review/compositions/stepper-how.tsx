import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@workspace/ui/components/stepper"
import { Heading, Text } from "@workspace/ui/components/typography"

const steps = [
  {
    title: "Take the test",
    text: "Ten questions place you at a level.",
    time: "2 minutes",
  },
  {
    title: "Set your goal",
    text: "From 5 to 60 minutes a day.",
    time: "1 minute",
  },
  {
    title: "Do one lesson a day",
    text: "Listen, repeat and answer.",
    time: "15 minutes a day",
  },
]

/** "How it works" on a landing page. Nobody is on a step, so the steps have no state. */
export function StepperHow() {
  return (
    <section className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Heading>How it works</Heading>
        <Text variant="lead">
          Three steps, and the first takes two minutes.
        </Text>
      </div>
      <Stepper>
        {steps.map(({ title, text, time }, index) => (
          <StepperItem key={title}>
            <StepperIndicator>{index + 1}</StepperIndicator>
            <StepperContent>
              <StepperTitle>{title}</StepperTitle>
              <StepperDescription>{text}</StepperDescription>
              <Text variant="caption">{time}</Text>
            </StepperContent>
          </StepperItem>
        ))}
      </Stepper>
    </section>
  )
}

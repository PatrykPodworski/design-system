import {
  Stat,
  StatDescription,
  StatGroup,
  StatLabel,
  StatValue,
} from "@workspace/ui/components/stat"
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@workspace/ui/components/stepper"
import { Heading } from "@workspace/ui/components/typography"

const steps = [
  { title: "Take the test", text: "Ten questions place you at a level." },
  { title: "Set your goal", text: "Choose the minutes you have each day." },
  { title: "Do one lesson a day", text: "The course repeats what you forget." },
]

export function LandingSteps() {
  return (
    <section className="flex flex-col gap-8">
      <Heading>How it works</Heading>
      <Stepper>
        {steps.map(({ title, text }, index) => (
          <StepperItem key={title}>
            <StepperIndicator>{index + 1}</StepperIndicator>
            <StepperContent>
              <StepperTitle>{title}</StepperTitle>
              <StepperDescription>{text}</StepperDescription>
            </StepperContent>
          </StepperItem>
        ))}
      </Stepper>
      <StatGroup>
        <Stat>
          <StatLabel>Lessons</StatLabel>
          <StatValue>24</StatValue>
          <StatDescription>four a week</StatDescription>
        </Stat>
        <Stat>
          <StatLabel>A lesson takes</StatLabel>
          <StatValue>
            15<small>min</small>
          </StatValue>
          <StatDescription>or less</StatDescription>
        </Stat>
        <Stat>
          <StatLabel>Words you learn</StatLabel>
          <StatValue>600</StatValue>
          <StatDescription>the most used ones</StatDescription>
        </Stat>
      </StatGroup>
    </section>
  )
}

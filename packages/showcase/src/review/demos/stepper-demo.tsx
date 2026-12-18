import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@workspace/ui/components/stepper"

import { Variant } from "../variant"

const steps = [
  { title: "Pick a level", text: "A short test places you." },
  { title: "Set a goal", text: "Choose the minutes a day." },
  { title: "Start lesson one", text: "It takes 12 minutes." },
]

type StepsProps = {
  /** The index of the current step. Without it the steps have no state. */
  current?: number
  orientation?: "horizontal" | "vertical"
  descriptions?: boolean
}

function stateOf(index: number, current: number | undefined) {
  if (current === undefined) return undefined
  if (index < current) return "complete"
  if (index === current) return "current"
  return "upcoming"
}

function Steps({ current, orientation, descriptions = false }: StepsProps) {
  return (
    <Stepper orientation={orientation}>
      {steps.map(({ title, text }, index) => (
        <StepperItem key={title} state={stateOf(index, current)}>
          <StepperIndicator>{index + 1}</StepperIndicator>
          <StepperContent>
            <StepperTitle>{title}</StepperTitle>
            {descriptions && <StepperDescription>{text}</StepperDescription>}
          </StepperContent>
        </StepperItem>
      ))}
    </Stepper>
  )
}

export function StepperDemo() {
  return (
    <>
      <Variant title="Horizontal: first, second and last step current">
        <div className="flex w-full max-w-2xl flex-col gap-8">
          <Steps current={0} />
          <Steps current={1} />
          <Steps current={2} />
        </div>
      </Variant>
      <Variant title="Horizontal, all done">
        <div className="w-full max-w-2xl">
          <Steps current={3} />
        </div>
      </Variant>
      <Variant title="Horizontal with descriptions">
        <div className="w-full max-w-2xl">
          <Steps current={1} descriptions />
        </div>
      </Variant>
      <Variant
        title="No state"
        note="For steps that explain a process. Nobody is on a step, so none has the main color."
      >
        <div className="w-full max-w-2xl">
          <Steps descriptions />
        </div>
      </Variant>
      <Variant title="Vertical">
        <div className="w-full max-w-xs">
          <Steps current={1} orientation="vertical" descriptions />
        </div>
        <div className="w-full max-w-xs">
          <Steps current={2} orientation="vertical" />
        </div>
      </Variant>
    </>
  )
}

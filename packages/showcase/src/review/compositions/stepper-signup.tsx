"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@workspace/ui/components/card"
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@workspace/ui/components/stepper"
import { Heading, Text } from "@workspace/ui/components/typography"

const steps = [
  {
    title: "Level",
    heading: "What is your level?",
    text: "You know a few words, so we start you at A1.",
  },
  {
    title: "Goal",
    heading: "How much time do you have?",
    text: "15 minutes a day. You finish in six weeks.",
  },
  {
    title: "Account",
    heading: "Where do we send your lessons?",
    text: "One email each morning with the lesson of the day.",
  },
]

function stateOf(index: number, current: number) {
  if (index < current) return "complete"
  return index === current ? "current" : "upcoming"
}

/** A sign-up in three steps. The stepper shows where the person is. */
export function StepperSignup() {
  const [current, setCurrent] = React.useState(1)
  const step = steps[current]

  return (
    <Card className="w-full">
      <CardHeader>
        <Stepper>
          {steps.map(({ title }, index) => (
            <StepperItem key={title} state={stateOf(index, current)}>
              <StepperIndicator>{index + 1}</StepperIndicator>
              <StepperContent>
                <StepperTitle>{title}</StepperTitle>
              </StepperContent>
            </StepperItem>
          ))}
        </Stepper>
      </CardHeader>
      <CardContent className="flex min-h-24 flex-col gap-2" aria-live="polite">
        <Heading level={3}>{step.heading}</Heading>
        <Text>{step.text}</Text>
      </CardContent>
      <CardFooter className="flex justify-between gap-3">
        <Button
          variant="outline"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          Back
        </Button>
        <Button
          disabled={current === steps.length - 1}
          onClick={() => setCurrent(current + 1)}
        >
          Next
        </Button>
      </CardFooter>
    </Card>
  )
}

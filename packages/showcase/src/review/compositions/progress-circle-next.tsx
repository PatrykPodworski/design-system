import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card"
import { ProgressCircle } from "@workspace/ui/components/progress-circle"
import { Heading, Text } from "@workspace/ui/components/typography"

/** The card that opens the next lesson: the large circle is the progress of the course. */
export function ProgressCircleNext() {
  return (
    <Card className="w-full">
      <CardContent className="flex flex-wrap items-center gap-6">
        <ProgressCircle
          size="lg"
          value={14}
          max={24}
          aria-label="Lessons done in the course"
        >
          14/24
        </ProgressCircle>
        <div className="flex flex-1 basis-56 flex-col items-start gap-2">
          <Badge variant="yellow">Week 3</Badge>
          <Heading level={3}>The past tense</Heading>
          <Text variant="muted">
            Lesson 15 of 24. You stopped at exercise 4 of 9.
          </Text>
        </div>
      </CardContent>
      <CardFooter>
        <Button>Continue the lesson</Button>
      </CardFooter>
    </Card>
  )
}

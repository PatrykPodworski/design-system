import { Button, buttonVariants } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"
import { PageHeader } from "@workspace/ui/components/page-header"
import { ProgressCircle } from "@workspace/ui/components/progress-circle"
import { Heading, Text } from "@workspace/ui/components/typography"

export function LandingHero() {
  return (
    <PageHeader>
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-16 gap-y-10">
        <div className="flex flex-999 basis-96 flex-col items-start gap-5">
          <Heading level={1}>
            Speak Spanish in six weeks, 15 minutes a day
          </Heading>
          <Text variant="lead">
            One short lesson each day. You listen, repeat and answer, and the
            course brings back the words you forget.
          </Text>
          <div className="flex flex-wrap gap-3">
            <a
              href="#trial"
              className={buttonVariants({ variant: "secondary" })}
            >
              Book a trial lesson
            </a>
            <a href="#plan" className={buttonVariants({ variant: "outline" })}>
              See the plan
            </a>
          </div>
        </div>
        <Card className="flex-1 basis-80">
          <CardHeader>
            <CardTitle>Lesson 5: the past tense</CardTitle>
            <CardDescription>Week 3, today</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-6">
            <ProgressCircle size="lg" value={60} aria-label="Lesson progress">
              60%
            </ProgressCircle>
            <DataList className="flex-1">
              <DataListItem>
                <DataListLabel>New words</DataListLabel>
                <DataListValue>12</DataListValue>
              </DataListItem>
              <DataListItem>
                <DataListLabel>Time left</DataListLabel>
                <DataListValue>6 min</DataListValue>
              </DataListItem>
            </DataList>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Continue the lesson</Button>
          </CardFooter>
        </Card>
      </div>
    </PageHeader>
  )
}

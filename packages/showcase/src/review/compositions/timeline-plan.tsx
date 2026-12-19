import { Badge } from "@workspace/ui/components/badge"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTitle,
} from "@workspace/ui/components/timeline"
import { Heading, Text } from "@workspace/ui/components/typography"

const weeks = [
  {
    title: "Week 1: first words",
    text: "Greetings, names and numbers to 100.",
    topic: "Basics",
    tone: "mint",
  },
  {
    title: "Week 2: out in the city",
    text: "Ordering food and asking the way.",
    topic: "Travel",
    tone: "yellow",
  },
  {
    title: "Week 3: yesterday",
    text: "The past tense and the verbs that break its rules.",
    topic: "Grammar",
    tone: "pink",
  },
  {
    title: "Week 4: other people",
    text: "At the doctor, and small talk.",
    topic: "Travel",
    tone: "yellow",
  },
] as const

/** The plan of a course on a landing page: one item for each week, with its topic. */
export function TimelinePlan() {
  return (
    <section className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Heading>The plan, week by week</Heading>
        <Text variant="lead">Each week has one topic and seven lessons.</Text>
      </div>
      <Timeline>
        {weeks.map(({ title, text, topic, tone }) => (
          <TimelineItem key={title}>
            <TimelineMarker />
            <TimelineContent>
              <TimelineTitle>{title}</TimelineTitle>
              <TimelineDescription>{text}</TimelineDescription>
              <Badge variant={tone}>{topic}</Badge>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </section>
  )
}

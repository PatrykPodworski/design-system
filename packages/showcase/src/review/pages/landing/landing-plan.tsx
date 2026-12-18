import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"
import { Tag, TagGroup } from "@workspace/ui/components/tag"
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
  },
  {
    title: "Week 2: out in the city",
    text: "Ordering food and asking the way.",
  },
  { title: "Week 3: the past tense", text: "Say what you did yesterday." },
  { title: "Week 4: people", text: "Family, work and small talk." },
  { title: "Week 5: plans", text: "The future tense and making a date." },
  {
    title: "Week 6: a real talk",
    text: "Twenty minutes with a teacher, in Spanish only.",
  },
]

const facts = [
  { label: "Level", value: "A1, beginner" },
  { label: "Length", value: "6 weeks, 24 lessons" },
  { label: "Starts", value: "Every Monday" },
  { label: "Price", value: "49 € for the whole course" },
]

const topics = ["Travel", "Food", "Work", "Family", "Small talk"]

export function LandingPlan() {
  return (
    <section id="plan" className="flex scroll-mt-20 flex-col gap-8">
      <div className="flex max-w-reading flex-col gap-3">
        <Heading>The plan, week by week</Heading>
        <Text variant="lead">
          Four lessons a week. Each week ends with a short test.
        </Text>
      </div>
      <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
        <Timeline className="flex-999 basis-80">
          {weeks.map(({ title, text }) => (
            <TimelineItem key={title}>
              <TimelineMarker />
              <TimelineContent>
                <TimelineTitle>{title}</TimelineTitle>
                <TimelineDescription>{text}</TimelineDescription>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
        <Card className="flex-1 basis-80">
          <CardHeader>
            <CardTitle>Course facts</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <DataList divided>
              {facts.map(({ label, value }) => (
                <DataListItem key={label}>
                  <DataListLabel>{label}</DataListLabel>
                  <DataListValue>{value}</DataListValue>
                </DataListItem>
              ))}
            </DataList>
            <TagGroup aria-label="Topics">
              {topics.map((topic) => (
                <li key={topic}>
                  <Tag>{topic}</Tag>
                </li>
              ))}
            </TagGroup>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

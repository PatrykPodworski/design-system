import { BugIcon, SparklesIcon, WrenchIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@workspace/ui/components/timeline"

const news = [
  {
    icon: SparklesIcon,
    dateTime: "2026-12-16",
    date: "16 December 2026",
    title: "Lessons work without a connection",
    text: "The app saves the lessons of the week when you open it.",
  },
  {
    icon: WrenchIcon,
    dateTime: "2026-12-09",
    date: "9 December 2026",
    title: "The daily goal goes up to 60 minutes",
    text: "It was 30 before. Change it in the settings.",
  },
  {
    icon: BugIcon,
    dateTime: "2026-12-02",
    date: "2 December 2026",
    title: "Sound plays again on older phones",
    text: "The recordings did not start on Android 9.",
  },
]

/** "What is new" in a card: each change with its date and an icon for its kind. */
export function TimelineNews() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>What is new</CardTitle>
        <CardDescription>The last three changes in the app.</CardDescription>
      </CardHeader>
      <CardContent>
        <Timeline>
          {news.map(({ icon: Icon, dateTime, date, title, text }) => (
            <TimelineItem key={dateTime}>
              <TimelineMarker>
                <Icon />
              </TimelineMarker>
              <TimelineContent>
                <TimelineTime dateTime={dateTime}>{date}</TimelineTime>
                <TimelineTitle>{title}</TimelineTitle>
                <TimelineDescription>{text}</TimelineDescription>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  )
}

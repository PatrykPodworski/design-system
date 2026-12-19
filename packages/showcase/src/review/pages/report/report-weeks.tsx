import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { ProgressCircle } from "@workspace/ui/components/progress-circle"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@workspace/ui/components/timeline"

const weeks = [
  { name: "Week 1", done: 2, of: 2 },
  { name: "Week 2", done: 2, of: 2 },
  { name: "Week 3", done: 1, of: 2 },
  { name: "Week 4", done: 0, of: 2 },
]

const events = [
  {
    time: "2026-12-01",
    label: "1 Dec",
    title: "Course started",
    text: "Level A1 after the placement test.",
  },
  {
    time: "2026-12-09",
    label: "9 Dec",
    title: "Week 2 test passed",
    text: "Score 91%.",
  },
  {
    time: "2026-12-16",
    label: "16 Dec",
    title: "Goal changed",
    text: "From 10 to 15 minutes a day.",
  },
]

export function ReportWeeks() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <Card className="flex-1 basis-72">
        <CardHeader>
          <CardTitle>Weeks</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col">
            {weeks.map(({ name, done, of }) => (
              <li
                key={name}
                className="flex items-center gap-3 py-2.5 not-first:border-t"
              >
                <ProgressCircle
                  size="sm"
                  value={done}
                  max={of}
                  aria-label={`${name} progress`}
                />
                <span className="font-semibold">{name}</span>
                <span className="ms-auto text-muted-foreground tabular-nums">
                  {done} of {of} lessons
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card className="flex-1 basis-72">
        <CardHeader>
          <CardTitle>What happened</CardTitle>
        </CardHeader>
        <CardContent>
          <Timeline>
            {events.map(({ time, label, title, text }) => (
              <TimelineItem key={time}>
                <TimelineMarker />
                <TimelineContent>
                  <TimelineTime dateTime={time}>{label}</TimelineTime>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineDescription>{text}</TimelineDescription>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </CardContent>
      </Card>
    </div>
  )
}

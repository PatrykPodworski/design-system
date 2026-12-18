import { CheckIcon, FlagIcon, PencilIcon } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@workspace/ui/components/timeline"

import { Variant } from "../variant"

export function TimelineDemo() {
  return (
    <>
      <Variant title="Dots">
        <Timeline className="max-w-sm">
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <TimelineTitle>Week 1: first words</TimelineTitle>
              <TimelineDescription>
                Greetings, names and numbers to 100.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <TimelineTitle>Week 2: out in the city</TimelineTitle>
              <TimelineDescription>
                Ordering food and asking the way.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <TimelineTitle>Week 3: the past tense</TimelineTitle>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </Variant>
      <Variant title="Icons, times and other content">
        <Timeline className="max-w-sm">
          <TimelineItem>
            <TimelineMarker>
              <FlagIcon />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTime dateTime="2026-12-14T09:12">
                14 Dec, 09:12
              </TimelineTime>
              <TimelineTitle>Course started</TimelineTitle>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker>
              <PencilIcon />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTime dateTime="2026-12-16T18:40">
                16 Dec, 18:40
              </TimelineTime>
              <TimelineTitle>Goal changed</TimelineTitle>
              <TimelineDescription>
                From 10 to 15 minutes a day.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker>
              <CheckIcon />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTime dateTime="2026-12-18T07:55">
                18 Dec, 07:55
              </TimelineTime>
              <TimelineTitle>Lesson 4 done</TimelineTitle>
              <Badge variant="success">Score 91%</Badge>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </Variant>
      <Variant title="One item">
        <Timeline className="max-w-sm">
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <TimelineTitle>Account created</TimelineTitle>
              <TimelineTime dateTime="2026-12-14">14 Dec 2026</TimelineTime>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </Variant>
    </>
  )
}

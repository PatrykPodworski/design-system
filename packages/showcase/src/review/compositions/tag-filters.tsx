"use client"

import * as React from "react"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Tag,
  TagGroup,
  TagLabel,
  TagRemove,
} from "@workspace/ui/components/tag"
import { Text } from "@workspace/ui/components/typography"

import { LESSON_TONES, lessons } from "../lessons"

const FILTERS = ["Week 1", "Week 2", "Done"]

function matches(filter: string, week: number, status: string) {
  return filter === status || filter === `Week ${week}`
}

/** Active filters above a list. Each tag is one filter, and its button removes it. */
export function TagFilters() {
  const [filters, setFilters] = React.useState(FILTERS)
  const weeks = filters.filter((filter) => filter.startsWith("Week"))
  const states = filters.filter((filter) => !filter.startsWith("Week"))
  const shown = lessons.filter(
    ({ week, status }) =>
      (!weeks.length || weeks.some((f) => matches(f, week, status))) &&
      (!states.length || states.some((f) => matches(f, week, status)))
  )

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Text variant="small" className="font-semibold">
          Filters
        </Text>
        <TagGroup aria-label="Active filters">
          {filters.map((filter) => (
            <li key={filter}>
              <Tag variant="outline">
                <TagLabel>{filter}</TagLabel>
                <TagRemove
                  aria-label={`Remove the filter ${filter}`}
                  onClick={() =>
                    setFilters(filters.filter((other) => other !== filter))
                  }
                />
              </Tag>
            </li>
          ))}
        </TagGroup>
        <Button variant="ghost" size="sm" onClick={() => setFilters(FILTERS)}>
          Reset
        </Button>
      </div>
      <ul className="flex glass flex-col rounded-2xl">
        {shown.map(({ id, title, week, status }) => (
          <li
            key={id}
            className="flex items-center justify-between gap-4 px-5 py-3 not-first:border-t"
          >
            <span className="font-semibold">{title}</span>
            <span className="flex items-center gap-3">
              <Text variant="muted">Week {week}</Text>
              <Badge variant={LESSON_TONES[status]}>{status}</Badge>
            </span>
          </li>
        ))}
      </ul>
      <Text variant="muted" aria-live="polite">
        {shown.length} of {lessons.length} lessons
      </Text>
    </div>
  )
}

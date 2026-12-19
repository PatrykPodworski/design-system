"use client"

import * as React from "react"
import { HashIcon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import {
  Tag,
  TagGroup,
  TagLabel,
  TagRemove,
} from "@workspace/ui/components/tag"

import { Variant } from "../variant"

const TOPICS = ["Grammar", "Travel", "Food", "Work"]

export function TagDemo() {
  const [topics, setTopics] = React.useState(TOPICS)

  return (
    <>
      <Variant title="Default and outline">
        <Tag>Grammar</Tag>
        <Tag variant="outline">Grammar</Tag>
      </Variant>
      <Variant
        title="Tones"
        note="Pink, mint and yellow tell kinds apart. They never mean a state."
      >
        <Tag variant="pink">Grammar</Tag>
        <Tag variant="mint">Travel</Tag>
        <Tag variant="yellow">Food</Tag>
        <Tag variant="pink">
          <TagLabel>Grammar</TagLabel>
          <TagRemove aria-label="Remove Grammar" />
        </Tag>
        <Tag variant="mint">
          <TagLabel>Travel</TagLabel>
          <TagRemove aria-label="Remove Travel" />
        </Tag>
        <Tag variant="yellow">
          <TagLabel>Food</TagLabel>
          <TagRemove aria-label="Remove Food" />
        </Tag>
      </Variant>
      <Variant title="With an icon">
        <Tag>
          <HashIcon aria-hidden="true" />
          travel
        </Tag>
        <Tag variant="outline">
          <HashIcon aria-hidden="true" />
          travel
        </Tag>
      </Variant>
      <Variant
        title="Removable, in a group"
        note="Remove one to see the group close up."
      >
        <TagGroup aria-label="Topics">
          {topics.map((topic) => (
            <li key={topic}>
              <Tag>
                <TagLabel>{topic}</TagLabel>
                <TagRemove
                  aria-label={`Remove ${topic}`}
                  onClick={() =>
                    setTopics(topics.filter((other) => other !== topic))
                  }
                />
              </Tag>
            </li>
          ))}
        </TagGroup>
        <Button variant="ghost" size="sm" onClick={() => setTopics(TOPICS)}>
          Reset
        </Button>
      </Variant>
      <Variant title="Removable, outline and disabled">
        <Tag variant="outline">
          <TagLabel>Food</TagLabel>
          <TagRemove aria-label="Remove Food" />
        </Tag>
        <Tag>
          <TagLabel>Locked</TagLabel>
          <TagRemove aria-label="Remove Locked" disabled />
        </Tag>
      </Variant>
      <Variant title="Long label in a narrow place">
        <div className="w-40 rounded-md border border-dashed p-2">
          <Tag>
            <TagLabel>Irregular verbs in the past tense</TagLabel>
            <TagRemove aria-label="Remove Irregular verbs in the past tense" />
          </Tag>
        </div>
      </Variant>
    </>
  )
}

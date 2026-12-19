import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"
import { Heading, Text } from "@workspace/ui/components/typography"

/** A teacher profile on a landing page: a short text, then facts in two stacked columns. */
export function DataListTeacher() {
  return (
    <section className="flex w-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <Avatar size="lg">
          <AvatarFallback>LO</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-0.5">
          <Heading level={3}>Lucía Ortega</Heading>
          <Text variant="muted">Teaches A1 and A2</Text>
        </div>
      </div>
      <Text>
        Lucía is from Valencia. She taught Spanish in Kraków for six years, so
        she knows which sounds are hard for Polish speakers.
      </Text>
      <DataList
        orientation="vertical"
        className="grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] items-start gap-x-8"
      >
        <DataListItem>
          <DataListLabel>Teaches since</DataListLabel>
          <DataListValue>2015</DataListValue>
        </DataListItem>
        <DataListItem>
          <DataListLabel>Students</DataListLabel>
          <DataListValue>1,240</DataListValue>
        </DataListItem>
        <DataListItem>
          <DataListLabel>Speaks</DataListLabel>
          <DataListValue className="flex flex-wrap gap-1.5">
            <Badge variant="secondary">Spanish</Badge>
            <Badge variant="secondary">Polish</Badge>
            <Badge variant="secondary">English</Badge>
          </DataListValue>
        </DataListItem>
      </DataList>
    </section>
  )
}

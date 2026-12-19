import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Tag, TagGroup } from "@workspace/ui/components/tag"
import { Link, Text } from "@workspace/ui/components/typography"

const posts = [
  {
    title: "Ser or estar: one rule that covers most cases",
    date: "12 December 2026",
    excerpt: 'Both mean "to be". The choice depends on what can change.',
    topics: [
      { name: "Grammar", tone: "pink" },
      { name: "Beginner", tone: "default" },
    ],
  },
  {
    title: "Twelve phrases for your first day in Madrid",
    date: "5 December 2026",
    excerpt: "From the airport to the first coffee, with the sounds to copy.",
    topics: [
      { name: "Travel", tone: "mint" },
      { name: "Food", tone: "yellow" },
    ],
  },
] as const

/** Post cards in a blog list. The tags name the topics, each topic in its own tone. */
export function TagPostCard() {
  return (
    <div className="flex w-full flex-col gap-4">
      {posts.map(({ title, date, excerpt, topics }) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{date}</CardDescription>
          </CardHeader>
          <CardContent>
            <Text>{excerpt}</Text>
          </CardContent>
          <CardFooter className="flex flex-wrap items-center justify-between gap-3">
            <TagGroup aria-label="Topics">
              {topics.map(({ name, tone }) => (
                <li key={name}>
                  <Tag variant={tone}>{name}</Tag>
                </li>
              ))}
            </TagGroup>
            <Link href="#/review/tag" className="text-sm">
              Read the post
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

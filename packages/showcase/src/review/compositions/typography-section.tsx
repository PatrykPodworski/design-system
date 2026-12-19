import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Heading,
  Link,
  List,
  ListItem,
  Text,
} from "@workspace/ui/components/typography"

/** A section of a landing page: heading, lead and a card with a numbered list. */
export function TypographySection() {
  return (
    <section className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Heading>What you can do after week one</Heading>
        <Text variant="lead">Seven lessons, 15 minutes each.</Text>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>You can</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <List ordered>
            <ListItem>Say hello and give your name</ListItem>
            <ListItem>Count to 100 and ask for a price</ListItem>
            <ListItem>Order a coffee without English</ListItem>
          </List>
          <Text variant="small">
            Not sure about your level?{" "}
            <Link href="#/review/typography">Take the placement test</Link>.
          </Text>
        </CardContent>
      </Card>
      <Text variant="caption">Prices include tax. Cancel at any time.</Text>
    </section>
  )
}

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"

const facts = [
  { label: "Course", value: "Spanish A1, 6 weeks" },
  { label: "Starts", value: "11 January 2027" },
  { label: "Teacher", value: "Lucía Ortega" },
  { label: "Paid", value: "€49.00" },
]

/** The page after a payment: the facts of the booking in a card. */
export function DataListBooking() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your place is booked</CardTitle>
        <CardDescription>We sent these details to your email.</CardDescription>
      </CardHeader>
      <CardContent>
        <DataList divided>
          {facts.map(({ label, value }) => (
            <DataListItem key={label}>
              <DataListLabel>{label}</DataListLabel>
              <DataListValue>{value}</DataListValue>
            </DataListItem>
          ))}
          <DataListItem>
            <DataListLabel>Payment</DataListLabel>
            <DataListValue>
              <Badge variant="success">Received</Badge>
            </DataListValue>
          </DataListItem>
        </DataList>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-3">
        <Button>Add to the calendar</Button>
        <Button variant="outline">Get the receipt</Button>
      </CardFooter>
    </Card>
  )
}

"use client"

import * as React from "react"

import { Calendar } from "@workspace/ui/components/calendar"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Progress } from "@workspace/ui/components/progress"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Slider } from "@workspace/ui/components/slider"
import { Switch } from "@workspace/ui/components/switch"
import { Textarea } from "@workspace/ui/components/textarea"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/toggle-group"
import { Card, CardContent } from "@workspace/ui/components/card"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
]

/** The basic form controls and a calendar. */
export function FormControls() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <>
      <div className="grid w-full max-w-sm gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="name@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" placeholder="Type a message" />
        </div>
        <Select items={fruits}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            {fruits.map((fruit) => (
              <SelectItem key={fruit.value} value={fruit.value}>
                {fruit.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms">Accept terms</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="notifications" defaultChecked />
          <Label htmlFor="notifications">Notifications</Label>
        </div>
        <RadioGroup defaultValue="comfortable">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="comfortable" id="r1" />
            <Label htmlFor="r1">Comfortable</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="compact" id="r2" />
            <Label htmlFor="r2">Compact</Label>
          </div>
        </RadioGroup>
        <Slider defaultValue={[40]} max={100} />
        <Progress value={60} />
        <ToggleGroup defaultValue={["bold"]}>
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
          <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
        </ToggleGroup>
        <div className="grid justify-items-start gap-2">
          <Label id="scope">Scope</Label>
          <ToggleGroup
            variant="segmented"
            size="sm"
            defaultValue={["global"]}
            aria-labelledby="scope"
          >
            <ToggleGroupItem value="global">Global</ToggleGroupItem>
            <ToggleGroupItem value="local">Local</ToggleGroupItem>
            <ToggleGroupItem value="off">Off</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="grid justify-items-start gap-2">
          <Label id="period">Period</Label>
          <ToggleGroup
            variant="segmented"
            defaultValue={["week"]}
            aria-labelledby="period"
          >
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
            <ToggleGroupItem value="month">Month</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      <Card size="sm">
        <CardContent>
          <Calendar mode="single" selected={date} onSelect={setDate} />
        </CardContent>
      </Card>
    </>
  )
}

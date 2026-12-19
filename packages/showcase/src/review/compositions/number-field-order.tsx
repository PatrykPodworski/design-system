"use client"

import * as React from "react"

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
import { Field, FieldLabel } from "@workspace/ui/components/field"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@workspace/ui/components/number-field"

const PRICE = 49
const euro = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" })

/** An order form: the number of places sets the total. */
export function NumberFieldOrder() {
  const id = React.useId()
  const [places, setPlaces] = React.useState<number | null>(2)
  const total = (places ?? 0) * PRICE

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Give the course as a gift</CardTitle>
        <CardDescription>
          Each person gets a code by email. Up to 10 places.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <Field className="max-w-40">
          <FieldLabel htmlFor={`${id}-places`}>Places</FieldLabel>
          <NumberField
            id={`${id}-places`}
            value={places}
            onValueChange={setPlaces}
            min={1}
            max={10}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
        <DataList divided>
          <DataListItem>
            <DataListLabel>Price for one place</DataListLabel>
            <DataListValue>{euro.format(PRICE)}</DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel>Total</DataListLabel>
            <DataListValue className="font-semibold" aria-live="polite">
              {euro.format(total)}
            </DataListValue>
          </DataListItem>
        </DataList>
      </CardContent>
      <CardFooter>
        <Button>Go to payment</Button>
      </CardFooter>
    </Card>
  )
}

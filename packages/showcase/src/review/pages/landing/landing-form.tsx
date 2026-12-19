import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { DatePicker } from "@workspace/ui/components/date-picker"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
} from "@workspace/ui/components/file-upload"
import { Input } from "@workspace/ui/components/input"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@workspace/ui/components/number-field"
import { TagsInput } from "@workspace/ui/components/tags-input"
import { Heading, Text } from "@workspace/ui/components/typography"

export function LandingForm() {
  return (
    <section
      id="trial"
      className="flex scroll-mt-20 flex-wrap items-start gap-x-16 gap-y-8"
    >
      <div className="flex flex-1 basis-72 flex-col gap-3">
        <Heading>Book a trial lesson</Heading>
        <Text variant="lead">
          The first lesson is free. A teacher calls you on the day you pick.
        </Text>
      </div>
      <Card className="flex-999 basis-96">
        <CardHeader>
          <CardTitle>Your trial lesson</CardTitle>
          <CardDescription>It takes 20 minutes.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="trial-name">Name</FieldLabel>
              <Input id="trial-name" autoComplete="name" />
            </Field>
            <div className="flex flex-wrap gap-4">
              <Field className="flex-1 basis-48">
                <FieldLabel htmlFor="trial-date">Day</FieldLabel>
                <DatePicker id="trial-date" />
              </Field>
              <Field className="flex-1 basis-40">
                <FieldLabel htmlFor="trial-minutes">Minutes a day</FieldLabel>
                <NumberField
                  id="trial-minutes"
                  defaultValue={15}
                  min={5}
                  max={60}
                  step={5}
                >
                  <NumberFieldGroup>
                    <NumberFieldDecrement />
                    <NumberFieldInput />
                    <NumberFieldIncrement />
                  </NumberFieldGroup>
                </NumberField>
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="trial-topics">
                Topics you care about
              </FieldLabel>
              <TagsInput
                id="trial-topics"
                defaultValue={["Travel", "Food"]}
                placeholder="Add a topic"
              />
              <FieldDescription>
                Press Enter or a comma after each topic.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="trial-test">
                An old test or certificate, if you have one
              </FieldLabel>
              <FileUpload accept="image/*,.pdf">
                <FileUploadDropzone inputProps={{ id: "trial-test" }} />
                <FileUploadList />
              </FileUpload>
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button size="lg">Book the lesson</Button>
        </CardFooter>
      </Card>
    </section>
  )
}

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Skeleton } from "@workspace/ui/components/skeleton"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"

/** A card, tabs and an accordion. */
export function ContainerKinds() {
  return (
    <>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Card title</CardTitle>
          <CardDescription>Card description</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardContent>
        <CardFooter>
          <Button className="w-full">Action</Button>
        </CardFooter>
      </Card>
      <Tabs defaultValue="account" className="w-full max-w-sm">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account" className="p-2 text-sm">
          Account settings.
        </TabsContent>
        <TabsContent value="password" className="p-2 text-sm">
          Password settings.
        </TabsContent>
      </Tabs>
      <Accordion className="w-full max-w-sm">
        <AccordionItem value="one">
          <AccordionTrigger>Which frameworks are supported?</AccordionTrigger>
          <AccordionContent>Vite, Next.js and Astro.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionTrigger>Where does the theme live?</AccordionTrigger>
          <AccordionContent>
            packages/ui/src/styles/globals.css
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  )
}

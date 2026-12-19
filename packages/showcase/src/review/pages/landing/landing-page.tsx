import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { PageBar } from "@workspace/ui/components/page-bar"
import { Heading, Link, Text } from "@workspace/ui/components/typography"

import { BackLink } from "../back-link"
import { LandingForm } from "./landing-form"
import { LandingHero } from "./landing-hero"
import { LandingPlan } from "./landing-plan"
import { LandingSteps } from "./landing-steps"

const questions = [
  {
    question: "Do I need to know any Spanish?",
    answer: "No. The course starts with the first words.",
  },
  {
    question: "What if I miss a day?",
    answer:
      "Nothing is lost. The next lesson waits, and the plan moves by one day.",
  },
  {
    question: "Can I get my money back?",
    answer: "Yes, in the first 14 days, with no questions.",
  },
]

/** A sample landing page for a language course, built from the new components. */
export function LandingPage() {
  return (
    <>
      <PageBar>
        <div className="mx-auto flex max-w-page items-center gap-2">
          <BackLink />
          <span className="me-auto font-semibold">Despacio</span>
          <Link href="#plan" className="max-sm:hidden">
            Plan
          </Link>
          <Link href="#questions" className="ms-4 max-sm:hidden">
            Questions
          </Link>
        </div>
      </PageBar>
      <LandingHero />
      <main className="px-6 py-16 md:py-24">
        <div className="mx-auto flex max-w-page flex-col gap-24">
          <LandingSteps />
          <LandingPlan />
          <LandingForm />
          <section id="questions" className="flex scroll-mt-20 flex-col gap-8">
            <Heading>Questions</Heading>
            <Accordion className="max-w-reading">
              {questions.map(({ question, answer }) => (
                <AccordionItem key={question} value={question}>
                  <AccordionTrigger>{question}</AccordionTrigger>
                  <AccordionContent>{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>
      <footer className="border-t px-6 py-8">
        <Text variant="muted" className="mx-auto max-w-page">
          A sample page. Write to{" "}
          <Link href="mailto:hola@example.com">hola@example.com</Link>.
        </Text>
      </footer>
    </>
  )
}

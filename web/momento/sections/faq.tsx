"use client"

import { ArrowUpRight } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

import { Container } from "../components/container"

const FAQS = [
  {
    q: "Momento is Bank?",
    a: "Momento is not a bank but rather a payment institution supervised by the Banque de France (under the number CIB 16958). We enable companies (existing ones or those in the process of being registered) to benefit from a payment account and all the means of payment necessary for the smooth running of their business (physical and virtual cards, direct debits, international transfers, cheque deposits). The funds are partly “segregated” in the books of Credit Mutuel Arkea. The other part is invested in qualified money market funds, the units of which are held in the books of Societe Generale in accordance with our legal and regulatory.",
  },
  { q: "Who can open a Momento account?", a: "" },
  { q: "How do international payment work?", a: "" },
]

export function Faq() {
  return (
    <section className="bg-muted/50 py-24">
      <Container inner>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col items-start gap-6">
            <h2 className="max-w-[360px] text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently Asked Questions about Momento
            </h2>
            <Button className="rounded-full font-medium">
              Check more FAQ
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full"
          >
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="rounded-xl border bg-card px-6 data-[state=open]:bg-card"
              >
                <AccordionTrigger className="text-base font-medium hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                {faq.a ? (
                  <AccordionContent className="text-sm text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                ) : null}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  )
}

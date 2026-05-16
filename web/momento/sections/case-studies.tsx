import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import { Container } from "../components/container"

const STORIES = [
  {
    name: "Julia Stefaline",
    role: "Founder • Zendesk",
    quote:
      "For a freelancer, traditional banks are really archaic. I know exactly how much I pay for every service I need.",
    tag: "Momento for Services",
  },
  {
    name: "Brandon Marron",
    role: "Founder • Starburst",
    quote:
      "Excellent service! We were able to deposit the share capital online, and the customer service was really helpful.",
    tag: "Momento for SaaS",
  },
]

export function CaseStudies() {
  return (
    <section className="py-24">
      <Container inner>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-4">
            <Badge className="rounded-full px-3 py-1 text-xs font-medium">
              CASE STUDIES
            </Badge>
            <h2 className="max-w-[520px] text-3xl font-semibold tracking-tight sm:text-4xl">
              Loved by industry leaders See what customer are saying.
            </h2>
          </div>
          <Button className="rounded-full font-medium">
            Customer stories
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {STORIES.map((story) => (
            <Card
              key={story.name}
              className="overflow-hidden rounded-2xl border-border p-0"
            >
              <div className="aspect-[16/9] w-full bg-muted" />
              <CardContent className="flex flex-col gap-4 p-8">
                <p className="text-lg text-foreground">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{story.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {story.role}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="rounded-full px-3 py-1"
                  >
                    {story.tag}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

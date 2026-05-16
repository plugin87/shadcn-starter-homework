import { ChevronDown } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { Container } from "../components/container"
import { DashboardPreview } from "./dashboard-preview"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative solid lime shape bleeding off the left edge
          (Figma: Group 39680 — sharp angular graphic, not a soft glow) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-28 top-36 size-56 rotate-45 rounded-lg bg-primary"
      />

      <Container className="relative flex flex-col items-center pt-12 text-center">
        <Badge
          variant="outline"
          className="rounded-full bg-background px-4 py-1.5 text-xs font-medium text-foreground"
        >
          Whatever your size, sector or stage of growth. 👍
        </Badge>

        <h1 className="mt-6 max-w-[820px] text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          The modern finance platform. All your business in one app.
        </h1>

        <p className="mt-6 max-w-[560px] text-base text-muted-foreground">
          Keep your business account needs safely organized under one roof.
          Manage money quickly, easily &amp; efficiently.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full font-medium">
            Discover our offers
            <ChevronDown data-icon="inline-end" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full font-medium"
          >
            Learn more
          </Button>
        </div>

        {/* Hero illustration overlapping the forest-green band */}
        <div className="relative mt-16 w-full">
          <div className="absolute inset-x-0 bottom-0 top-1/2 bg-brand-dark" />
          <div className="relative mx-auto max-w-[1120px]">
            <DashboardPreview />
          </div>
        </div>
      </Container>
    </section>
  )
}

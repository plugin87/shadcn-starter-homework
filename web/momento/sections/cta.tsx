import { Button } from "@/components/ui/button"

import { Container } from "../components/container"

export function Cta() {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-brand-dark-foreground">
      {/* Decorative lime shape (Figma: Group 39681) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-1/2 size-64 -translate-y-1/2 -rotate-12 rounded-full bg-primary/20 blur-2xl"
      />
      <Container className="relative flex flex-col items-center gap-6 py-24 text-center">
        <h2 className="max-w-[640px] text-3xl font-semibold tracking-tight sm:text-4xl">
          Sign up in minutes. Join the movement.
        </h2>
        <p className="max-w-[620px] text-base text-brand-dark-muted">
          Momento goal is to protect what&rsquo;s most precious to
          entrepreneurs: their time, energy and focus. We are creating the
          future of business banking and finance, and we&rsquo;d love you to
          join us.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full font-medium">
            Open an account
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-brand-dark-border bg-transparent font-medium text-brand-dark-foreground hover:bg-brand-dark-foreground/10 hover:text-brand-dark-foreground"
          >
            Book a demo
          </Button>
        </div>
      </Container>
    </section>
  )
}

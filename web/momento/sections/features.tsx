"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

import { Container } from "../components/container"

const TABS = [
  "Business account",
  "Invoice management",
  "Bookkeeping & reporting",
]

function FeatureCard({
  eyebrow,
  title,
  description,
  dark,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  dark?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-2xl border p-8",
        dark
          ? "bg-brand-dark text-brand-dark-foreground border-brand-dark-border"
          : "bg-card text-card-foreground"
      )}
    >
      <div className="flex min-h-[200px] flex-1 items-center justify-center">
        {children}
      </div>
      <div className="flex flex-col gap-2">
        <p
          className={cn(
            "text-xs font-medium tracking-wide",
            dark ? "text-primary" : "text-muted-foreground"
          )}
        >
          {eyebrow}
        </p>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p
          className={cn(
            "text-sm",
            dark ? "text-brand-dark-muted" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      </div>
    </div>
  )
}

export function Features() {
  return (
    <section className="bg-muted/50 py-24">
      <Container inner>
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge className="rounded-full px-3 py-1 text-xs font-medium">
            FEATURES
          </Badge>
          <h2 className="max-w-[640px] text-3xl font-semibold tracking-tight sm:text-4xl">
            All your finance modules in one app
          </h2>
          <p className="max-w-[520px] text-base text-muted-foreground">
            We have a range of price plans to match your needs, so you can
            start small and scale up.
          </p>
        </div>

        <Tabs defaultValue={TABS[0]} className="mt-10 items-center">
          <TabsList className="rounded-full">
            {TABS.map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="rounded-full px-4"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <FeatureCard
            dark
            eyebrow="SWIFT PAYMENT"
            title="Wire money in 18 currencies."
            description="Send and receive transfers inside the SEPA zone and beyond via SWIFT."
          >
            <div className="grid w-full grid-cols-2 gap-3">
              {[
                "2,000.00 / US Dollar",
                "4,500.00 / Australian Dollar",
                "2,500.00 / EURO",
                "10,000.00 / British Pound",
                "800.000 / Rupiah",
                "1,500.00 / Singapore Dollar",
              ].map((c) => {
                const [amount, name] = c.split(" / ")
                return (
                  <div
                    key={c}
                    className="rounded-xl border border-brand-dark-border bg-brand-dark-foreground/5 p-3"
                  >
                    <p className="text-sm font-medium">{amount}</p>
                    <p className="text-xs text-brand-dark-muted">{name}</p>
                  </div>
                )
              })}
            </div>
          </FeatureCard>

          <FeatureCard
            eyebrow="PAYMENTS"
            title="Business IBANs account."
            description="The all-in-one account you can open in 10 minutes. Unlimited transaction history Invoicing."
          >
            <div className="w-full rounded-xl border bg-background p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Mastercard
                </span>
                <span className="text-xl font-semibold">£10,431</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm">
                <span className="text-muted-foreground">IBAN</span>
                <span className="text-muted-foreground">£1 = $1.3569</span>
              </div>
              <Button className="mt-4 w-full rounded-full">Send Money</Button>
            </div>
          </FeatureCard>

          <FeatureCard
            eyebrow="ANALYTIC & REPORT"
            title="Transaction analytic & report."
            description="Transaction simple, fast and guaranteed financing solutions. Oh, and without paperwork payment only digital."
          >
            <div className="w-full rounded-xl border bg-background p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Business account
                  </p>
                  <p className="text-xl font-semibold">$20,126.00</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  Jan 10 - Jan 16
                </span>
              </div>
              <div className="mt-4 flex items-end gap-4">
                <div className="flex h-24 flex-col justify-between text-[10px] text-muted-foreground">
                  {["10k", "7k", "5k", "3k", "0k"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="flex h-24 flex-1 items-end gap-2">
                  {[40, 70, 55, 90, 60, 80].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded bg-primary"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span>$6,250</span>
                <span>Income</span>
                <span>Expenses</span>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            dark
            eyebrow="ACCOUNT HOLDER"
            title="Organize your finances."
            description="Open multiple accounts to separate budgets or isolate expenses."
          >
            <div className="flex w-full flex-col gap-3">
              <div className="rounded-xl border border-brand-dark-border bg-primary p-4 text-primary-foreground">
                <p className="text-xs font-medium">PLUS CARD</p>
                <p className="mt-6 text-sm tracking-widest">**** 8877 9666</p>
              </div>
              <div className="rounded-xl border border-brand-dark-border bg-brand-dark-foreground/5 p-4">
                <p className="text-xs font-medium">BASIC CARD</p>
                <p className="mt-6 text-sm tracking-widest text-brand-dark-muted">
                  **** 8862 5656
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Button className="rounded-full">Discover our card</Button>
                <a href="#" className="text-sm font-medium text-primary">
                  Learn More
                </a>
              </div>
            </div>
          </FeatureCard>
        </div>
      </Container>
    </section>
  )
}

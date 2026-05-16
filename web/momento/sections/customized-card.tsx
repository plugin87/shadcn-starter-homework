import { Download } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { Container } from "../components/container"

const ROWS = [
  {
    label: "Card type",
    hint: "Personalize settings of your One card (included).",
    plus: "Physical",
    premium: "Physical & Vitual",
  },
  {
    label: "Accounts",
    hint: "Create several accounts with individual IBANs.",
    plus: "2",
    premium: "5",
  },
  {
    label: "Card payment limits",
    hint: "Per calendar month",
    plus: "$50,000",
    premium: "$200,000",
  },
  {
    label: "Cash withdrawal limits",
    hint: "per calendar month",
    plus: "$2,500",
    premium: "$5,000",
  },
  {
    label: "Card Insurance",
    hint: "Per account Momento",
    plus: "Fraudulent payments",
    premium: "Premium coverage",
  },
]

function CardVisual({
  label,
  number,
  dark,
}: {
  label: string
  number: string
  dark?: boolean
}) {
  return (
    <div
      className={cn(
        "flex aspect-[1.6/1] w-full max-w-[300px] flex-col justify-between rounded-2xl border p-5 shadow-lg",
        dark
          ? "bg-brand-dark text-brand-dark-foreground border-brand-dark-border"
          : "bg-primary text-primary-foreground"
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Momento</span>
        <span className="text-xs font-medium">{label}</span>
      </div>
      <div>
        <p className="text-base tracking-widest">{number}</p>
        <p className="mt-1 text-xs opacity-70">VISA</p>
      </div>
    </div>
  )
}

export function CustomizedCard() {
  return (
    <section className="py-24">
      <Container inner>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <Badge className="rounded-full px-3 py-1 text-xs font-medium">
              CUSTOM CARD
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Customized cards available with every plan.
            </h2>
            <p className="max-w-[480px] text-base text-muted-foreground">
              Pay securely online and in-store with physical and virtual cards.
              Transparent pricing - no hidden fees. Monthly payment limits up to
              $60,000.
            </p>
          </div>
          <div className="flex items-center justify-center gap-6">
            <CardVisual label="PLUS CARD" number="**** 8877 9666" />
            <CardVisual label="PREMIUM CARD" number="**** 1001 8899" dark />
          </div>
        </div>

        {/* Comparison table */}
        <div className="mt-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-base font-medium">The essentials</p>
              <h3 className="text-2xl font-semibold tracking-tight">
                Discover the Momento Card.
              </h3>
            </div>
            <Button variant="outline" className="rounded-full font-medium">
              <Download data-icon="inline-start" />
              Download in PDF Format
            </Button>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-4 pr-6 text-sm font-medium text-muted-foreground" />
                  <th className="py-4 pr-6 text-base font-semibold">
                    Discover Plus Card
                  </th>
                  <th className="py-4 text-base font-semibold">
                    Discover Premium Card
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label} className="border-b">
                    <td className="py-6 pr-6 align-top">
                      <p className="font-medium">{row.label}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {row.hint}
                      </p>
                    </td>
                    <td className="py-6 pr-6 align-top">{row.plus}</td>
                    <td className="py-6 align-top">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  )
}

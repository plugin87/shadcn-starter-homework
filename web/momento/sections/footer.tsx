import { Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

import { Container } from "../components/container"

const COLUMNS = [
  {
    title: "The Momento",
    links: [
      "Payment methods",
      "Business cards",
      "Accounting",
      "Google Pay",
      "Apple Pay",
    ],
  },
  {
    title: "Tools",
    links: [
      "Banking comparators",
      "Transfer account",
      "Company creation",
      "API",
    ],
  },
  {
    title: "Support",
    links: ["24/7 support", "Help center", "Free tools", "Community"],
  },
  {
    title: "About",
    links: [
      "Our story",
      "Our customer",
      "Careers",
      "Financial glossary",
      "Become a partners",
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-background text-foreground">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground text-sm font-bold">
                M
              </span>
              <span className="text-xl font-semibold">Momento</span>
            </div>
            <div>
              <p className="font-medium">Customer service</p>
              <p className="text-sm text-muted-foreground">
                7/7 support by chat, phone or email
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold">4.9</span>
              <div className="flex flex-col">
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  REVIEW FROM TRUSTPILOT
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <p className="text-sm font-semibold">{col.title}</p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-medium">Follow our latest news</p>
            <form className="flex w-full max-w-sm items-center gap-2">
              <Input type="email" placeholder="Email address" />
              <Button type="submit" className="rounded-md font-medium">
                Submit
              </Button>
            </form>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-full font-medium">
              Android
            </Button>
            <Button variant="outline" className="rounded-full font-medium">
              IOS
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Momento Ltd. © 2023. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { label: "Facebook", glyph: "f" },
              { label: "LinkedIn", glyph: "in" },
              { label: "Twitter", glyph: "X" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="grid size-9 place-items-center rounded-full border border-border text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {social.glyph}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}

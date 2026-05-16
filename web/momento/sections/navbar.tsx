import { Button } from "@/components/ui/button"

import { Container } from "../components/container"

const NAV_LINKS = ["Products", "Solution", "Integration", "Resources"]

export function Navbar() {
  return (
    <Container className="flex h-[88px] items-center justify-between">
      {/* Logo */}
      <a href="#" className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-md bg-brand-dark text-brand-dark-foreground text-sm font-bold">
          M
        </span>
        <span className="text-xl font-semibold tracking-tight">Momento</span>
      </a>

      {/* Menu */}
      <nav className="hidden items-center gap-9 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="text-sm font-medium text-foreground/80 hover:text-foreground"
          >
            {link}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <div className="flex items-center gap-4">
        <a
          href="#"
          className="hidden text-sm font-medium text-foreground/80 hover:text-foreground sm:inline"
        >
          Sign in
        </a>
        <Button className="rounded-full font-medium">Open an account</Button>
      </div>
    </Container>
  )
}

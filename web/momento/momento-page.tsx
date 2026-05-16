import { AnnouncementBar } from "./sections/announcement-bar"
import { CaseStudies } from "./sections/case-studies"
import { Cta } from "./sections/cta"
import { CustomizedCard } from "./sections/customized-card"
import { Faq } from "./sections/faq"
import { Features } from "./sections/features"
import { Footer } from "./sections/footer"
import { Hero } from "./sections/hero"
import { LogoStrip } from "./sections/logo-strip"
import { Navbar } from "./sections/navbar"

/**
 * Momento landing page — rebuilt from Figma node 5088-11199
 * ("design-lazyyy-figma-uikit-pro"). Self-contained under web/ so it can be
 * run/tested independently of the main app structure.
 */
export function MomentoPage() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <LogoStrip />
      <CaseStudies />
      <Features />
      <CustomizedCard />
      <Faq />
      <Cta />
      <Footer />
    </main>
  )
}

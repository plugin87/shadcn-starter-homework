import { Container } from "../components/container"

/**
 * Client logo strip. Uses the real exported logo assets (white variants for
 * the dark-green band) from Figma — order matches the original design.
 */
const LOGOS = [
  { name: "OpenAI", src: "/clients/openai.png" },
  { name: "mParticle", src: "/clients/mparticle.png" },
  { name: "Starburst", src: "/clients/starburst.png" },
  { name: "CapacitorJS", src: "/clients/capacitorjs.png" },
  { name: "Apollo", src: "/clients/apollo.png" },
  { name: "Teamwork", src: "/clients/teamwork.png" },
]

export function LogoStrip() {
  return (
    <section className="bg-brand-dark text-brand-dark-foreground">
      <Container className="flex flex-col items-center gap-8 py-16">
        <p className="text-sm text-brand-dark-muted">
          The fastest-growing companies use Momento.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {LOGOS.map((logo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={logo.name}
              src={logo.src}
              alt={logo.name}
              className="h-7 w-auto object-contain"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

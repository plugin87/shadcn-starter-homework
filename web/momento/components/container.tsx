import { cn } from "@/lib/utils"

/**
 * Page content container. The Figma frame is 1440px wide with most section
 * content inset to 1120px (160px gutters). We cap at 1280px with responsive
 * gutters and an optional inner 1120px width.
 */
export function Container({
  className,
  inner = false,
  children,
}: {
  className?: string
  inner?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 lg:px-10",
        inner ? "max-w-[1200px]" : "max-w-[1280px]",
        className
      )}
    >
      {children}
    </div>
  )
}

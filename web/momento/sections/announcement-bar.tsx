import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export function AnnouncementBar() {
  return (
    <div className="bg-brand-dark text-brand-dark-foreground">
      <div className="relative mx-auto flex h-11 max-w-[1440px] items-center justify-center px-6 text-sm">
        <p className="flex items-center gap-2 text-center">
          <span>🎉 Announcing our $60 million Series A, led by mail!</span>
          <a
            href="#"
            className={cn(
              "font-medium underline underline-offset-4",
              "text-primary"
            )}
          >
            Learn more
          </a>
        </p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          className="absolute right-6 text-brand-dark-muted hover:text-brand-dark-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  )
}

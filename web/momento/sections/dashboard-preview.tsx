import {
  ArrowLeft,
  Asterisk,
  Bell,
  Calendar,
  ChevronDown,
  Filter,
  LayoutDashboard,
  Search,
  Star,
  Upload,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * Dashboard mockup — rebuilt 1:1 from the original Figma screenshot
 * (hero illustration, Figma node 5088:11256 / Group 39719).
 */
const BARS = [
  { label: "Feb 10", height: 60, selected: false },
  { label: "Feb 11", height: 84, selected: true },
  { label: "Feb 12", height: 72, selected: false },
  { label: "Feb 13", height: 66, selected: false },
  { label: "Feb 14", height: 48, selected: false },
]

function MiniChart({ pattern }: { pattern: number[] }) {
  return (
    <div className="flex h-12 items-end gap-1.5">
      {pattern.map((h, i) => (
        <div
          key={i}
          className={cn(
            "w-2 rounded-sm",
            h >= 80 ? "bg-brand" : "bg-muted"
          )}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

export function DashboardPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xl">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col gap-6 border-r p-5 md:flex">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Asterisk className="size-6 text-brand" />
              <span className="text-lg font-bold">Momento</span>
            </div>
            <span className="grid size-8 place-items-center rounded-md bg-brand text-brand-foreground">
              <ArrowLeft className="size-4" />
            </span>
          </div>

          <p className="text-[11px] font-medium tracking-widest text-muted-foreground">
            OVERVIEW
          </p>

          <nav className="flex flex-col gap-1">
            <span className="relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-brand">
              <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
              <LayoutDashboard className="size-4" />
              <span className="flex-1">Dashboard</span>
              <span className="rounded-full bg-brand/10 px-2 text-xs text-brand">
                5
              </span>
            </span>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="flex items-center gap-3 px-3 py-2.5">
                <span className="size-5 rounded-full bg-muted" />
                <span
                  className="h-2.5 rounded-full bg-muted"
                  style={{ width: `${70 - i * 6}%` }}
                />
              </span>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <div className="flex-1 p-5">
          {/* Topbar */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-1 items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground sm:max-w-xs">
              <span className="flex items-center gap-2">
                <Search className="size-4" />
                Search for transaction...
              </span>
              <kbd className="rounded border bg-background px-1.5 text-xs">
                /
              </kbd>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-muted">
                <Star className="size-4 text-muted-foreground" />
              </span>
              <span className="grid size-9 place-items-center rounded-full bg-muted">
                <Bell className="size-4 text-muted-foreground" />
              </span>
              <div className="size-9 rounded-full bg-muted" />
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Patrick Olsen</p>
                <p className="text-xs text-muted-foreground">
                  patrickolsen@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="mt-8 flex items-end justify-between">
            <div>
              <h3 className="text-xl font-semibold">Overview</h3>
              <p className="text-sm text-muted-foreground">
                Thursday, 20 February 2023
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Calendar className="size-4" />
                1 Feb 23 - 28 Feb 23
                <ChevronDown className="size-4" />
              </Button>
              <Button
                size="sm"
                className="gap-2 bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <Upload className="size-4" />
                Export Data
              </Button>
            </div>
          </div>

          {/* Body */}
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
            {/* Money flow */}
            <div className="rounded-xl border p-5">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Money flow</p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="size-4" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    5 days ago
                    <ChevronDown className="size-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-6 flex gap-4">
                <div className="flex h-52 flex-col justify-between py-1 text-[10px] text-muted-foreground">
                  {["5k", "4k", "3k", "2k", "1k", "0"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="relative flex-1">
                  {/* dashed gridlines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="border-t border-dashed" />
                    ))}
                  </div>
                  {/* bars */}
                  <div className="relative flex h-52 items-end gap-6 px-2">
                    {BARS.map((bar) => (
                      <div
                        key={bar.label}
                        className="relative flex flex-1 items-end justify-center"
                        style={{ height: "100%" }}
                      >
                        {bar.selected ? (
                          <div
                            className="relative w-full max-w-16 rounded-lg bg-brand"
                            style={{ height: `${bar.height}%` }}
                          >
                            <div className="absolute -top-2 inset-x-0 h-3 rounded-lg bg-primary" />
                            {/* tooltip */}
                            <div className="absolute -right-4 top-6 z-10 w-44 translate-x-full rounded-lg border bg-card p-3 shadow-lg">
                              <div className="flex flex-col gap-2 text-xs">
                                <div className="flex items-center justify-between gap-4">
                                  <span className="flex items-center gap-1.5 text-muted-foreground">
                                    <span className="size-1.5 rounded-full bg-primary" />
                                    Income
                                  </span>
                                  <span className="font-medium">$4,690.00</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                  <span className="flex items-center gap-1.5 text-muted-foreground">
                                    <span className="size-1.5 rounded-full bg-brand" />
                                    Outcome
                                  </span>
                                  <span className="font-medium">$3,660.00</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                  <span className="flex items-center gap-1.5 text-muted-foreground">
                                    <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                                    Others
                                  </span>
                                  <span className="font-medium">$0.00</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div
                            className="w-full max-w-16 rounded-lg bg-muted"
                            style={{ height: `${bar.height}%` }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex gap-6 pl-10 pr-2">
                {BARS.map((bar) => (
                  <span
                    key={bar.label}
                    className="flex-1 text-center text-[10px] text-muted-foreground"
                  >
                    {bar.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-5">
              <div className="rounded-xl bg-muted/50 p-5">
                <p className="text-sm text-muted-foreground">Business Card</p>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-semibold">$12,245.00</p>
                    <p className="mt-1 text-xs text-destructive">
                      - 0,5% from last week
                    </p>
                  </div>
                  <MiniChart pattern={[40, 55, 35, 85, 45]} />
                </div>
              </div>
              <div className="rounded-xl bg-muted/50 p-5">
                <p className="text-sm text-muted-foreground">Money Saving</p>
                <div className="mt-3 flex items-end justify-between">
                  <p className="text-2xl font-semibold">$3,332.00</p>
                  <MiniChart pattern={[35, 50, 80, 60, 90]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

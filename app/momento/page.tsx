import type { Metadata } from "next"

import { MomentoPage } from "@/web/momento/momento-page"

export const metadata: Metadata = {
  title: "Momento — The modern finance platform",
  description:
    "All your business in one app. Rebuilt from Figma (design-lazyyy-figma-uikit-pro).",
}

export default function Page() {
  return <MomentoPage />
}

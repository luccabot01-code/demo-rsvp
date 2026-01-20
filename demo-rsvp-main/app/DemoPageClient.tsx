"use client"

import { RSVPPageClient } from "@/components/rsvp-page-client"
import { DemoBadge } from "@/components/demo-badge"
import { ThemeToggleWithPhoto } from "@/components/theme-toggle-with-photo"
import { DEMO_EVENT } from "@/lib/demo-data"

export function DemoPageClient() {
  return (
    <>
      <DemoBadge />
      <ThemeToggleWithPhoto />
      <RSVPPageClient event={DEMO_EVENT} isDemo={true} />
    </>
  )
}

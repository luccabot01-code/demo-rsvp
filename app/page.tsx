import type { Metadata } from "next"
import { DemoDashboardMain } from "./DemoDashboardMain"

export const metadata: Metadata = {
  title: "Demo Dashboard - Flor & Montana's Wedding",
  description: "View the event dashboard demo with sample RSVP responses.",
}

export default function HomePage() {
  return <DemoDashboardMain />
}

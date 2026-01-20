import { RSVPPageClient } from "@/components/rsvp-page-client"
import { DEMO_EVENT } from "@/lib/demo-data"

export default function DemoRSVPPage() {
  return <RSVPPageClient event={DEMO_EVENT} isDemo={true} />
}

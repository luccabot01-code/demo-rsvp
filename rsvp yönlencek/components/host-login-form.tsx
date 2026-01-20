"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EventSelectorDialog } from "@/components/event-selector-dialog"
import type { Event } from "@/lib/types"
import { verifyAndCreateSession } from "@/app/verify/actions"
import { motion, AnimatePresence } from "framer-motion"

export function HostLoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showEventSelector, setShowEventSelector] = useState(false)
  const [userEvents, setUserEvents] = useState<
    Pick<Event, "id" | "slug" | "title" | "event_type" | "date" | "cover_image_url">[]
  >([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()

      const { data: events, error: queryError } = await supabase
        .from("events")
        .select("id, slug, title, event_type, date, cover_image_url")
        .eq("host_email", email)
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (queryError) throw queryError

      if (!events || events.length === 0) {
        setError("No events found for this email address. Please create an event first.")
        setIsLoading(false)
        return
      }

      if (events.length === 1) {
        await verifyAndCreateSession(events[0].slug, email)
      } else {
        setUserEvents(events)
        setShowEventSelector(true)
        setIsLoading(false)
      }
    } catch (err) {
      console.error("[v0] Host login error:", err)
      setError(err instanceof Error ? err.message : "Failed to login")
      setIsLoading(false)
    }
  }

  const handleEventSelect = async (slug: string) => {
    await verifyAndCreateSession(slug, email)
  }

  const handleCloseEventSelector = () => {
    setShowEventSelector(false)
    setUserEvents([])
    setIsLoading(false)
  }

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="glass-card shadow-soft hover:shadow-soft-lg transition-all duration-300">
          <CardHeader>
            <CardTitle>Access Your Dashboard</CardTitle>
            <CardDescription>Enter your email to manage your events</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Label htmlFor="login-email">Your Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sarah@example.com"
                  inputMode="email"
                  className="input-glow transition-all duration-300"
                />
              </motion.div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive border border-destructive/20"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full btn-gradient shadow-soft hover:shadow-soft-lg transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? "Checking..." : "Access Dashboard"}
                </Button>
              </motion.div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {showEventSelector && (
        <EventSelectorDialog
          open={showEventSelector}
          events={userEvents}
          email={email}
          onSelectEvent={handleEventSelect}
          onClose={handleCloseEventSelector}
        />
      )}
    </>
  )
}

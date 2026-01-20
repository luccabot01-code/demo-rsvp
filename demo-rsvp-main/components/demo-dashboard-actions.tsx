"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Check, LinkIcon, QrCode, ExternalLink } from "lucide-react"
import type { Event, RSVP } from "@/lib/types"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Dialog, DialogContent } from "@/components/ui/dialog"

interface DemoDashboardActionsProps {
  event: Event
  rsvps: RSVP[]
}

export function DemoDashboardActions({ event, rsvps }: DemoDashboardActionsProps) {
  const [copied, setCopied] = useState(false)
  const [isQROpen, setIsQROpen] = useState(false)
  const inviteUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/demo-rsvp`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl)
      setCopied(true)
      toast.success("RSVP link copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error("Failed to copy link")
    }
  }

  const handleExportCSV = () => {
    toast.info("Export is disabled in demo mode")
  }

  const handleOpenLink = () => {
    window.location.href = "/demo-rsvp"
  }

  const handleQRCode = () => {
    setIsQROpen(true)
  }

  const validRsvpCount = rsvps.filter(
    (rsvp) => rsvp.attendance_status === "attending" || rsvp.attendance_status === "not_attending",
  ).length

  const buttonVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    hover: { x: 4 },
  }

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="glass-card shadow-soft hover:shadow-soft-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Actions</CardTitle>
            <CardDescription className="text-xs">Manage your event</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <motion.div
              variants={buttonVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
              transition={{ delay: 0.05 }}
            >
              <Button
                onClick={handleOpenLink}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2 h-auto py-2.5 px-3 glass hover:bg-primary/5 transition-all duration-300 bg-transparent"
              >
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1 text-left text-sm">Open Invitation Link</span>
              </Button>
            </motion.div>

            <motion.div
              variants={buttonVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
              transition={{ delay: 0.1 }}
            >
              <Button
                onClick={handleCopyLink}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2 h-auto py-2.5 px-3 glass hover:bg-primary/5 transition-all duration-300 bg-transparent"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <LinkIcon className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="flex-1 text-left text-sm">{copied ? "Link Copied!" : "Copy Invitation Link"}</span>
                {!copied && <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
              </Button>
            </motion.div>

            <motion.div
              variants={buttonVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
              transition={{ delay: 0.15 }}
            >
              <Button
                onClick={handleQRCode}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2 py-2.5 px-3 glass hover:bg-primary/5 transition-all duration-300 bg-transparent"
              >
                <QrCode className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">View QR Code</span>
              </Button>
            </motion.div>

            <motion.div
              variants={buttonVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
              transition={{ delay: 0.2 }}
            >
              <Button
                onClick={handleExportCSV}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2 py-2.5 px-3 glass hover:bg-primary/5 transition-all duration-300 bg-transparent opacity-50 cursor-not-allowed"
                disabled
              >
                <span className="text-sm">Export Guest List</span>
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={isQROpen} onOpenChange={setIsQROpen}>
        <DialogContent className="max-w-md">
          <div className="space-y-4 pt-4">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">QR Code</h3>
              <p className="text-sm text-muted-foreground">Scan to open RSVP page (Demo mode - download disabled)</p>
            </div>
            <div className="flex justify-center">
              <div className="rounded-lg border p-4 bg-white">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(inviteUrl)}`}
                  alt="QR Code"
                  className="w-60 h-60"
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

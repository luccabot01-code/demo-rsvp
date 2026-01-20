"use client"

import { useState } from "react"
import { DashboardStats } from "@/components/dashboard-stats"
import { RSVPTable } from "@/components/rsvp-table"
import { DemoBadge } from "@/components/demo-badge"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardActions } from "@/components/dashboard-actions"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { DEMO_EVENT, DEMO_RSVPS } from "@/lib/demo-data"

export function DemoDashboardMain() {
  const [isDemoAlertOpen, setIsDemoAlertOpen] = useState(false)

  const handleDemoAction = () => {
    setIsDemoAlertOpen(true)
  }

  return (
    <>
      <DemoBadge />

      <AlertDialog open={isDemoAlertOpen} onOpenChange={setIsDemoAlertOpen}>
        <AlertDialogContent 
          className="max-w-[95vw] md:max-w-md p-0 gap-0 bg-background border border-border shadow-2xl [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-foreground/20 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb:hover]:bg-foreground/30 [scrollbar-width:thin]"
        >
          <div className="overflow-x-hidden w-full">
            <AlertDialogTitle className="sr-only">Feature Unavailable</AlertDialogTitle>
            
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsDemoAlertOpen(false)}
              className="absolute top-4 right-4 p-3 rounded-full bg-background hover:bg-muted transition-colors duration-200 z-50 cursor-pointer border border-border"
              aria-label="Close"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <motion.div 
              className="relative p-8 bg-destructive text-destructive-foreground overflow-hidden border-b border-border rounded-t-lg"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-5"></div>
              
              <div className="relative z-10">
                <motion.div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-destructive-foreground/10 mb-4 border border-destructive-foreground/20"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 200 }}
                >
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </motion.div>
                <motion.h2 
                  className="text-3xl font-bold mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  Feature Unavailable
                </motion.h2>
                <motion.p 
                  className="text-destructive-foreground/80 text-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  This feature is disabled in demo mode
                </motion.p>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div 
              className="p-6 md:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <p className="text-muted-foreground mb-6">
                This feature is not available in the demo version. 
                Purchase the full platform to unlock all functionality.
              </p>
              <Button 
                onClick={() => setIsDemoAlertOpen(false)}
                className="w-full"
              >
                Got it
              </Button>
            </motion.div>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <div
        data-dashboard="true"
        className="min-h-screen lg:h-screen bg-background overflow-x-hidden overflow-y-auto lg:overflow-hidden flex-col"
      >
        <div className="w-full mx-auto px-4 md:px-6 py-4 md:py-4 max-w-[1600px] flex-1 flex flex-col gap-6 md:gap-4 lg:gap-4 lg:overflow-hidden">
          <DashboardHeader event={DEMO_EVENT} isDemo={true} onDemoAction={handleDemoAction} />

          <div className="flex flex-col lg:grid lg:grid-cols-[1fr_400px] gap-6 md:gap-4 lg:gap-4 flex-1 lg:overflow-hidden">
            <div className="flex flex-col gap-6 md:gap-4 lg:gap-3 lg:overflow-hidden">
              <DashboardStats rsvps={DEMO_RSVPS} />

              <div className="flex-1 lg:overflow-hidden">
                <RSVPTable rsvps={DEMO_RSVPS} eventId={DEMO_EVENT.id} slug="demo" isDemo={true} onDemoAction={handleDemoAction} />
              </div>
            </div>

            <div className="space-y-6 md:space-y-4 lg:space-y-6 lg:order-none order-first lg:overflow-y-auto">
              <DashboardActions event={DEMO_EVENT} rsvps={DEMO_RSVPS} isDemo={true} onDemoAction={handleDemoAction} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

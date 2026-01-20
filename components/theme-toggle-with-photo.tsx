"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function ThemeToggleWithPhoto() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = mounted ? theme : "light"

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      {/* Theme Toggle Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="h-12 w-12 md:h-14 md:w-14 rounded-full backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 shadow-lg hover:bg-white/20 dark:hover:bg-black/30 hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Toggle theme"
      >
        <Sun className="h-5 w-5 md:h-6 md:w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-5 w-5 md:h-6 md:w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>

      {/* Photo that changes with theme */}
      <motion.div
        className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 dark:border-white/10"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        {currentTheme === "dark" ? (
          <img
            src="/couple-photo-dark-romantic.jpg"
            alt="Flor & Montana"
            className="w-24 h-24 md:w-28 md:h-28 object-cover"
          />
        ) : (
          <img
            src="/couple-photo-bright-sunny.jpg"
            alt="Flor & Montana"
            className="w-24 h-24 md:w-28 md:h-28 object-cover"
          />
        )}
      </motion.div>
    </motion.div>
  )
}

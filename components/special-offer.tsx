"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SpecialOffer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => setIsVisible(false)

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    handleClose()
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="bg-gradient-to-br from-accent/20 to-primary/20 backdrop-blur-md border border-accent/50 rounded-2xl p-6 shadow-2xl max-w-sm">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 hover:bg-accent/20 rounded-lg transition-colors"
        >
          <X size={20} className="text-foreground" />
        </button>

        <div className="pr-6">
          <h3 className="text-2xl font-bold text-primary mb-2">Special Offer!</h3>
          <p className="text-foreground/80 mb-4 text-sm">
            Get 15% off your first junk removal service. Limited time offer!
          </p>
          <p className="text-xs text-foreground/60 mb-4">Use code: <span className="font-bold text-accent">JUNK15</span></p>

          <Button
            onClick={handleContactClick}
            className="w-full bg-primary hover:bg-white text-white hover:text-primary font-semibold py-2 rounded-lg transition-all duration-300"
          >
            Claim Offer
          </Button>
        </div>
      </div>
    </div>
  )
}

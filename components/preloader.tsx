"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center animate-fade-in">
      <div className="relative flex flex-col items-center gap-4">
        <div className="animate-float">
          <Image
            src="/logo.png"
            alt="Today Junk Removal"
            width={120}
            height={120}
            className="w-full h-full object-contain drop-shadow-lg"
            priority
          />
        </div>
        <div className="animate-pulse text-primary text-lg font-semibold">Loading...</div>
      </div>
    </div>
  )
}

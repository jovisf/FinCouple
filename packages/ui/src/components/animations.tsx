"use client"

import React, { useEffect } from "react"
import { motion, AnimatePresence, HTMLMotionProps } from "framer-motion"
import confetti from "canvas-confetti"

// 1. Confetti pop on completion helper
export function triggerConfettiPop() {
  const duration = 2.5 * 1000
  const animationEnd = Date.now() + duration
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min
  }

  const interval: NodeJS.Timeout = setInterval(function () {
    const timeLeft = animationEnd - Date.now()

    if (timeLeft <= 0) {
      return clearInterval(interval)
    }

    const particleCount = 50 * (timeLeft / duration)
    // since particles fall down, animate a bit higher than random
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ["#7C3AED", "#D97706", "#3B82F6"]
    })
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ["#7C3AED", "#D97706", "#3B82F6"]
    })
  }, 250)
}

interface ConfettiActiveProps {
  active: boolean
}

export function ConfettiPop({ active }: ConfettiActiveProps) {
  useEffect(() => {
    if (active) {
      triggerConfettiPop()
    }
  }, [active])

  return null
}

// 2. Spring physics bounce for alerts
export const springBouncePreset = {
  initial: { scale: 0.9, opacity: 0, y: 10 },
  animate: { 
    scale: 1, 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17,
      mass: 0.8
    }
  },
  exit: { 
    scale: 0.9, 
    opacity: 0, 
    y: 10,
    transition: {
      duration: 0.15
    }
  }
}

interface SpringBounceProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
}

export function SpringBounce({ children, className, ...props }: SpringBounceProps) {
  return (
    <motion.div
      {...springBouncePreset}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// 3. Slide-overs preset
export const slideOverPreset = {
  initial: { x: "100%", opacity: 0.8 },
  animate: { 
    x: 0, 
    opacity: 1,
    transition: { 
      type: "spring", 
      damping: 26, 
      stiffness: 240 
    }
  },
  exit: { 
    x: "100%", 
    opacity: 0.8,
    transition: { 
      type: "spring", 
      damping: 30, 
      stiffness: 300 
    }
  }
}

interface SlideOverProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
  title?: string
}

export function SlideOver({ children, isOpen, onClose, title, className, ...props }: SlideOverProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          {/* Panel */}
          <motion.div
            {...slideOverPreset}
            className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-background p-6 shadow-2xl border-l border-border flex flex-col h-full ${className || ""}`}
            {...props}
          >
            <div className="flex items-center justify-between mb-6">
              {title && (
                <h2 className="text-xl font-semibold font-display text-foreground">
                  {title}
                </h2>
              )}
              <button
                onClick={onClose}
                className="rounded-full p-2 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close panel"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

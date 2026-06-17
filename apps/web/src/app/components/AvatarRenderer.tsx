"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Heart, Zap } from "lucide-react"
import { AvatarCompositor } from "@fincouple/avatar"
import manifestData from "../../../public/assets/manifest.json"

export type AvatarState =
  | "thriving"
  | "stable"
  | "stressed"
  | "recovering"
  | "celebrating"
  | "waiting"
  | "incomplete"

export interface AvatarRendererProps {
  state: AvatarState
  skinTone: "light" | "medium" | "dark"
  emergencyFundCoverage: number
  isCoPresent: boolean
  partnerName?: string
  userName?: string
}

const FINANCIAL_TIPS = [
  "Pay yourself first! Try to automate at least R$500 into investments this week. 💰",
  "Your savings streak is getting stronger! Keep going! 🔥",
  "Reconciling your fixed expenses today helps prevent financial surprises later! 🤝",
]

const TEST_STATES: { label: string; state: AvatarState }[] = [
  { label: "Happy 😊", state: "stable" },
  { label: "Angry 😠", state: "stressed" },
  { label: "Sleeping 😴", state: "waiting" },
  { label: "Crying 😢", state: "incomplete" },
]

export function AvatarRenderer({
  state,
  skinTone,
  emergencyFundCoverage,
  isCoPresent,
  partnerName = "Pedro",
  userName = "Maria",
}: AvatarRendererProps) {
  const [tip, setTip] = useState<string | null>(null)
  const [tipIndex, setTipIndex] = useState(0)
  const [activeState, setActiveState] = useState<AvatarState>(state)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const compositorRef = useRef<AvatarCompositor | null>(null)

  useEffect(() => {
    setActiveState(state)
  }, [state])

  useEffect(() => {
    if (tip) {
      const timer = setTimeout(() => setTip(null), 6000)
      return () => clearTimeout(timer)
    }
  }, [tip])

  useEffect(() => {
    if (canvasRef.current && !compositorRef.current) {
      // Use absolute path for public folder assets
      compositorRef.current = new AvatarCompositor(canvasRef.current, manifestData as any, "/")
    }

    if (compositorRef.current) {
      // Determine companion tier based on coverage
      let companionState = "seedling"
      if (emergencyFundCoverage >= 0.8) companionState = "blooming"
      else if (emergencyFundCoverage >= 0.6) companionState = "growing"
      else if (emergencyFundCoverage >= 0.4) companionState = "sprout"

      // Determine outfit tier based on state
      let outfitState = "starter"
      if (activeState === "thriving" || activeState === "celebrating") outfitState = "thriving"
      else if (activeState === "stable" || activeState === "recovering") outfitState = "casual"

      // Render the mixed states
      compositorRef.current.renderMixed({
        environment: activeState,
        base: skinTone,
        outfit: outfitState,
        expression: activeState,
        companion: companionState
      })
    }
  }, [activeState, skinTone, emergencyFundCoverage])

  const handleTap = () => {
    const nextIndex = (tipIndex + 1) % FINANCIAL_TIPS.length
    setTipIndex(nextIndex)
    setTip(FINANCIAL_TIPS[tipIndex])
  }

  return (
    <div className="relative flex flex-col items-center select-none w-full max-w-[320px] mx-auto">
      <AnimatePresence>
        {tip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute -top-16 left-0 right-0 z-30 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-sans text-slate-700 dark:text-slate-200 flex gap-2 items-start"
          >
            <MessageCircle className="w-4 h-4 text-[#7C3AED] flex-shrink-0 mt-0.5" />
            <div className="flex-1 text-left">
              <span className="font-semibold text-slate-950 dark:text-white block mb-0.5">Finny says:</span>
              {tip}
            </div>
            <button onClick={() => setTip(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-[10px] font-bold">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div 
        onClick={handleTap}
        className={`relative w-full aspect-square rounded-3xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group`}
      >
        {isCoPresent && (
          <div className="absolute inset-0 border-[3px] border-emerald-400 dark:border-emerald-500 rounded-[22px] animate-pulse pointer-events-none z-20" />
        )}

        {isCoPresent && (
          <div className="absolute top-4 right-4 flex items-center gap-1 bg-emerald-500 text-white font-sans text-[10px] px-2 py-0.5 rounded-full shadow-sm shadow-emerald-500/25 z-20">
            <Zap className="w-2.5 h-2.5 animate-bounce" />
            Co-Active!
          </div>
        )}

        <canvas 
          ref={canvasRef}
          width={512}
          height={512}
          className="w-full h-full object-cover relative z-10"
        />

        <div className="absolute bottom-2 left-0 right-0 text-center opacity-0 group-hover:opacity-75 transition-opacity text-[10px] font-sans text-slate-500 dark:text-slate-400 z-20 bg-white/50 backdrop-blur-sm py-1">
          Tap for financial tips 💡
        </div>
      </div>

      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-2 font-display flex items-center gap-1.5">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        Finny the Guardian
      </span>

      {/* Expression Switcher Control */}
      <div className="mt-4 flex flex-col items-center gap-1.5 w-full">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-sans">
          Test Avatar Expression
        </span>
        <div className="flex bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-1 rounded-xl gap-1 w-full justify-between">
          {TEST_STATES.map((t) => {
            const isActive = activeState === t.state || (t.state === "stable" && (activeState === "thriving" || activeState === "recovering" || activeState === "celebrating"))
            return (
              <button
                key={t.state}
                onClick={() => setActiveState(t.state)}
                className={`flex-1 text-[11px] font-bold font-sans py-1.5 px-2 rounded-lg transition-all ${
                  isActive
                    ? "bg-white dark:bg-slate-800 text-[#7C3AED] dark:text-violet-400 shadow-sm border border-slate-200/40 dark:border-slate-700 font-extrabold"
                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

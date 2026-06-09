"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, MessageCircle, Heart, Zap } from "lucide-react"

// Types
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
  emergencyFundCoverage: number // 0 to 1 ratio
  isCoPresent: boolean
  partnerName?: string
  userName?: string
}

// Financial tips returned when clicking the avatar
const FINANCIAL_TIPS = [
  "Pay yourself first! Try to automate at least R$500 into investments this week. 💰",
  "Maria and Pedro, your savings streak is getting stronger! Keep going! 🔥",
  "Skipping one restaurant meal together can fund your date night movie next week! 🍿",
  "If you find an impulse buy over R$300, drop it in the Impulse Control dashboard and sleep on it! ⏳",
  "Reconciling your fixed expenses today helps prevent financial surprises later! 🤝",
  "Your plant companion thrives when you contribute to the Emergency Fund! 🌿",
  "Pedro is active! Wave hello by entering a new savings contribution! 👋",
  "A home down payment is built brick by brick. You saved R$1,200 more than last month! 🏠",
  "Track your private allowance carefully, but remember to respect each other's 'Each' boundaries! 🔒",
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

  // Clear tip after 5 seconds
  useEffect(() => {
    if (tip) {
      const timer = setTimeout(() => setTip(null), 6000)
      return () => clearTimeout(timer)
    }
  }, [tip])

  const handleTap = () => {
    const nextIndex = (tipIndex + 1) % FINANCIAL_TIPS.length
    setTipIndex(nextIndex)
    setTip(FINANCIAL_TIPS[tipIndex])
  }

  // Get skin tone hex
  const getSkinColor = () => {
    switch (skinTone) {
      case "light":
        return "#FEE2E2" // warm rose-50/100
      case "medium":
        return "#FCD34D" // amber-300
      case "dark":
        return "#B45309" // amber-700
      default:
        return "#FCD34D"
    }
  }

  // Environment styling based on state
  const getEnvironmentStyle = () => {
    switch (state) {
      case "thriving":
        return {
          bg: "from-amber-100 via-emerald-100 to-sky-200 dark:from-slate-900 dark:via-emerald-950/20 dark:to-slate-950",
          border: "border-emerald-200 dark:border-emerald-900/40",
          glow: "shadow-emerald-500/10",
          label: "Thriving Sanctuary 🌿",
          skyElements: "☀️"
        }
      case "celebrating":
        return {
          bg: "from-violet-100 via-pink-100 to-amber-100 dark:from-slate-900 dark:via-violet-950/20 dark:to-slate-950",
          border: "border-violet-200 dark:border-violet-900/40",
          glow: "shadow-violet-500/25",
          label: "Party Suite 🎉",
          skyElements: "✨🎈"
        }
      case "stable":
        return {
          bg: "from-sky-100 via-slate-50 to-indigo-100 dark:from-slate-900 dark:via-indigo-950/10 dark:to-slate-950",
          border: "border-sky-200 dark:border-sky-900/30",
          glow: "shadow-sky-500/5",
          label: "Cozy Study 📚",
          skyElements: "☁️"
        }
      case "recovering":
        return {
          bg: "from-teal-50 via-sky-50 to-orange-50 dark:from-slate-900 dark:via-teal-950/10 dark:to-slate-950",
          border: "border-teal-200 dark:border-teal-900/20",
          glow: "shadow-teal-500/5",
          label: "Healing Garden 🌸",
          skyElements: "⛅"
        }
      case "stressed":
        return {
          bg: "from-orange-100 via-slate-100 to-yellow-100 dark:from-slate-950 dark:via-orange-950/10 dark:to-slate-950",
          border: "border-orange-200 dark:border-orange-900/20",
          glow: "shadow-orange-500/5",
          label: "Cluttered Loft 📦",
          skyElements: "🌩️"
        }
      case "waiting":
        return {
          bg: "from-slate-100 via-indigo-50 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950",
          border: "border-slate-200 dark:border-slate-800",
          glow: "shadow-slate-500/5",
          label: "Waiting Lounge ⏳",
          skyElements: "💤"
        }
      case "incomplete":
      default:
        return {
          bg: "from-blue-100 via-slate-100 to-blue-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950",
          border: "border-blue-200 dark:border-blue-900/30",
          glow: "shadow-blue-500/5",
          label: "Sparse Room 📦",
          skyElements: "🌧️"
        }
    }
  }

  const env = getEnvironmentStyle()

  // Companion plant tier based on Emergency Fund Coverage Ratio
  const renderCompanion = () => {
    let plantHeight = 20
    let leavesColor = "#10B981" // emerald-500
    let potColor = "#D97706" // amber-600
    let plantLabel = "Seedling"

    if (emergencyFundCoverage >= 0.8) {
      plantHeight = 55
      leavesColor = "#059669"
      potColor = "#7C3AED" // blooming tier!
      plantLabel = "Blooming Flower 🌸"
    } else if (emergencyFundCoverage >= 0.6) {
      plantHeight = 42
      leavesColor = "#10B981"
      potColor = "#3B82F6"
      plantLabel = "Healthy Shrub 🌿"
    } else if (emergencyFundCoverage >= 0.4) {
      plantHeight = 30
      leavesColor = "#34D399"
      potColor = "#F59E0B"
      plantLabel = "Growing Sprout 🌱"
    } else if (emergencyFundCoverage >= 0.2) {
      plantHeight = 20
      leavesColor = "#86EFAC"
      potColor = "#EF4444"
      plantLabel = "Tiny Seedling 🌱"
    } else {
      plantHeight = 12
      leavesColor = "#A7F3D0"
      potColor = "#94A3B8"
      plantLabel = "Unsprouted Pot 🫙"
    }

    return (
      <g transform="translate(185, 175)" className="cursor-help group">
        <title>Emergency Fund Companion: {plantLabel} ({Math.round(emergencyFundCoverage * 100)}%)</title>
        {/* Pot */}
        <path d="M 0,0 L 5,-20 L 25,-20 L 30,0 Z" fill={potColor} stroke="#1E293B" strokeWidth="2" />
        <line x1="2" y1="-20" x2="28" y2="-20" stroke="#1E293B" strokeWidth="3" />
        
        {/* Stem / Plant trunk */}
        {plantHeight > 12 && (
          <path 
            d={`M 15,-20 Q ${15 - plantHeight/10},${-20 - plantHeight/2} 15,${-20 - plantHeight}`} 
            stroke="#047857" 
            strokeWidth="3" 
            fill="none" 
          />
        )}

        {/* Leaves */}
        {plantHeight >= 20 && (
          <>
            {/* Left Leaf */}
            <path d={`M 15,${-20 - plantHeight/3} Q 5,${-22 - plantHeight/3} 5,${-28 - plantHeight/3} Q 15,${-25 - plantHeight/3} 15,${-20 - plantHeight/3}`} fill={leavesColor} stroke="#047857" strokeWidth="1" />
            {/* Right Leaf */}
            <path d={`M 15,${-20 - 2*plantHeight/3} Q 25,${-22 - 2*plantHeight/3} 25,${-28 - 2*plantHeight/3} Q 15,${-25 - 2*plantHeight/3} 15,${-20 - 2*plantHeight/3}`} fill={leavesColor} stroke="#047857" strokeWidth="1" />
          </>
        )}

        {/* Blooming Flower Head */}
        {emergencyFundCoverage >= 0.8 && (
          <g transform={`translate(15, ${-20 - plantHeight})`}>
            {/* Petals */}
            <circle cx="0" cy="-6" r="6" fill="#F43F5E" />
            <circle cx="0" cy="6" r="6" fill="#F43F5E" />
            <circle cx="-6" cy="0" r="6" fill="#F43F5E" />
            <circle cx="6" cy="0" r="6" fill="#F43F5E" />
            <circle cx="-4" cy="-4" r="6" fill="#F43F5E" />
            <circle cx="4" cy="-4" r="6" fill="#F43F5E" />
            <circle cx="-4" cy="4" r="6" fill="#F43F5E" />
            <circle cx="4" cy="4" r="6" fill="#F43F5E" />
            {/* Center */}
            <circle cx="0" cy="0" r="4.5" fill="#FCD34D" />
          </g>
        )}
      </g>
    )
  }

  // Render character outfit layer
  const renderOutfit = () => {
    // Determine outfit based on state/financial health
    let outfitColor = "#7C3AED" // brand default violet
    let collarColor = "#6D28D9"
    let details = null

    if (state === "thriving" || state === "celebrating") {
      // Premium tier outfits
      outfitColor = "#F59E0B" // Amber Gold
      collarColor = "#B45309"
      details = (
        <g>
          {/* Gold necklace or royal sash */}
          <path d="M 65,145 Q 80,165 95,145" fill="none" stroke="#D97706" strokeWidth="4" />
          {/* Crown */}
          <path d="M 65,85 L 70,72 L 80,80 L 90,72 L 95,85 Z" fill="#FCD34D" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="80" cy="79" r="2.5" fill="#EF4444" />
        </g>
      )
    } else if (state === "stable" || state === "recovering") {
      // Casual comfortable outfit
      outfitColor = "#3B82F6" // Cool blue sweater
      collarColor = "#2563EB"
      details = (
        <g>
          {/* White stripes on chest */}
          <line x1="65" y1="165" x2="95" y2="165" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="68" y1="175" x2="92" y2="175" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </g>
      )
    } else if (state === "stressed") {
      // Simple starter outfit (basic white/gray tee)
      outfitColor = "#E2E8F0"
      collarColor = "#CBD5E1"
      details = (
        <g>
          {/* Heart indicator to show need of care */}
          <path d="M 80,165 Q 80,160 84,160 Q 88,160 88,164 Q 88,170 80,175 Q 72,170 72,164 Q 72,160 76,160 Q 80,160 80,165 Z" fill="#F43F5E" />
        </g>
      )
    } else {
      // Default starter tier
      outfitColor = "#A7F3D0" // Soft mint tee
      collarColor = "#34D399"
    }

    return (
      <g>
        {/* Sweater/T-shirt shape body overlay */}
        <path
          d="M 45,150 Q 80,140 115,150 L 120,200 L 40,200 Z"
          fill={outfitColor}
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Collar line */}
        <path d="M 65,147 Q 80,160 95,147" fill="none" stroke={collarColor} strokeWidth="3.5" />
        {details}
      </g>
    )
  }

  // Render character face expression based on state
  const renderExpression = () => {
    switch (state) {
      case "thriving":
      case "celebrating":
        return (
          <g>
            {/* Sparkle happy eyes */}
            <path d="M 60,115 Q 67,108 70,115" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 90,115 Q 93,108 100,115" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            
            {/* Blushing cheeks */}
            <circle cx="56" cy="122" r="6" fill="#F87171" opacity="0.6" />
            <circle cx="104" cy="122" r="6" fill="#F87171" opacity="0.6" />
            
            {/* Celebrating wide open mouth */}
            <path d="M 72,125 Q 80,145 88,125 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
            {/* Tongue */}
            <path d="M 76,133 Q 80,140 84,133" fill="#F472B6" />
          </g>
        )

      case "stressed":
        return (
          <g>
            {/* Worried tilted eyebrows */}
            <line x1="58" y1="106" x2="68" y2="110" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <line x1="102" y1="110" x2="92" y2="106" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            
            {/* Sad/nervous eyes */}
            <ellipse cx="63" cy="115" rx="3.5" ry="4.5" fill="#1E293B" />
            <ellipse cx="97" cy="115" rx="3.5" ry="4.5" fill="#1E293B" />
            
            {/* Frown mouth */}
            <path d="M 72,132 Q 80,124 88,132" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            
            {/* Sweat drop */}
            <path d="M 108,105 Q 112,112 110,115 Q 106,118 106,113 Z" fill="#38BDF8" opacity="0.9" />
          </g>
        )

      case "recovering":
        return (
          <g>
            {/* Hopeful looking eyes */}
            <path d="M 58,118 Q 63,111 68,118" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <path d="M 92,118 Q 97,111 102,118" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            
            {/* Small bandage on forehead */}
            <rect x="70" y="94" width="22" height="7" rx="2" fill="#FCD34D" stroke="#D97706" strokeWidth="1" transform="rotate(-10 80 97)" />
            <circle cx="81" cy="96" r="1" fill="#EF4444" />
            
            {/* Relieved gentle smile */}
            <path d="M 73,126 Q 80,133 87,126" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </g>
        )

      case "waiting":
        return (
          <g>
            {/* Neutral straight eyes */}
            <line x1="58" y1="115" x2="68" y2="115" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <line x1="92" y1="115" x2="102" y2="115" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            
            {/* Flat neutral mouth */}
            <line x1="74" y1="128" x2="86" y2="128" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </g>
        )

      case "incomplete":
        return (
          <g>
            {/* Sad downturned eyebrows */}
            <line x1="56" y1="108" x2="68" y2="112" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="104" y1="108" x2="92" y2="112" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Tears in eyes */}
            <ellipse cx="63" cy="118" rx="3" ry="4" fill="#1E293B" />
            <ellipse cx="97" cy="118" rx="3" ry="4" fill="#1E293B" />
            
            {/* Sad mouth */}
            <path d="M 72,133 Q 80,123 88,133" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            
            {/* Tear drop falling */}
            <circle cx="63" cy="128" r="2.5" fill="#60A5FA" />
          </g>
        )

      case "stable":
      default:
        return (
          <g>
            {/* Normal content eyes */}
            <circle cx="63" cy="115" r="4.5" fill="#1E293B" />
            <circle cx="97" cy="115" r="4.5" fill="#1E293B" />
            
            {/* Content smile */}
            <path d="M 72,126 Q 80,136 88,126" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )
    }
  }

  return (
    <div className="relative flex flex-col items-center select-none w-full max-w-[320px] mx-auto">
      {/* Speech bubble */}
      <AnimatePresence>
        {tip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute -top-16 left-0 right-0 z-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-sans text-slate-700 dark:text-slate-200 flex gap-2 items-start"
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

      {/* Avatar Container with SVG */}
      <div 
        onClick={handleTap}
        className={`relative w-full aspect-square rounded-3xl border-2 bg-gradient-to-br ${env.bg} ${env.border} shadow-lg ${env.glow} overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group`}
      >
        {/* Presence Indicator triggers glow on container wrapper */}
        {isCoPresent && (
          <div className="absolute inset-0 border-[3px] border-emerald-400 dark:border-emerald-500 rounded-[22px] animate-pulse pointer-events-none" />
        )}

        {/* Sky Elements / Weather */}
        <div className="absolute top-4 left-4 text-xl select-none opacity-80 group-hover:scale-110 transition-transform">
          {env.skyElements}
        </div>
        <div className="absolute top-4 right-4 text-xs font-display font-bold px-2 py-0.5 rounded-full bg-slate-900/10 dark:bg-white/10 text-slate-700 dark:text-slate-300">
          {env.label}
        </div>

        {/* Co-Presence visual notification */}
        {isCoPresent && (
          <div className="absolute top-12 right-4 flex items-center gap-1 bg-emerald-500 text-white font-sans text-[10px] px-2 py-0.5 rounded-full shadow-sm shadow-emerald-500/25">
            <Zap className="w-2.5 h-2.5 animate-bounce" />
            Co-Active!
          </div>
        )}

        <svg 
          viewBox="0 0 240 240" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Background environment items depending on state */}
          {state === "thriving" && (
            <g opacity="0.6">
              {/* Sunrays / sparkle details */}
              <circle cx="40" cy="40" r="15" fill="#FEF3C7" />
              <path d="M 20,40 H 10 M 70,40 H 60 M 40,20 V 10 M 40,70 V 60" stroke="#F59E0B" strokeWidth="2" />
            </g>
          )}

          {state === "stressed" && (
            <g opacity="0.4" stroke="#D97706" strokeWidth="1.5" fill="none">
              {/* Chaos/scribble in background */}
              <path d="M 20,60 Q 25,50 30,60 T 40,60 T 50,55" />
              <path d="M 210,50 Q 215,40 220,50 T 230,50 T 240,45" />
            </g>
          )}

          {/* Living Avatar Character Group */}
          <g transform="translate(40, 20)">
            {/* Shadow beneath character */}
            <ellipse cx="80" cy="188" rx="42" ry="7" fill="#1E293B" opacity="0.1" />

            {/* Base Body Shape (Cute Blob) */}
            <path
              d="M 40,150 C 30,110 35,70 80,70 C 125,70 130,110 120,150 C 115,175 105,185 80,185 C 55,185 45,175 40,150 Z"
              fill={getSkinColor()}
              stroke="#1E293B"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />

            {/* Ears (Cute side blobs) */}
            <path d="M 38,105 Q 26,105 32,118 Q 38,122 38,112" fill={getSkinColor()} stroke="#1E293B" strokeWidth="3" />
            <path d="M 122,105 Q 134,105 128,118 Q 122,122 122,112" fill={getSkinColor()} stroke="#1E293B" strokeWidth="3" />

            {/* Outfit layer */}
            {renderOutfit()}

            {/* Expression face layer */}
            {renderExpression()}

            {/* Blush details when celebrating */}
            {state === "celebrating" && (
              <g>
                <path d="M 20,90 Q 30,80 40,90" fill="none" stroke="#D97706" strokeWidth="2.5" />
                <path d="M 120,90 Q 130,80 140,90" fill="none" stroke="#D97706" strokeWidth="2.5" />
              </g>
            )}
          </g>

          {/* Companion plant */}
          {renderCompanion()}
        </svg>

        {/* Small interaction reminder overlay */}
        <div className="absolute bottom-2 left-0 right-0 text-center opacity-0 group-hover:opacity-75 transition-opacity text-[10px] font-sans text-slate-500 dark:text-slate-400">
          Tap for financial tips 💡
        </div>
      </div>

      {/* Avatar details subtitle */}
      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-2 font-display flex items-center gap-1.5">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        Finny the Guardian
      </span>
    </div>
  )
}

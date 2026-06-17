"use client"

import React from "react"
import Link from "next/link"
import { useAppStore } from "./store"
import { motion } from "framer-motion"
import { AvatarRenderer } from "./components/AvatarRenderer"
import { 
  Sparkles, 
  ArrowRight,
  LayoutDashboard, 
  PiggyBank, 
  Goal, 
  CalendarCheck, 
  Clock 
} from "lucide-react"

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "budget", label: "Budget Tracker", icon: PiggyBank },
  { id: "goals", label: "Goal Tracker", icon: Goal },
  { id: "review", label: "Monthly Review", icon: CalendarCheck },
  { id: "impulse", label: "Impulse Control", icon: Clock },
]

export default function Home() {
  const {
    state,
    hydrated,
    setCurrentUser,
    avatarState,
  } = useAppStore()

  if (!hydrated) {
    return (
      <div className="flex-1 min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
        <div className="w-12 h-12 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-display font-bold text-lg animate-pulse">Initializing FinCouple Monorepo...</p>
      </div>
    )
  }

  const { currentUser, isPartnerOnline } = state

  // Calculate Emergency Fund %
  const efGoal = state.goals.find((g) => g.type === "EMERGENCY_FUND")
  const efTarget = efGoal ? efGoal.targetAmount : 108000
  const efSaved = efGoal ? efGoal.currentAmount : 17000
  const efPercent = Math.min(Math.round((efSaved / efTarget) * 100), 100)

  // Calculate Budget Adherence %
  const budgets = {
    Fixed: 9000,
    Food: 2500,
    Lifestyle: 2000,
    Each: 2000,
    Investment: 2500,
  }
  const spent = {
    Fixed: 0,
    Food: 0,
    Lifestyle: 0,
    Each: 0,
    Investment: 0,
  }
  state.transactions.forEach((t) => {
    spent[t.category as keyof typeof budgets] += t.amount
  })

  let adherentCount = 0
  const categories: Array<keyof typeof budgets> = ["Fixed", "Food", "Lifestyle", "Each", "Investment"]
  categories.forEach((cat) => {
    if (spent[cat] <= budgets[cat]) adherentCount++
  })
  const adherencePercent = Math.round((adherentCount / categories.length) * 100)

  const hdGoal = state.goals.find((g) => g.type === "HOME_DOWN_PAYMENT")

  return (
    <div className="flex-1 min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 md:p-12 pb-24 md:pb-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-400/10 dark:bg-violet-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-400/10 dark:bg-amber-600/5 rounded-full blur-3xl" />

      {/* Main Container */}
      <div className="w-full max-w-md flex flex-col items-center space-y-4 z-10">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center space-y-2 text-center">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-[#7C3AED] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-violet-600/20">
              FC
            </div>
            <h1 className="text-3xl font-black font-display tracking-tight text-slate-900 dark:text-slate-50">
              FinCouple
            </h1>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-sans max-w-xs">
            Shared, gamified financial nurturing with your partner.
          </p>
        </div>

        {/* User Switcher Card */}

        {/* The Living Avatar Center Stage Card */}
        <div className="w-full flex flex-col items-center justify-center rounded-3xl p-4 shadow-md relative">
          
          <div className="scale-105 duration-300 transition-transform">
            <AvatarRenderer
              state={avatarState}
              skinTone="medium"
              emergencyFundCoverage={efSaved / efTarget}
              isCoPresent={isPartnerOnline}
              userName={currentUser}
              partnerName={currentUser === "Maria" ? "Pedro" : "Maria"}
            />
          </div>
          
          <div className="mt-6 text-center w-full">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-sans">
              Finny reflects your joint financial score:
            </p>
            <div className="mt-3 flex justify-center gap-2 flex-wrap">
              <span className="text-[11px] px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold font-display border border-indigo-100/30">
                EF: {efPercent}%
              </span>
              <span className="text-[11px] px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold font-display border border-emerald-100/30">
                Adherence: {adherencePercent}%
              </span>
              <span className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-bold font-display border border-amber-100/30">
                Velocity: {hdGoal ? Math.round(((hdGoal.monthlyContribution + hdGoal.extraContribution)/3000)*100) : 80}%
              </span>
            </div>
          </div>
        </div>

        {/* Enter Dashboard CTA Button */}
        <div className="w-full flex flex-col gap-2.5">
          <Link href="/dashboard" className="w-full" passHref legacyBehavior>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#7C3AED] text-white text-sm font-black font-display shadow-lg shadow-violet-600/30 hover:bg-[#6D28D9] transition-all cursor-pointer text-center"
            >
              Enter Shared Portal
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </Link>
        </div>

      </div>

      {/* Mobile Bottom Bar navigation (visible only on mobile screen widths) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex justify-around items-center z-40">
        {navItems.map((item) => {
          const IconComponent = item.icon
          const isActive = item.id === "dashboard" // On home page, the active tab is Home

          return (
            <Link 
              key={item.id} 
              href={item.id === "dashboard" ? "/" : `/dashboard?tab=${item.id}`}
              passHref 
            >
              <motion.a
                whileTap={{ scale: 0.9 }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all ${
                  isActive 
                    ? "text-[#7C3AED] font-bold" 
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <div className="relative">
                  <IconComponent className="w-5 h-5" />
                  {item.id === "review" && state.monthlyReview.step === 3 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  )}
                  {item.id === "impulse" && state.impulsePurchases.filter(i => i.status === "PENDING").length > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[8px] font-bold px-1 rounded-full">
                      {state.impulsePurchases.filter(i => i.status === "PENDING").length}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-display font-medium tracking-tight">
                  {item.id === "dashboard" ? "Home" : item.label.split(" ")[0]}
                </span>
              </motion.a>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

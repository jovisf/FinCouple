"use client"

import React from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@fincouple/ui"
import { AvatarRenderer, AvatarState } from "./AvatarRenderer"
import { AppState, Transaction } from "../store"
import { 
  Flame, 
  TrendingUp, 
  PiggyBank, 
  Calendar, 
  AlertCircle, 
  Sparkles, 
  User, 
  Zap,
  CheckCircle2
} from "lucide-react"

interface DashboardViewProps {
  state: AppState
  avatarState: AvatarState
  setPartnerOnline: (online: boolean) => void
  setCurrentUser: (user: "Maria" | "Pedro") => void
  onNavigate: (tab: string) => void
}

export function DashboardView({
  state,
  avatarState,
  setPartnerOnline,
  setCurrentUser,
  onNavigate,
}: DashboardViewProps) {
  const { currentUser, isPartnerOnline, transactions, goals, impulseSavingsAccrued } = state

  // 1. Calculate Emergency Fund %
  const efGoal = goals.find((g) => g.type === "EMERGENCY_FUND")
  const efTarget = efGoal ? efGoal.targetAmount : 108000
  const efSaved = efGoal ? efGoal.currentAmount : 17000
  const efPercent = Math.min(Math.round((efSaved / efTarget) * 100), 100)

  // 2. Calculate Budget Adherence %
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
  transactions.forEach((t) => {
    spent[t.category] += t.amount
  })

  let adherentCount = 0
  const categories: Array<keyof typeof budgets> = ["Fixed", "Food", "Lifestyle", "Each", "Investment"]
  categories.forEach((cat) => {
    if (spent[cat] <= budgets[cat]) adherentCount++
  })
  const adherencePercent = Math.round((adherentCount / categories.length) * 100)

  // 3. Calculate Goal Countdown (months to reach Home Down Payment R$100k)
  const hdGoal = goals.find((g) => g.type === "HOME_DOWN_PAYMENT")
  const hdTarget = hdGoal ? hdGoal.targetAmount : 100000
  const hdSaved = hdGoal ? hdGoal.currentAmount : 17000
  const baseSavedPerMonth = hdGoal ? hdGoal.monthlyContribution : 2000
  const extraSavedPerMonth = hdGoal ? hdGoal.extraContribution : 500
  const totalMonthlySavings = baseSavedPerMonth + extraSavedPerMonth

  const remainingToGoal = hdTarget - hdSaved
  const monthsRemaining = totalMonthlySavings > 0 
    ? Math.ceil(remainingToGoal / totalMonthlySavings) 
    : 99

  // Get dynamic Context-Specific next action banner recommendation
  const getNextActionBanner = () => {
    if (avatarState === "stressed") {
      return {
        text: "Finny is stressed! Your budget adherence is slipping. Tap below to trim your Food/Lifestyle spending for the rest of the week.",
        type: "warning",
        actionText: "Review Expenses",
        targetTab: "budget"
      }
    }
    
    // Check if there are pending impulse buys
    const pendingImpulses = state.impulsePurchases.filter(i => i.status === "PENDING")
    if (pendingImpulses.length > 0) {
      return {
        text: `You have ${pendingImpulses.length} pending impulse items waiting to clear! Let them expire to save R$${pendingImpulses.reduce((s, i) => s + i.amount, 0)} immediately.`,
        type: "info",
        actionText: "Check Impulse Clocks",
        targetTab: "impulse"
      }
    }

    if (efPercent < 30) {
      return {
        text: "Your Emergency Fund is below 30% coverage. Consider moving some unspent personal allowance to savings this month.",
        type: "advice",
        actionText: "Simulate Goals",
        targetTab: "goals"
      }
    }

    return {
      text: "You're both in the zone! All budgets are healthy. Want to hit your down payment milestone faster? Try adding R$200 more in the simulator.",
      type: "success",
      actionText: "Simulator",
      targetTab: "goals"
    }
  }

  const recommendation = getNextActionBanner()

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        {/* User Switcher */}
        {/* <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-sans">Active User:</span>
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setCurrentUser("Maria")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold font-display transition-all ${
                currentUser === "Maria"
                  ? "bg-white dark:bg-slate-950 text-[#7C3AED] shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              Maria (Admin)
            </button>
            <button
              onClick={() => setCurrentUser("Pedro")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold font-display transition-all ${
                currentUser === "Pedro"
                  ? "bg-white dark:bg-slate-950 text-[#7C3AED] shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              Pedro (Partner)
            </button>
          </div>
        </div> */}

        {/* Realtime Presence Toggler (Supabase Realtime Demonstration) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${isPartnerOnline ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`} />
            <span className="text-xs text-slate-500 font-medium">
              {isPartnerOnline ? "Partner Pedro is online" : "Partner Pedro offline"}
            </span>
          </div>
          <button
            onClick={() => setPartnerOnline(!isPartnerOnline)}
            className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-[#7C3AED]/10 text-[#7C3AED] hover:bg-[#7C3AED]/20 font-bold font-sans transition-colors border border-[#7C3AED]/20"
          >
            Trigger Realtime Join/Leave
          </button>
        </div>
      </div>

      {/* Main Grid: Avatar Center Stage & Streak Counter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Streak & Impulse savings */}
        <div className="flex flex-col gap-6 md:order-1">
          <Card className="bg-gradient-to-br from-amber-50 to-orange-100/50 dark:from-slate-900 dark:to-amber-950/20 border-amber-200/60 dark:border-amber-900/30 flex-1 flex flex-col justify-between p-2">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-2">
                <Flame className="w-5 h-5 fill-amber-500" />
              </div>
              <CardTitle className="text-amber-800 dark:text-amber-400 text-lg">Review Streak</CardTitle>
              <CardDescription className="dark:text-slate-400">
                Consecutive months Maria & Pedro completed the Monthly Review.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 pb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-extrabold font-display text-amber-700 dark:text-amber-500 tracking-tight">
                  {state.monthlyReview.streak}
                </span>
                <span className="text-sm font-semibold text-amber-600 dark:text-amber-500">months 🔥</span>
              </div>
              <p className="text-xs text-amber-700/80 dark:text-amber-500/80 mt-4 leading-relaxed font-sans">
                Pedro must confirm your latest review within 24 hours of submission to keep this streak alive!
              </p>
            </CardContent>
          </Card>

          <Card className="border-violet-100 dark:border-violet-950 bg-gradient-to-br from-violet-50/50 to-indigo-50/50 dark:from-slate-900 dark:to-indigo-950/10 flex-1 flex flex-col justify-between p-2">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED] mb-2">
                <TrendingUp className="w-5 h-5" />
              </div>
              <CardTitle className="text-violet-800 dark:text-violet-400 text-lg">Impulse Savings</CardTitle>
              <CardDescription className="dark:text-slate-400">
                Accrued cash saved by canceling impulse purchases.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 pb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-bold text-[#7C3AED] font-sans">R$</span>
                <span className="text-4xl font-extrabold font-display text-[#7C3AED] tracking-tight">
                  {impulseSavingsAccrued.toLocaleString("pt-BR")}
                </span>
              </div>
              <p className="text-xs text-[#7C3AED]/80 dark:text-violet-400/80 mt-3 leading-relaxed font-sans">
                Great job! You avoided throwing this into impulse items and saved it instead.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Center: The Living Avatar */}
        <div className="flex flex-col items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm md:order-2">
          <h2 className="text-lg font-bold font-display text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            Couple Financial Avatar
          </h2>
          
          <AvatarRenderer
            state={avatarState}
            skinTone="medium"
            emergencyFundCoverage={efSaved / efTarget}
            isCoPresent={isPartnerOnline}
            userName={currentUser}
            partnerName={currentUser === "Maria" ? "Pedro" : "Maria"}
          />
          
          <div className="mt-4 text-center">
            <p className="text-xs text-slate-400 font-sans">
              Avatar appearance, outfit, and companion reflect your overall score:
            </p>
            <div className="mt-2 flex justify-center gap-1">
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">EF: {efPercent}%</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">Adherence: {adherencePercent}%</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">Velocity: {hdGoal ? Math.round(((hdGoal.monthlyContribution + hdGoal.extraContribution)/3000)*100) : 80}%</span>
            </div>
          </div>
        </div>

        {/* Right Side: KPIs Column */}
        <div className="space-y-4 md:order-3">
          {/* KPI 1: Emergency Fund */}
          <div 
            onClick={() => onNavigate("goals")}
            className="group cursor-pointer p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:border-[#7C3AED]/30 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                  <PiggyBank className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold font-display text-slate-700 dark:text-slate-300">Emergency Fund</span>
              </div>
              <span className="text-lg font-bold font-display text-indigo-600 dark:text-indigo-400">{efPercent}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-indigo-500 h-full transition-all duration-500"
                style={{ width: `${efPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-sans">
              <span>R${efSaved.toLocaleString("pt-BR")} saved</span>
              <span>Target R${efTarget.toLocaleString("pt-BR")}</span>
            </div>
          </div>

          {/* KPI 2: Budget Adherence */}
          <div 
            onClick={() => onNavigate("budget")}
            className="group cursor-pointer p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:border-[#7C3AED]/30 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold font-display text-slate-700 dark:text-slate-300">Budget Adherence</span>
              </div>
              <span className="text-lg font-bold font-display text-emerald-600 dark:text-emerald-400">{adherencePercent}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${adherencePercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-sans">
              <span>{adherentCount} / 5 categories on target</span>
              <span>Reset in 21 days</span>
            </div>
          </div>

          {/* KPI 3: Goal Countdown */}
          <div 
            onClick={() => onNavigate("goals")}
            className="group cursor-pointer p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:border-[#7C3AED]/30 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                  <Calendar className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold font-display text-slate-700 dark:text-slate-300">Goal Countdown</span>
              </div>
              <span className="text-lg font-bold font-display text-amber-600 dark:text-amber-400">{monthsRemaining} mo</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
              Based on your contribution speed of <strong className="text-slate-700 dark:text-slate-200">R${totalMonthlySavings}/mo</strong> to reach your home down payment.
            </p>
            <div className="mt-2 text-[10px] text-slate-400 flex items-center gap-1 font-sans">
              <Zap className="w-3 h-3 text-[#D97706] fill-amber-400" />
              Slider adds +R${extraSavedPerMonth}/mo
            </div>
          </div>
        </div>

      </div>

      {/* Next Action Banner */}
      <div 
        onClick={() => onNavigate(recommendation.targetTab)}
        className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer hover:scale-[1.01] transition-transform duration-200 shadow-sm ${
          recommendation.type === "warning"
            ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400"
            : recommendation.type === "success"
            ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400"
            : recommendation.type === "info"
            ? "bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/30 text-indigo-700 dark:text-indigo-400"
            : "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/30 text-amber-700 dark:text-amber-400"
        }`}
      >
        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div className="flex-1 space-y-1">
          <p className="text-sm font-semibold font-display uppercase tracking-wider">Recommended Action</p>
          <p className="text-xs font-sans leading-relaxed opacity-90">{recommendation.text}</p>
        </div>
        <button className="px-3 py-1.5 rounded-lg text-xs font-bold font-display bg-white dark:bg-slate-900 border shadow-sm flex-shrink-0">
          {recommendation.actionText}
        </button>
      </div>
    </div>
  )
}

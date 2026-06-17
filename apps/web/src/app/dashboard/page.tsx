"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAppStore } from "../store"
import { motion } from "framer-motion"
import { DashboardView } from "../components/DashboardView"
import { BudgetView } from "../components/BudgetView"
import { GoalView } from "../components/GoalView"
import { ReviewWizard } from "../components/ReviewWizard"
import { ImpulseControlView } from "../components/ImpulseControlView"
import { 
  Button, 
  ConfettiPop, 
  SlideOver, 
  Modal 
} from "@fincouple/ui"
import { 
  LayoutDashboard, 
  PiggyBank, 
  Goal, 
  CalendarCheck, 
  Sparkles, 
  User, 
  Zap, 
  Menu,
  ChevronRight,
  BookOpen,
  Info,
  Clock,
  Heart
} from "lucide-react"

export default function Dashboard() {
  const router = useRouter()

  // Mount the application store
  const {
    state,
    hydrated,
    setCurrentUser,
    setPartnerOnline,
    addTransaction,
    deleteTransaction,
    updateGoalExtra,
    updateGoalCurrent,
    addGoal,
    setThreshold,
    addImpulsePurchase,
    resolveImpulsePurchase,
    updateReviewReflections,
    setReviewStep,
    confirmReview,
    resetReview,
    avatarState,
  } = useAppStore()

  // Navigation tab state
  const [activeTab, setActiveTab] = useState<string>("dashboard")

  // Read URL query param to activate tab
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const tab = params.get("tab")
      if (tab) {
        setActiveTab(tab)
      }
    }
  }, [])
  
  // Side preset drawer & Help dialog states
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false)
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  if (!hydrated) {
    return (
      <div className="flex-1 min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
        <div className="w-12 h-12 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-display font-bold text-lg animate-pulse">Initializing FinCouple Monorepo...</p>
      </div>
    )
  }

  // Render correct page view
  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardView
            state={state}
            avatarState={avatarState}
            setPartnerOnline={setPartnerOnline}
            setCurrentUser={setCurrentUser}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )
      case "budget":
        return (
          <BudgetView
            state={state}
            addTransaction={addTransaction}
            deleteTransaction={deleteTransaction}
          />
        )
      case "goals":
        return (
          <GoalView
            state={state}
            updateGoalExtra={updateGoalExtra}
            updateGoalCurrent={updateGoalCurrent}
            addGoal={addGoal}
          />
        )
      case "review":
        return (
          <ReviewWizard
            state={state}
            updateReviewReflections={updateReviewReflections}
            setReviewStep={setReviewStep}
            confirmReview={confirmReview}
            resetReview={resetReview}
          />
        )
      case "impulse":
        return (
          <ImpulseControlView
            state={state}
            setThreshold={setThreshold}
            addImpulsePurchase={addImpulsePurchase}
            resolveImpulsePurchase={resolveImpulsePurchase}
          />
        )
      default:
        return <p className="text-center font-sans">View not found</p>
    }
  }

  // Sidebar / Navigation Items
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "budget", label: "Budget Tracker", icon: PiggyBank },
    { id: "goals", label: "Goal Tracker", icon: Goal },
    { id: "review", label: "Monthly Review", icon: CalendarCheck },
    { id: "impulse", label: "Impulse Control", icon: Clock },
  ]

  // Quick action headers
  const getTabTitle = () => {
    switch (activeTab) {
      case "dashboard": return "Shared Portal"
      case "budget": return "Budget Ledger"
      case "goals": return "Savings Simulator"
      case "review": return "Monthly Reflection"
      case "impulse": return "Cooler Pending Clocks"
      default: return "Portal"
    }
  }

  return (
    <div className="flex-1 min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row">
      
      {/* 1. Desktop Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 space-y-6 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800 hover:opacity-85 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-[#7C3AED] flex items-center justify-center text-white font-black text-sm shadow-md shadow-violet-600/20">
            FC
          </div>
          <h1 className="text-base font-black font-display tracking-tight text-slate-900 dark:text-slate-50">
            FinCouple
          </h1>
        </Link>

        {/* User Card */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800">
          <div className="w-8 h-8 rounded-full bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED]">
            <User className="w-4 h-4" />
          </div>
          <div className="flex-1 overflow-hidden">
            <span className="text-[10px] text-slate-400 font-sans uppercase block font-bold leading-tight">Viewing As</span>
            <span className="font-bold text-xs text-slate-700 dark:text-slate-300 block truncate">{state.currentUser} Fernandes</span>
          </div>
        </div>

        {/* Links */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const IconComponent = item.icon
            const isActive = activeTab === item.id

            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold font-display transition-all ${
                  isActive
                    ? "bg-[#7C3AED] text-white shadow-md shadow-violet-600/20 translate-x-1"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                <IconComponent className="w-4 h-4 flex-shrink-0" />
                {item.label}
                {item.id === "review" && state.monthlyReview.step === 3 && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                )}
                {item.id === "impulse" && state.impulsePurchases.filter(i => i.status === "PENDING").length > 0 && (
                  <span className="ml-auto bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {state.impulsePurchases.filter(i => i.status === "PENDING").length}
                  </span>
                )}
              </motion.button>
            )
          })}
        </nav>

        {/* Footer actions */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <Link href="/presentation" className="w-full block">
            <Button variant="outline" size="sm" className="w-full justify-start text-xs border-[#7C3AED]/30 hover:bg-[#7C3AED]/5 text-[#7C3AED] dark:text-violet-400">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              Apresentação do App (Mobile)
            </Button>
          </Link>
          <Button variant="outline" size="sm" className="w-full justify-start text-xs" onClick={() => setIsHelpOpen(true)}>
            <Info className="w-3.5 h-3.5 mr-2" />
            Casal Fernandes Info
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start text-xs text-slate-400 hover:text-slate-600" onClick={() => setIsSlideOverOpen(true)}>
            <Menu className="w-3.5 h-3.5 mr-2" />
            Monorepo Presets
          </Button>
        </div>
      </aside>

      {/* 2. Mobile Bottom Tab Navigation & Header */}
      <div className="flex-1 flex flex-col md:pl-0">
        {/* Mobile Header */}
        <header className="md:hidden w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#7C3AED] flex items-center justify-center text-white font-black text-base">
              FC
            </div>
            <div>
              <h2 className="text-sm font-black font-display text-slate-900 dark:text-slate-50 leading-tight">FinCouple</h2>
              <span className="text-[9px] text-slate-400 uppercase tracking-wide font-sans">{getTabTitle()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" className="h-8 text-xs text-white" onClick={() => setIsSlideOverOpen(true)}>
              Presets
            </Button>
          </div>
        </header>

        {/* Main Workspace Frame */}
        <main className="flex-1 p-4 md:p-8 max-w-5xl w-full mx-auto pb-24 md:pb-8 overflow-y-auto">
          {renderTabContent()}
        </main>
      </div>

      {/* Mobile Bottom Bar navigation (visible only on mobile screen widths) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex justify-around items-center z-40">
        {navItems.map((item) => {
          const IconComponent = item.icon
          const isActive = activeTab === item.id

          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (item.id === "dashboard") {
                  router.push("/")
                } else {
                  setActiveTab(item.id)
                }
              }}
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
            </motion.button>
          )
        })}
      </div>

      {/* Confetti celebrate triggers */}
      <ConfettiPop active={avatarState === "celebrating"} />

      {/* Slide-over panel (Monorepo Presets) */}
      <SlideOver
        isOpen={isSlideOverOpen}
        onClose={() => setIsSlideOverOpen(false)}
        title="FinCouple UI Presets & Assets"
        className="dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800"
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-display">
              Primary Theme Colors
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#7C3AED] text-white text-xs font-bold shadow-md">
                Deep Violet (#7C3AED)
                <span className="block font-normal opacity-80 mt-1 font-sans">Primary Brand Color</span>
              </div>
              <div className="p-3 rounded-xl bg-[#D97706] text-white text-xs font-bold shadow-md">
                Warm Amber (#D97706)
                <span className="block font-normal opacity-80 mt-1 font-sans">Accent & Simulator Color</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-display">
              Monorepo Packages Configuration
            </h3>
            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2.5 font-mono">
              <div>
                <span className="text-slate-400">apps/web</span>
                <p className="text-slate-800 dark:text-slate-200 font-semibold">Next.js 16 App Router PWA</p>
              </div>
              <div>
                <span className="text-slate-400">apps/api</span>
                <p className="text-slate-800 dark:text-slate-200 font-semibold">NextJS + Prisma + PostgreSQL</p>
              </div>
              <div>
                <span className="text-slate-400">packages/ui</span>
                <p className="text-slate-800 dark:text-slate-200 font-semibold">Tailwind CSS + framer-motion</p>
              </div>
              <div>
                <span className="text-slate-400">packages/avatar</span>
                <p className="text-slate-800 dark:text-slate-200 font-semibold">State Machine + Compositor</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-display">
              PWA Support Specs
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 font-sans">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                Web App Manifest (standalone, theme_color #7C3AED)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                Service worker offline cache registration ready
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Sync queue for offline database logs reconciliations
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button className="w-full font-display text-white" variant="secondary" onClick={() => setIsSlideOverOpen(false)}>
              Close Preset Panel
            </Button>
          </div>
        </div>
      </SlideOver>

      {/* Help Modal - User Profile & Case Study Info */}
      <Modal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        title="Casal Fernandes • App Onboarding Context"
        description="Origin details from Plano de Inteligência Financeira (UFPE/CIn)."
      >
        <div className="space-y-4 font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-3 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-xl space-y-1">
            <h4 className="font-bold font-display text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider">Fernandes Archetype Profile</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><span className="text-slate-400">Joint Income:</span> R$18.000/mo</div>
              <div><span className="text-slate-400">Current Savings:</span> R$17.000</div>
              <div><span className="text-slate-400">Primary Goal:</span> Home Down Payment</div>
              <div><span className="text-slate-400">Target Value:</span> R$100.000</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs font-display flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              Shared Nurturing Loop
            </h4>
            <p className="text-xs">
              Pedro earns well but is passive about spreadsheet budgeting. 
              FinCouple changes this by gamifying their financial discipline. 
              The shared living avatar, <strong>Finny</strong>, acts as their digital child. 
              Finny thrives when their budget is adhered to and goals are reached, but gets stressed if they overspend or ignore their routines.
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <Button size="sm" onClick={() => setIsHelpOpen(false)} className="font-display">
              Close Context Details
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  )
}

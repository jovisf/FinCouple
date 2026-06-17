"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Input } from "@fincouple/ui"
import { AppState, MonthlyReviewState } from "../store"
import { 
  CheckCircle, 
  MessageSquare, 
  Settings, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  RefreshCw, 
  Flame,
  Award,
  Zap,
  Lock,
  UserCheck
} from "lucide-react"

interface ReviewWizardProps {
  state: AppState
  updateReviewReflections: (key: keyof MonthlyReviewState["reflections"], value: string) => void
  setReviewStep: (step: number) => void
  confirmReview: (partner: "Maria" | "Pedro") => void
  resetReview: () => void
}

const REVIEW_QUESTIONS = [
  "What was our best shared savings decision this month?",
  "Which category did we struggle with, and how can we support each other next month?",
  "What milestone or dream are we most excited to achieve together next?",
]

export function ReviewWizard({
  state,
  updateReviewReflections,
  setReviewStep,
  confirmReview,
  resetReview,
}: ReviewWizardProps) {
  const { currentUser, monthlyReview, transactions } = state
  const { step, partnerAConfirmed, partnerBConfirmed, reflections, streak } = monthlyReview

  // Local state for budget adjustments (visual mock)
  const [budgets, setBudgets] = useState({
    Fixed: 9000,
    Food: 2500,
    Lifestyle: 2000,
    Each: 2000,
    Investment: 2500,
  })

  const handleBudgetChange = (cat: keyof typeof budgets, value: number) => {
    setBudgets((prev) => ({ ...prev, [cat]: value }))
  }

  // Summary computations
  const totalIncome = 18000
  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0)
  const savingsDelta = totalIncome - totalSpent

  // Calculate actual spending per category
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

  const nextStep = () => {
    setReviewStep(step + 1)
  }

  const prevStep = () => {
    setReviewStep(step - 1)
  }

  const handleConfirm = () => {
    confirmReview(currentUser)
  }

  const handlePartnerConfirmMock = () => {
    const otherPartner = currentUser === "Maria" ? "Pedro" : "Maria"
    confirmReview(otherPartner)
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
      
      {/* Wizard Step Progress Tracker */}
      <div className="flex justify-between items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5">
          <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
          <span className="text-sm font-bold font-display text-slate-800 dark:text-slate-200">
            Monthly Review Ritual • Streak: {streak} months
          </span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map((s) => (
            <div 
              key={s}
              className={`w-8 h-2 rounded-full transition-all ${
                step >= s 
                  ? "bg-[#7C3AED]" 
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Reflections */}
      {step === 1 && (
        <Card className="animate-slide-in">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-[#7C3AED]/10 rounded-md text-[#7C3AED]">
                <MessageSquare className="w-5 h-5" />
              </div>
              <CardTitle className="text-lg">Step 1: Joint Reflections</CardTitle>
            </div>
            <CardDescription>
              Discuss these questions together. Take turns typing in your thoughts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-sans">
                {REVIEW_QUESTIONS[0]}
              </label>
              <Input
                type="text"
                placeholder="e.g. Skipping the takeout delivery, cooking together, saving R$200..."
                value={reflections.question1}
                onChange={(e) => updateReviewReflections("question1", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-sans">
                {REVIEW_QUESTIONS[1]}
              </label>
              <Input
                type="text"
                placeholder="e.g. Groceries got a bit high, let's make a shopping list next time..."
                value={reflections.question2}
                onChange={(e) => updateReviewReflections("question2", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-sans">
                {REVIEW_QUESTIONS[2]}
              </label>
              <Input
                type="text"
                placeholder="e.g. Booking the beach weekend, hitting 20% on down payment..."
                value={reflections.question3}
                onChange={(e) => updateReviewReflections("question3", e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="justify-between border-t border-slate-100 dark:border-slate-800 pt-6">
            <span className="text-xs text-slate-400 font-sans">1 of 3 steps completed</span>
            <Button onClick={nextStep} className="gap-2" disabled={!reflections.question1.trim()}>
              Next: Adjust Budgets
              <ArrowRight className="w-4 h-4" />
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Step 2: Budget Adjustments */}
      {step === 2 && (
        <Card className="animate-slide-in">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-[#7C3AED]/10 rounded-md text-[#7C3AED]">
                <Settings className="w-5 h-5" />
              </div>
              <CardTitle className="text-lg">Step 2: Adjust Future Budgets</CardTitle>
            </div>
            <CardDescription>
              One-tap screen to adjust budget categories for the upcoming month.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* Summary Box */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
              <div className="flex justify-between font-sans">
                <span className="text-slate-500">Joint Monthly Income:</span>
                <strong className="text-slate-800 dark:text-slate-200">R$18.000,00</strong>
              </div>
              <div className="flex justify-between font-sans">
                <span className="text-slate-500">Total Spent this month:</span>
                <strong className="text-slate-800 dark:text-slate-200">R${totalSpent.toLocaleString("pt-BR")}</strong>
              </div>
              <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-2 font-display text-sm">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Savings Delta (Surplus):</span>
                <strong className={savingsDelta >= 0 ? "text-emerald-600" : "text-rose-600"}>
                  R${savingsDelta.toLocaleString("pt-BR")}
                </strong>
              </div>
            </div>

            {/* Adjustments Form */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider font-sans">
                <span>Category</span>
                <span>Budget Amount</span>
              </div>
              
              {/* Category Sliders Mock */}
              {Object.keys(budgets).map((key) => {
                const cat = key as keyof typeof budgets
                return (
                  <div key={cat} className="flex items-center justify-between gap-4 p-2.5 rounded-lg border border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-950">
                    <div>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 font-sans capitalize">{cat}</span>
                      <p className="text-[10px] text-slate-400 font-sans">Spent this month: R${(spent[cat] || 0).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleBudgetChange(cat, Math.max(0, budgets[cat] - 100))}
                        className="h-8 w-8 p-0"
                      >
                        -
                      </Button>
                      <span className="w-20 text-center text-sm font-bold text-[#7C3AED] font-sans">
                        R${budgets[cat]}
                      </span>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleBudgetChange(cat, budgets[cat] + 100)}
                        className="h-8 w-8 p-0"
                      >
                        +
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>

          </CardContent>
          <CardFooter className="justify-between border-t border-slate-100 dark:border-slate-800 pt-6">
            <Button variant="ghost" onClick={prevStep} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button onClick={nextStep} className="gap-2">
              Next: Confirm Review
              <ArrowRight className="w-4 h-4" />
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Step 3: Confirmation Sign-off */}
      {step === 3 && (
        <Card className="animate-slide-in">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-[#7C3AED]/10 rounded-md text-[#7C3AED]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <CardTitle className="text-lg text-white">Step 3: Joint Confirmations</CardTitle>
            </div>
            <CardDescription className="text-white">
              A streak is only incremented when both partners tap to confirm. 
              Supports asynchronous submissions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            <div className="grid grid-cols-2 gap-4">
              {/* Partner A: Maria */}
              <div className={`p-4 rounded-xl border text-center ${
                partnerAConfirmed 
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400" 
                  : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500"
              }`}>
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center mx-auto mb-2 text-slate-700 dark:text-slate-300">
                  {partnerAConfirmed ? <UserCheck className="w-5 h-5 text-emerald-600" /> : <Lock className="w-5 h-5 text-slate-400" />}
                </div>
                <h4 className="font-bold text-sm font-display">Maria</h4>
                <span className="text-[10px] block mt-1 uppercase tracking-wider font-semibold">
                  {partnerAConfirmed ? "✓ Confirmed" : "⏳ Pending"}
                </span>
                
                {currentUser === "Maria" && !partnerAConfirmed && (
                  <Button onClick={handleConfirm} size="sm" className="mt-3 w-full">
                    Confirm Sign-off
                  </Button>
                )}
              </div>

              {/* Partner B: Pedro */}
              <div className={`p-4 rounded-xl border text-center ${
                partnerBConfirmed 
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400" 
                  : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500"
              }`}>
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center mx-auto mb-2 text-slate-700 dark:text-slate-300">
                  {partnerBConfirmed ? <UserCheck className="w-5 h-5 text-emerald-600" /> : <Lock className="w-5 h-5 text-slate-400" />}
                </div>
                <h4 className="font-bold text-sm font-display">Pedro</h4>
                <span className="text-[10px] block mt-1 uppercase tracking-wider font-semibold">
                  {partnerBConfirmed ? "✓ Confirmed" : "⏳ Pending"}
                </span>

                {currentUser === "Pedro" && !partnerBConfirmed && (
                  <Button onClick={handleConfirm} size="sm" className="mt-3 w-full">
                    Confirm Sign-off
                  </Button>
                )}
              </div>
            </div>

            {/* Asynchronous Mock Button (so the user can confirm as the other partner without switching) */}
            <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2 bg-slate-50/50 dark:bg-slate-950/20">
              <p className="text-xs text-slate-500 font-sans">
                Testing tip: Simulating asynchronous collaboration.
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlePartnerConfirmMock}
                className="mx-auto"
              >
                Sign off as {currentUser === "Maria" ? "Pedro" : "Maria"} (Mock Realtime Sync)
              </Button>
            </div>

          </CardContent>
          <CardFooter className="justify-start border-t border-slate-100 dark:border-slate-800 pt-6">
            <Button variant="ghost" onClick={prevStep} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Completed Success Stage */}
      {step === 4 && (
        <Card className="text-center p-6 border-emerald-200 dark:border-emerald-900/30 bg-emerald-500/5 dark:bg-emerald-950/5 animate-slide-in">
          <CardContent className="space-y-4 pt-6">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Award className="w-10 h-10 animate-bounce" />
            </div>
            
            <div className="space-y-1">
              <h3 className="text-2xl font-bold font-display text-emerald-800 dark:text-emerald-400">
                Monthly Review Completed!
              </h3>
              <p className="text-sm text-slate-500 font-sans">
                Amazing work, Maria and Pedro! Your alignment is locked in.
              </p>
            </div>

            <div className="py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm mx-auto shadow-sm">
              <div className="flex items-center justify-between text-xs font-sans">
                <span className="text-slate-500">Savings streak extended to:</span>
                <strong className="text-amber-600 flex items-center gap-1 font-display text-sm">
                  <Flame className="w-4 h-4 fill-amber-500" />
                  {streak} Months
                </strong>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed font-sans">
              Your living avatar is celebrating! Check the dashboard to see Finny dancing and enjoying the golden rewards.
            </p>

            <div className="pt-4 flex justify-center gap-2">
              <Button onClick={() => setReviewStep(1)} variant="outline" size="sm">
                Edit Reflections
              </Button>
              <Button onClick={resetReview} size="sm">
                Start Next Month
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  )
}

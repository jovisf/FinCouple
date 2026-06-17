"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Slider, triggerConfettiPop, Modal, Input } from "@fincouple/ui"
import { AppState, SavingsGoal } from "../store"
import { 
  Home, 
  PiggyBank, 
  CreditCard, 
  Plus, 
  Calendar, 
  TrendingUp, 
  Sparkles,
  ChevronRight,
  Flame,
  Award
} from "lucide-react"

interface GoalViewProps {
  state: AppState
  updateGoalExtra: (goalId: string, value: number) => void
  updateGoalCurrent: (goalId: string, value: number) => void
  addGoal: (title: string, targetAmount: number, monthlyContribution: number) => any
}

export function GoalView({
  state,
  updateGoalExtra,
  updateGoalCurrent,
  addGoal,
}: GoalViewProps) {
  const { goals } = state
  const [selectedGoalId, setSelectedGoalId] = useState<string>(goals[1]?.id || goals[0]?.id)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newGoalTitle, setNewGoalTitle] = useState("")
  const [newGoalTarget, setNewGoalTarget] = useState("")
  const [newGoalMonthly, setNewGoalMonthly] = useState("")

  const selectedGoal = goals.find((g) => g.id === selectedGoalId) || goals[0]

  const extraValue = selectedGoal ? selectedGoal.extraContribution : 500
  const monthlyBase = selectedGoal ? selectedGoal.monthlyContribution : 2000
  const currentSaved = selectedGoal ? selectedGoal.currentAmount : 17000
  const target = selectedGoal ? selectedGoal.targetAmount : 100000

  const totalMonthlySavings = monthlyBase + extraValue
  const remaining = Math.max(0, target - currentSaved)
  
  // Calculate projected date (months from now)
  const monthsRequired = totalMonthlySavings > 0 
    ? Math.ceil(remaining / totalMonthlySavings) 
    : 999

  // Format projected date (current local date is June 9, 2026)
  const getProjectedDateString = (months: number) => {
    if (months === 999) return "Never (no savings)"
    const baseDate = new Date(2026, 5, 9) // June 9, 2026
    baseDate.setMonth(baseDate.getMonth() + months)
    return baseDate.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })
  }

  // Calculate milestones reached
  const percentCompleted = Math.min(Math.round((currentSaved / target) * 100), 100)
  
  // Check which milestones are unlocked
  const milestones = [
    { percent: 25, label: "Quarter Way 🎖️" },
    { percent: 50, label: "Half Way 🏡" },
    { percent: 75, label: "Almost There ✨" },
    { percent: 100, label: "Goal Achieved! 🏆" }
  ]

  const handleSliderChange = (val: number[]) => {
    if (selectedGoal) {
      updateGoalExtra(selectedGoal.id, val[0])
    }
  }

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault()
    const targetVal = parseFloat(newGoalTarget)
    const monthlyVal = parseFloat(newGoalMonthly)
    if (!newGoalTitle.trim() || isNaN(targetVal) || targetVal <= 0 || isNaN(monthlyVal) || monthlyVal < 0) return

    const newGoal = addGoal(newGoalTitle.trim(), targetVal, monthlyVal)
    if (newGoal) {
      setSelectedGoalId(newGoal.id)
    }
    
    setNewGoalTitle("")
    setNewGoalTarget("")
    setNewGoalMonthly("")
    setIsModalOpen(false)
  }

  const triggerMilestoneCelebrate = (percent: number) => {
    triggerConfettiPop()
    // Briefly simulate incrementing savings to hit this milestone if needed
    if (selectedGoal) {
      const targetAmountForMilestone = Math.round((percent / 100) * selectedGoal.targetAmount)
      updateGoalCurrent(selectedGoal.id, targetAmountForMilestone)
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Goal Selector Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {goals.map((g) => {
          const gPercent = Math.min(Math.round((g.currentAmount / g.targetAmount) * 100), 100)
          const isSelected = g.id === selectedGoalId

          return (
            <Card 
              key={g.id}
              onClick={() => setSelectedGoalId(g.id)}
              className={`p-4 cursor-pointer hover:scale-[1.01] transition-transform shadow-sm border-2 ${
                isSelected 
                  ? "border-[#7C3AED] bg-violet-50/10 dark:bg-violet-950/5" 
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${
                    g.type === "EMERGENCY_FUND" 
                      ? "bg-emerald-500/10 text-emerald-500" 
                      : "bg-[#7C3AED]/10 text-[#7C3AED]"
                  }`}>
                    {g.type === "EMERGENCY_FUND" ? <PiggyBank className="w-5 h-5" /> : <Home className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold font-display text-slate-800 dark:text-slate-200 text-sm">{g.title}</h4>
                    <p className="text-[10px] text-slate-500 font-sans">Project: R${g.targetAmount.toLocaleString("pt-BR")}</p>
                  </div>
                </div>
                <span className="text-xs font-bold font-display bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                  {gPercent}%
                </span>
              </div>
            </Card>
          )
        })}

        {/* Create custom goal card */}
        <Card 
          onClick={() => setIsModalOpen(true)}
          className="p-4 border-dashed border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center cursor-pointer hover:border-[#7C3AED]/50 hover:bg-slate-50/20 dark:hover:bg-slate-900/20 transition-all"
        >
          <div className="flex items-center gap-2 text-[#7C3AED] dark:text-violet-400">
            <Plus className="w-4 h-4" />
            <span className="text-xs font-bold font-display">Create Custom Goal</span>
          </div>
        </Card>
      </div>

      {/* Simulator Portal */}
      {selectedGoal && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Simulator Sliders */}
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-white" />
                  Goal Scenario Simulator
                </CardTitle>
                <CardDescription className="text-white">
                  Drag the slider to see how contributing extra savings trims the timeline for your "{selectedGoal.title}".
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Stats Summary Grid */}
                <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500 font-sans">Target Goal</p>
                    <p className="text-sm font-bold font-display text-slate-800 dark:text-slate-200">
                      R${selectedGoal.targetAmount.toLocaleString("pt-BR")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-sans">Current Saved</p>
                    <p className="text-sm font-bold font-display text-slate-800 dark:text-slate-200">
                      R${selectedGoal.currentAmount.toLocaleString("pt-BR")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-sans">Base Monthly</p>
                    <p className="text-sm font-bold font-display text-[#7C3AED] font-sans">
                      R${selectedGoal.monthlyContribution.toLocaleString("pt-BR")}/mo
                    </p>
                  </div>
                </div>

                {/* Extra Contribution Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-sans">
                      Extra monthly contribution:
                    </label>
                    <span className="text-xl font-extrabold text-[#D97706] font-display">
                      +R${extraValue.toLocaleString("pt-BR")}
                    </span>
                  </div>
                  <Slider
                    min={0}
                    max={3000}
                    step={100}
                    value={[extraValue]}
                    onValueChange={handleSliderChange}
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-sans">
                    <span>R$0</span>
                    <span>R$1.500</span>
                    <span>R$3.000</span>
                  </div>
                </div>

                {/* Milestones markers interactive display */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-sans">
                    Goal Milestones
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {milestones.map((m) => {
                      const isReached = percentCompleted >= m.percent
                      
                      return (
                        <button
                          key={m.percent}
                          onClick={() => triggerMilestoneCelebrate(m.percent)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            isReached 
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-semibold"
                              : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 cursor-pointer hover:border-[#7C3AED]/30"
                          }`}
                          title={isReached ? "Milestone unlocked! Click to re-celebrate" : "Click to mock-save and unlock this milestone"}
                        >
                          <Award className={`w-5 h-5 mx-auto mb-1 ${isReached ? "text-emerald-500" : "text-slate-400"}`} />
                          <span className="text-[10px] block">{m.label}</span>
                          <span className="text-[9px] block font-sans opacity-70">{m.percent}%</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

              </CardContent>
              {/* <CardFooter className="justify-between border-t border-slate-100 dark:border-slate-900 pt-6">
                <p className="text-[10px] text-slate-400 font-sans">
                  Velocity increases trigger avatar state updates!
                </p>
                <Button onClick={() => triggerMilestoneCelebrate(100)} size="sm" className="gap-2">
                  <Flame className="w-3.5 h-3.5" />
                  Confetti Pop Test
                </Button>
              </CardFooter> */}
            </Card>
          </div>

          {/* Results Timeline card */}
          <div className="space-y-6">
            <Card className="border-violet-100 dark:border-violet-950 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 shadow-md">
              <CardHeader>
                <CardTitle className="text-[#7C3AED]">Projections</CardTitle>
                <CardDescription>Estimated velocity calculations.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center py-4">
                <div>
                  <div className="text-6xl font-extrabold font-display text-slate-900 dark:text-slate-50 tracking-tight">
                    {monthsRequired}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-2 font-sans">
                    Months to Completion
                  </div>
                </div>

                <div className="space-y-4 text-left border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-slate-500">Projected Date</span>
                    <strong className="text-slate-800 dark:text-slate-200 capitalize">
                      {getProjectedDateString(monthsRequired)}
                    </strong>
                  </div>
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-slate-500">Monthly Speed</span>
                    <strong className="text-slate-800 dark:text-slate-200">
                      R${totalMonthlySavings}/mo
                    </strong>
                  </div>

                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-primary h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (totalMonthlySavings / 4000) * 100)}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans mt-2">
                    By adding <span className="font-semibold text-[#D97706] font-sans">R${extraValue}/month</span>, you cut down your wait time by{" "}
                    <strong className="text-[#7C3AED] font-sans">
                      {Math.max(0, Math.ceil(remaining / monthlyBase) - monthsRequired)} months
                    </strong>!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Create Custom Goal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setNewGoalTitle("")
          setNewGoalTarget("")
          setNewGoalMonthly("")
        }}
        title="Create Custom Goal"
        description="Add a new financial goal to track together."
      >
        <form onSubmit={handleCreateGoal} className="space-y-4 pt-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-500 font-sans">Goal Title / Name</label>
            <Input
              type="text"
              placeholder="e.g. Travel to Europe, New Car"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 font-sans">Target Amount (R$)</label>
              <Input
                type="number"
                min="1"
                placeholder="e.g. 15000"
                value={newGoalTarget}
                onChange={(e) => setNewGoalTarget(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 font-sans">Monthly Contribution (R$)</label>
              <Input
                type="number"
                min="0"
                placeholder="e.g. 500"
                value={newGoalMonthly}
                onChange={(e) => setNewGoalMonthly(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsModalOpen(false)
                setNewGoalTitle("")
                setNewGoalTarget("")
                setNewGoalMonthly("")
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Create Goal</Button>
          </div>
        </form>
      </Modal>

    </div>
  )
}

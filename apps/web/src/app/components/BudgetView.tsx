"use client"

import React, { useState, useEffect } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Button, Input } from "@fincouple/ui"
import { AppState, Transaction } from "../store"
import { 
  PiggyBank, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Lock, 
  Unlock, 
  AlertTriangle,
  FileText,
  User,
  Shield,
  HelpCircle,
  Sparkles,
  ArrowRight
} from "lucide-react"

interface BudgetViewProps {
  state: AppState
  addTransaction: (t: Omit<Transaction, "id">) => Transaction
  deleteTransaction: (id: string) => void
}

export function BudgetView({
  state,
  addTransaction,
  deleteTransaction,
}: BudgetViewProps) {
  const { currentUser, transactions } = state

  // Input states
  const [merchant, setMerchant] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Transaction["category"]>("Food")
  const [isPrivate, setIsPrivate] = useState(false)
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])

  // UI state
  const [isDuplicate, setIsDuplicate] = useState(false)
  const [showMonthEndPanel, setShowMonthEndPanel] = useState(false)
  const [monthEndMessage, setMonthEndMessage] = useState<string | null>(null)

  // Budgets mapping
  const budgets = {
    Fixed: 9000,
    Food: 2500,
    Lifestyle: 2000,
    Each: 2000, // Combined personal allowance
    Investment: 2500,
  }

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

  // Separate personal allowances spent (for the privacy cards)
  const allowanceSpent = {
    Maria: 0,
    Pedro: 0,
  }
  transactions.forEach((t) => {
    if (t.category === "Each") {
      allowanceSpent[t.loggedBy] += t.amount
    }
  })

  // Duplicate detection logic
  useEffect(() => {
    if (!merchant || !amount) {
      setIsDuplicate(false)
      return
    }

    const numericAmount = parseFloat(amount)
    if (isNaN(numericAmount)) {
      setIsDuplicate(false)
      return
    }

    // Check if there is an exact match: merchant + amount + date
    const duplicateExists = transactions.some(
      (t) =>
        t.merchant.toLowerCase().trim() === merchant.toLowerCase().trim() &&
        t.amount === numericAmount &&
        t.date === date
    )

    setIsDuplicate(duplicateExists)
  }, [merchant, amount, date, transactions])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) return

    addTransaction({
      merchant: merchant.trim() || "Unspecified",
      amount: numAmount,
      category,
      date,
      loggedBy: currentUser,
      isPrivate,
    })

    // Reset inputs
    setMerchant("")
    setAmount("")
    setIsPrivate(category === "Each")
    setIsDuplicate(false)
  }

  // Handle month end actions
  const handleMonthEndAction = (action: "ROLLOVER" | "SAVINGS" | "SPLIT") => {
    const unspentFixed = Math.max(0, budgets.Fixed - spent.Fixed)
    const unspentFood = Math.max(0, budgets.Food - spent.Food)
    const unspentLifestyle = Math.max(0, budgets.Lifestyle - spent.Lifestyle)
    const totalUnspent = unspentFixed + unspentFood + unspentLifestyle

    if (totalUnspent <= 0) {
      setMonthEndMessage("No unspent budget surplus to process this month!")
      return
    }

    switch (action) {
      case "ROLLOVER":
        setMonthEndMessage(`🎉 Rolled over R$${totalUnspent.toFixed(2)} to next month's categories!`)
        break
      case "SAVINGS":
        setMonthEndMessage(`💰 Moved surplus of R$${totalUnspent.toFixed(2)} directly to your Home Down Payment savings goal!`)
        break
      case "SPLIT":
        setMonthEndMessage(`⚖️ Split the surplus of R$${totalUnspent.toFixed(2)} equally: +R$${(totalUnspent / 2).toFixed(2)} added to both Maria and Pedro's next 'Each' allowance!`)
        break
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 1. Priority Section: Pay Yourself First */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 font-display flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-[#7C3AED]" />
          Priority Saving & Investing (Pay Yourself First)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Emergency Fund Card */}
          <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-900 dark:to-emerald-950/10 border-emerald-200 dark:border-emerald-900/30 p-2">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-emerald-500/10 rounded-md text-emerald-600">
                    <PiggyBank className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-emerald-800 dark:text-emerald-400 font-display">Emergency Fund</h3>
                </div>
                <p className="text-xs text-emerald-700/80 dark:text-slate-400 font-sans">
                  Targeting 6 months buffer. Displayed at the top of planning.
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 font-sans">Spent / Target</p>
                <p className="text-lg font-bold font-display text-emerald-700 dark:text-emerald-500">
                  R$0 / R$1.500 <span className="text-xs font-normal text-slate-500">(mo)</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Investments Card */}
          <Card className="bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-slate-900 dark:to-violet-950/10 border-violet-200 dark:border-violet-900/30 p-2">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#7C3AED]/10 rounded-md text-[#7C3AED]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-violet-800 dark:text-violet-400 font-display">Shared Investment</h3>
                </div>
                <p className="text-xs text-[#7C3AED]/80 dark:text-slate-400 font-sans">
                  Long-term wealth building, invested at the start of the month.
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 font-sans">Contributed / Budget</p>
                <p className="text-lg font-bold font-display text-[#7C3AED]">
                  R${spent.Investment.toLocaleString("pt-BR")} / R$2.500
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 2. Standard Budgets & Private Allowance Boundary */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 font-display">
          Monthly Budget Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <h4 className="text-xs font-bold text-slate-400 font-sans">Fixed Expenses</h4>
            <p className="text-2xl font-bold font-display text-slate-800 dark:text-slate-200 mt-1">
              R${spent.Fixed.toLocaleString("pt-BR")}
            </p>
            <p className="text-[10px] text-slate-500 font-sans mt-0.5">Budget: R$9.000 (R$4.5k each)</p>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
              <div className="bg-slate-500 h-full" style={{ width: `${Math.min(100, (spent.Fixed / 9000) * 100)}%` }} />
            </div>
          </Card>

          <Card className="p-4">
            <h4 className="text-xs font-bold text-slate-400 font-sans">Food & Groceries</h4>
            <p className="text-2xl font-bold font-display text-slate-800 dark:text-slate-200 mt-1">
              R${spent.Food.toLocaleString("pt-BR")}
            </p>
            <p className="text-[10px] text-slate-500 font-sans mt-0.5">Budget: R$2.500</p>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
              <div className="bg-emerald-500 h-full" style={{ width: `${Math.min(100, (spent.Food / 2500) * 100)}%` }} />
            </div>
          </Card>

          <Card className="p-4">
            <h4 className="text-xs font-bold text-slate-400 font-sans">Lifestyle & Fun</h4>
            <p className="text-2xl font-bold font-display text-slate-800 dark:text-slate-200 mt-1">
              R${spent.Lifestyle.toLocaleString("pt-BR")}
            </p>
            <p className="text-[10px] text-slate-500 font-sans mt-0.5">Budget: R$2.000</p>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
              <div className="bg-amber-500 h-full" style={{ width: `${Math.min(100, (spent.Lifestyle / 2000) * 100)}%` }} />
            </div>
          </Card>

          {/* Privacy Allowance Boundary Card */}
          <Card className="p-4 border-violet-200/50 dark:border-violet-900/30 bg-violet-50/20 dark:bg-violet-950/5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-violet-700 dark:text-violet-400 font-sans">Private 'Each' Allowance</h4>
              <Lock className="w-3 h-3 text-violet-600" />
            </div>
            
            <div className="mt-2 space-y-1.5">
              <div className="flex justify-between text-xs font-sans">
                <span className="text-slate-500">Maria's allowance:</span>
                <strong className="text-slate-800 dark:text-slate-200">R${allowanceSpent.Maria} / R$1.000</strong>
              </div>
              <div className="flex justify-between text-xs font-sans">
                <span className="text-slate-500">Pedro's allowance:</span>
                <strong className="text-slate-800 dark:text-slate-200">R${allowanceSpent.Pedro} / R$1.000</strong>
              </div>
            </div>
            <p className="text-[9px] text-slate-400 mt-2 font-sans leading-tight">
              🔐 Itemized details are hidden from your partner. Only totals are shared.
            </p>
          </Card>
        </div>
      </div>

      {/* 3. Log Expense & Duplicate Alert Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Log Form */}
        <Card className="md:col-span-1 p-2">
          <CardHeader>
            <CardTitle className="text-lg text-white">Log Expense</CardTitle>
            <CardDescription className="text-white">Enter details to update your shared sheets.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Duplicate Alert Panel */}
              {isDuplicate && (
                <div className="flex items-start gap-2.5 p-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 dark:bg-amber-950/20 dark:border-amber-900/30 dark:text-amber-400 text-xs font-medium animate-pulse">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Possible Duplicate!</span>
                    <p className="opacity-90 mt-0.5">
                      An expense of R${amount} at "{merchant}" has already been logged for this day.
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-500 font-sans">Merchant / Description</label>
                <Input
                  type="text"
                  placeholder="e.g. Uber, Pão de Açúcar"
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-500 font-sans">Amount (R$)</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="25.50"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-500 font-sans">Date</label>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-500 font-sans">Category</label>
                <select
                  value={category}
                  onChange={(e) => {
                    const selectedCategory = e.target.value as Transaction["category"]
                    setCategory(selectedCategory)
                    if (selectedCategory === "Each") {
                      setIsPrivate(true)
                    } else {
                      setIsPrivate(false)
                    }
                  }}
                  className="w-full h-10 rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm font-sans focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 dark:border-slate-800 dark:bg-slate-950"
                >
                  <option value="Fixed">Fixed Expense</option>
                  <option value="Food">Food & Groceries</option>
                  <option value="Lifestyle">Lifestyle & Fun</option>
                  <option value="Each">Each (Personal Allowance)</option>
                  <option value="Investment">Investment</option>
                </select>
              </div>

              {/* Private Purchase Toggle */}
              <label 
                className={`flex items-center justify-between p-3 rounded-lg border bg-slate-50/50 dark:bg-slate-950 select-none transition-all ${
                  category === "Each" 
                    ? "border-violet-200 dark:border-violet-900/50 cursor-pointer hover:bg-violet-50/20 dark:hover:bg-violet-950/20" 
                    : "border-slate-200 dark:border-slate-800 opacity-50 cursor-not-allowed"
                }`}
              >
                <div className="flex items-center gap-2">
                  {isPrivate ? (
                    <Lock className="w-4 h-4 text-violet-600" />
                  ) : (
                    <Unlock className="w-4 h-4 text-slate-400" />
                  )}
                  <div>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200 font-sans">Private allowance detail</p>
                    <p className="text-[9px] text-slate-400 font-sans leading-tight">Hide descriptions from partner</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isPrivate}
                  disabled={category !== "Each"}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4 h-4 rounded text-[#7C3AED] focus:ring-[#7C3AED] dark:border-slate-800 cursor-pointer disabled:cursor-not-allowed"
                />
              </label>

              <Button type="submit" className="w-full gap-2">
                <Plus className="w-4 h-4" />
                {isDuplicate ? "Confirm Log Anyway" : "Log Expense"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Ledger Table */}
        <Card className="md:col-span-2 p-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-white">Ledger & Transaction Log</CardTitle>
              <CardDescription className="text-white">Real-time list of inputs entered by both partners.</CardDescription>
            </div>
            <div className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full font-sans">
              Viewing as <strong className="text-[#7C3AED]">{currentUser}</strong>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider font-sans">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                  <th className="py-2.5 px-3 text-center">By</th>
                  <th className="py-2.5 px-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                {transactions.map((t) => {
                  // Determine if details are masked
                  const isMasked = t.isPrivate && t.loggedBy !== currentUser
                  
                  return (
                    <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 font-sans transition-colors">
                      <td className="py-3 px-3 text-xs text-slate-500 whitespace-nowrap">{t.date}</td>
                      <td className="py-3 px-3">
                        {isMasked ? (
                          <span className="flex items-center gap-1 text-slate-400 italic text-xs">
                            <Lock className="w-3 h-3 flex-shrink-0" />
                            Private '{t.loggedBy}' Allowance Item
                          </span>
                        ) : (
                          <span className="font-medium text-slate-800 dark:text-slate-200">{t.merchant}</span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          t.category === "Fixed" 
                            ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            : t.category === "Food"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                            : t.category === "Lifestyle"
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                            : t.category === "Each"
                            ? "bg-violet-100 text-[#7C3AED] dark:bg-violet-950/30 dark:text-violet-400"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400"
                        }`}>
                          {t.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-slate-800 dark:text-slate-200">
                        R${t.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">
                          {t.loggedBy}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Delete expense"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      {/* 4. Month-End Actions Panel */}
      <Card className="border-amber-100 dark:border-amber-950 bg-amber-50/10 dark:bg-amber-950/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-bold font-display text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                Month-End Budget Reconciliator
              </h3>
              <p className="text-xs text-slate-500 font-sans">
                You have remaining budget surplus this month. Select how you want to route the unspent money.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => handleMonthEndAction("ROLLOVER")}>
                Roll over unspent
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleMonthEndAction("SAVINGS")}>
                Move to savings
              </Button>
              <Button variant="secondary" size="sm" onClick={() => handleMonthEndAction("SPLIT")}>
                Split allowance equally
              </Button>
            </div>
          </div>

          {monthEndMessage && (
            <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-semibold flex items-center gap-2 animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              {monthEndMessage}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  )
}

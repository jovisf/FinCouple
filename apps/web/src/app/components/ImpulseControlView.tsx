"use client"

import React, { useState, useEffect } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Input, triggerConfettiPop } from "@fincouple/ui"
import { AppState, ImpulsePurchase } from "../store"
import { 
  Clock, 
  TrendingUp, 
  Plus, 
  Check, 
  X, 
  HelpCircle, 
  Sparkles, 
  Zap, 
  Settings,
  AlertTriangle,
  Gift
} from "lucide-react"

interface ImpulseControlViewProps {
  state: AppState
  setThreshold: (val: number) => void
  addImpulsePurchase: (merchant: string, amount: number) => void
  resolveImpulsePurchase: (id: string, action: "CONFIRM" | "CANCEL") => void
}

export function ImpulseControlView({
  state,
  setThreshold,
  addImpulsePurchase,
  resolveImpulsePurchase,
}: ImpulseControlViewProps) {
  const { impulseThreshold, impulsePurchases, impulseSavingsAccrued } = state

  // Input states
  const [merchant, setMerchant] = useState("")
  const [amount, setAmount] = useState("")
  const [thresholdInput, setThresholdInput] = useState(impulseThreshold.toString())
  
  // Timer tick state
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Handle setting new threshold
  const handleUpdateThreshold = (e: React.FormEvent) => {
    e.preventDefault()
    const val = parseFloat(thresholdInput)
    if (!isNaN(val) && val >= 0) {
      setThreshold(val)
    }
  }

  // Handle adding new item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) return

    addImpulsePurchase(merchant.trim() || "Impulse Buy Item", numAmount)
    setMerchant("")
    setAmount("")
  }

  // Calculate formatted countdown string
  const getCountdownString = (expiresAtStr: string) => {
    const expiry = new Date(expiresAtStr).getTime()
    const difference = expiry - now

    if (difference <= 0) {
      return "00:00:00 (Expired)"
    }

    const hours = Math.floor(difference / (1000 * 60 * 60))
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((difference % (1000 * 60)) / 1000)

    const format = (num: number) => num.toString().padStart(2, "0")

    return `${format(hours)}h ${format(minutes)}m ${format(seconds)}s`
  }

  // Check if item has expired
  const isItemExpired = (expiresAtStr: string) => {
    const expiry = new Date(expiresAtStr).getTime()
    return expiry - now <= 0
  }

  const pendingItems = impulsePurchases.filter((item) => item.status === "PENDING")
  const resolvedItems = impulsePurchases.filter((item) => item.status !== "PENDING")

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top row: Counter & Config Threshold */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Impulse Savings Counter Card */}
        <Card className="md:col-span-2 border-amber-100 dark:border-amber-950 bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-slate-900 dark:to-orange-950/20 p-2">
          <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <Sparkles className="w-5 h-5 fill-amber-400" />
                <h3 className="font-bold font-display text-lg">Impulse Savings Pool</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                Every time you hold back from purchasing a luxury item above the threshold for 48 hours, 
                canceling saves that money directly to this counter!
              </p>
            </div>
            <div className="flex-shrink-0 text-center md:text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Total Accrued Savings</span>
              <div className="flex items-baseline justify-center md:justify-end gap-1">
                <span className="text-lg font-bold text-amber-600 font-sans">R$</span>
                <span className="text-5xl font-extrabold font-display text-amber-600 tracking-tight">
                  {impulseSavingsAccrued.toLocaleString("pt-BR")}
                </span>
              </div>
              <span className="text-[10px] text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded font-bold font-sans mt-1 inline-block">
                +14% vs Last Month 📈
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Threshold Setup */}
        <Card className="p-2">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-slate-400" />
              <CardTitle className="text-sm">Config Price Threshold</CardTitle>
            </div>
            <CardDescription>Items above this require 48h pause.</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <form onSubmit={handleUpdateThreshold} className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-sans">R$</span>
                  <Input
                    type="number"
                    value={thresholdInput}
                    onChange={(e) => setThresholdInput(e.target.value)}
                    className="pl-8 text-sm font-semibold"
                  />
                </div>
                <Button type="submit" variant="secondary" size="sm">
                  Apply
                </Button>
              </div>
              <p className="text-[10px] text-slate-400 font-sans">
                Currently set: <strong className="text-slate-700 dark:text-slate-300">R${impulseThreshold}</strong>. 
                Any luxury expense above this goes to the pending queue.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Impulse Control Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Create Impulse Logger */}
        <Card className="p-2">
          <CardHeader>
            <div className="flex items-center gap-2 text-rose-500">
              <AlertTriangle className="w-5 h-5" />
              <CardTitle className="text-lg">Log Impulse Danger</CardTitle>
            </div>
            <CardDescription className="text-white">Considering a splurge item? Log it here to start the 48-hour cooler clock.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 font-sans">What are you wanting to buy?</label>
                <Input
                  type="text"
                  placeholder="e.g. OLED Gaming Monitor, Shoes"
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 font-sans">Estimated Cost (R$)</label>
                <Input
                  type="number"
                  placeholder="350.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              {amount && parseFloat(amount) < impulseThreshold && (
                <div className="p-2.5 bg-sky-50 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900/30 text-sky-800 dark:text-sky-400 text-[10px] rounded leading-relaxed font-sans">
                  ℹ️ Note: This amount is below your R${impulseThreshold} threshold, so logging it will start the clock anyway as a mindful practice!
                </div>
              )}

              <Button type="submit" className="w-full gap-2 align-items-center">
                <Clock className="w-4 h-4" />
                Initiate 48-Hour Cooler
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Pending Items List */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-display">
            Active Impulse Cooler Clocks ({pendingItems.length})
          </h3>

          {pendingItems.length === 0 ? (
            <Card className="p-6 border-dashed border-2 text-center text-slate-400">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3">
                <Gift className="w-6 h-6 text-slate-400" />
              </div>
              <p className="font-bold font-display text-sm">No Pending Splurges! 🎉</p>
              <p className="text-xs font-sans mt-1">Your impulse control is fully in check. Keep breathing, keep saving!</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pendingItems.map((item) => {
                const expired = isItemExpired(item.expiresAt)
                
                return (
                  <Card 
                    key={item.id} 
                    className={`flex flex-col justify-between p-4 border-2 transition-all ${
                      expired 
                        ? "border-emerald-300 dark:border-emerald-900 bg-emerald-500/5" 
                        : "border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="text-sm font-bold font-display text-slate-800 dark:text-slate-200 line-clamp-1">
                          {item.merchant}
                        </span>
                        <span className="text-xs font-black text-rose-500 font-sans">
                          R${item.amount.toLocaleString("pt-BR")}
                        </span>
                      </div>

                      {/* Timer details */}
                      <div className="flex items-center gap-1.5 text-xs text-[#7C3AED] font-bold bg-[#7C3AED]/10 px-2.5 py-1 rounded-lg w-fit font-mono">
                        <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "10s" }} />
                        {getCountdownString(item.expiresAt)}
                      </div>

                      <p className="text-[10px] text-slate-500 font-sans mt-3 leading-relaxed">
                        Starts: {new Date(new Date(item.expiresAt).getTime() - 48*60*60*1000).toLocaleString("pt-BR", { hour: "numeric", minute: "numeric" })}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
                      <div className="flex gap-2">
                        {/* Confirm buys it */}
                        <Button 
                          onClick={() => resolveImpulsePurchase(item.id, "CONFIRM")} 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 text-xs py-1"
                        >
                          <Check className="w-3 h-3 mr-1 text-slate-500" />
                          Confirm Buy
                        </Button>
                        
                        {/* Cancel saves money */}
                        <Button 
                          onClick={() => resolveImpulsePurchase(item.id, "CANCEL")} 
                          size="sm" 
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs py-1"
                        >
                          <X className="w-3 h-3 mr-1" />
                          Save R${item.amount}
                        </Button>
                      </div>

                      {/* Simulation fast forward for quick tests and QA */}
                      {!expired && (
                        <button
                          onClick={() => {
                            // Mock resolve directly to trigger the positive reinforcement
                            resolveImpulsePurchase(item.id, "CANCEL")
                            triggerConfettiPop()
                          }}
                          className="text-[9px] uppercase tracking-wider text-slate-400 hover:text-[#7C3AED] font-bold text-center mt-1 py-1 font-sans border border-dashed rounded border-slate-200 dark:border-slate-800 transition-colors"
                        >
                          ⚡ Test: Fast-Forward 48h & Save
                        </button>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>

      </div>

      {/* History log */}
      {resolvedItems.length > 0 && (
        <Card className="p-2">
          <CardHeader>
            <CardTitle className="text-sm">Recent Decisions History</CardTitle>
            <CardDescription>Decisions from the 48-Hour Impulse Control tracker.</CardDescription>
          </CardHeader>
          <CardContent className="max-h-[220px] overflow-y-auto">
            <div className="space-y-2">
              {resolvedItems.slice(0, 5).map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center justify-between text-xs p-2.5 rounded border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-950 font-sans"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-700 dark:text-slate-300">{item.merchant}</span>
                    <p className="text-[10px] text-slate-400 font-sans">Cost: R${item.amount.toLocaleString("pt-BR")}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-sans ${
                    item.status === "CANCELLED"
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
                  }`}>
                    {item.status === "CANCELLED" ? "✓ Saved to Pool" : "💸 Bought"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { determineState, UserMetrics, AvatarState } from "@fincouple/avatar"

// Define core types
export interface Transaction {
  id: string
  merchant: string
  amount: number
  category: "Fixed" | "Food" | "Lifestyle" | "Each" | "Investment"
  date: string
  loggedBy: "Maria" | "Pedro"
  isPrivate: boolean // if true and loggedBy !== currentUser, hide merchant
}

export interface SavingsGoal {
  id: string
  type: "EMERGENCY_FUND" | "HOME_DOWN_PAYMENT" | "DEBT_PAYOFF" | "CUSTOM"
  title: string
  targetAmount: number
  currentAmount: number
  monthlyContribution: number
  extraContribution: number
}

export interface ImpulsePurchase {
  id: string
  merchant: string
  amount: number
  expiresAt: string // ISO string (48h countdown)
  status: "PENDING" | "CONFIRMED" | "CANCELLED"
}

export interface MonthlyReviewState {
  step: number
  partnerAConfirmed: boolean
  partnerBConfirmed: boolean
  reflections: {
    question1: string
    question2: string
    question3: string
  }
  streak: number
}

export interface AppState {
  currentUser: "Maria" | "Pedro"
  isPartnerOnline: boolean
  transactions: Transaction[]
  goals: SavingsGoal[]
  impulseThreshold: number
  impulsePurchases: ImpulsePurchase[]
  impulseSavingsAccrued: number
  monthlyReview: MonthlyReviewState
}

// Initial Mock Data matching Maria/Pedro Fernandes case (R$18k joint income, R$17k savings)
const INITIAL_STATE: AppState = {
  currentUser: "Maria",
  isPartnerOnline: true,
  transactions: [
    {
      id: "t1",
      merchant: "Recife Rent Services",
      amount: 4500,
      category: "Fixed",
      date: "2026-06-01",
      loggedBy: "Pedro",
      isPrivate: false,
    },
    {
      id: "t2",
      merchant: "Pão de Açúcar Grocery",
      amount: 650,
      category: "Food",
      date: "2026-06-03",
      loggedBy: "Maria",
      isPrivate: false,
    },
    {
      id: "t3",
      merchant: "Celpe Electricity",
      amount: 450,
      category: "Fixed",
      date: "2026-06-04",
      loggedBy: "Maria",
      isPrivate: false,
    },
    {
      id: "t4",
      merchant: "Gourmet Date Night Recife",
      amount: 320,
      category: "Lifestyle",
      date: "2026-06-05",
      loggedBy: "Pedro",
      isPrivate: false,
    },
    {
      id: "t5",
      merchant: "Secret Surprise Gift",
      amount: 400,
      category: "Each",
      date: "2026-06-06",
      loggedBy: "Maria",
      isPrivate: true, // private detail! Pedro will only see Maria's Each category and amount, not the description.
    },
    {
      id: "t6",
      merchant: "Steam Games Sale",
      amount: 150,
      category: "Each",
      date: "2026-06-07",
      loggedBy: "Pedro",
      isPrivate: true, // private detail! Maria will only see Pedro's Each category and amount, not description.
    },
    {
      id: "t7",
      merchant: "Direct Investment ETF",
      amount: 1000,
      category: "Investment",
      date: "2026-06-02",
      loggedBy: "Maria",
      isPrivate: false,
    },
  ],
  goals: [
    {
      id: "g1",
      type: "EMERGENCY_FUND",
      title: "6-Month Emergency Fund",
      targetAmount: 108000, // 6 months of expenses (roughly 18k)
      currentAmount: 17000,
      monthlyContribution: 1500,
      extraContribution: 0,
    },
    {
      id: "g2",
      type: "HOME_DOWN_PAYMENT",
      title: "Home Down Payment",
      targetAmount: 100000,
      currentAmount: 17000,
      monthlyContribution: 2000,
      extraContribution: 500,
    },
  ],
  impulseThreshold: 300,
  impulsePurchases: [
    {
      id: "i1",
      merchant: "UltraWide Curved Monitor",
      amount: 2490,
      expiresAt: new Date(Date.now() + 42 * 60 * 60 * 1000).toISOString(), // 42 hours remaining
      status: "PENDING",
    },
    {
      id: "i2",
      merchant: "Limited Edition Leather Boots",
      amount: 450,
      expiresAt: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(), // 1.5 hours remaining
      status: "PENDING",
    },
  ],
  impulseSavingsAccrued: 1350,
  monthlyReview: {
    step: 1,
    partnerAConfirmed: false,
    partnerBConfirmed: false,
    reflections: {
      question1: "",
      question2: "",
      question3: "",
    },
    streak: 4,
  },
}

const STORAGE_KEY = "fincouple_state_v1"

export function useAppStore() {
  const [state, setState] = useState<AppState>(INITIAL_STATE)
  const [hydrated, setHydrated] = useState(false)

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setState(JSON.parse(stored))
      }
    } catch (e) {
      console.error("Failed to load state from localStorage:", e)
    }
    setHydrated(true)
  }, [])

  // Save to LocalStorage when state changes
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (e) {
      console.error("Failed to save state to localStorage:", e)
    }
  }, [state, hydrated])

  // Helper functions to modify state
  const setCurrentUser = (user: "Maria" | "Pedro") => {
    setState((prev) => ({ ...prev, currentUser: user }))
  }

  const setPartnerOnline = (online: boolean) => {
    setState((prev) => ({ ...prev, isPartnerOnline: online }))
  }

  const addTransaction = (t: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...t,
      id: `t_${Date.now()}`,
    }
    setState((prev) => ({
      ...prev,
      transactions: [newTransaction, ...prev.transactions],
    }))
    return newTransaction
  }

  const deleteTransaction = (id: string) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }))
  }

  const updateGoalExtra = (goalId: string, value: number) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, extraContribution: value } : g
      ),
    }))
  }

  const updateGoalCurrent = (goalId: string, value: number) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, currentAmount: value } : g
      ),
    }))
  }

  const addGoal = (
    title: string,
    targetAmount: number,
    monthlyContribution: number,
    type: SavingsGoal["type"] = "CUSTOM"
  ) => {
    const newGoal: SavingsGoal = {
      id: `g_${Date.now()}`,
      type,
      title,
      targetAmount,
      currentAmount: 0,
      monthlyContribution,
      extraContribution: 0,
    }
    setState((prev) => ({
      ...prev,
      goals: [...prev.goals, newGoal],
    }))
    return newGoal
  }

  const setThreshold = (val: number) => {
    setState((prev) => ({ ...prev, impulseThreshold: val }))
  }

  const addImpulsePurchase = (merchant: string, amount: number) => {
    const newItem: ImpulsePurchase = {
      id: `i_${Date.now()}`,
      merchant,
      amount,
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      status: "PENDING",
    }
    setState((prev) => ({
      ...prev,
      impulsePurchases: [newItem, ...prev.impulsePurchases],
    }))
  }

  const resolveImpulsePurchase = (id: string, action: "CONFIRM" | "CANCEL") => {
    setState((prev) => {
      const item = prev.impulsePurchases.find((i) => i.id === id)
      if (!item) return prev

      const updatedPurchases: ImpulsePurchase[] = prev.impulsePurchases.map((i) =>
        i.id === id
          ? { ...i, status: (action === "CONFIRM" ? "CONFIRMED" : "CANCELLED") as "CONFIRMED" | "CANCELLED" }
          : i
      )

      let newAccrued = prev.impulseSavingsAccrued
      let newTransactions = prev.transactions

      if (action === "CANCEL") {
        newAccrued += item.amount
      } else {
        // Add to actual transactions
        newTransactions = [
          {
            id: `t_${Date.now()}`,
            merchant: item.merchant,
            amount: item.amount,
            category: "Lifestyle", // default impulse category
            date: new Date().toISOString().split("T")[0],
            loggedBy: prev.currentUser,
            isPrivate: false,
          },
          ...prev.transactions,
        ]
      }

      return {
        ...prev,
        impulsePurchases: updatedPurchases,
        impulseSavingsAccrued: newAccrued,
        transactions: newTransactions,
      }
    })
  }

  const updateReviewReflections = (key: keyof MonthlyReviewState["reflections"], value: string) => {
    setState((prev) => ({
      ...prev,
      monthlyReview: {
        ...prev.monthlyReview,
        reflections: {
          ...prev.monthlyReview.reflections,
          [key]: value,
        },
      },
    }))
  }

  const setReviewStep = (step: number) => {
    setState((prev) => ({
      ...prev,
      monthlyReview: {
        ...prev.monthlyReview,
        step,
      },
    }))
  }

  const confirmReview = (partner: "Maria" | "Pedro") => {
    setState((prev) => {
      const isPartnerA = partner === "Maria"
      const isPartnerB = partner === "Pedro"
      
      const newA = isPartnerA ? true : prev.monthlyReview.partnerAConfirmed
      const newB = isPartnerB ? true : prev.monthlyReview.partnerBConfirmed

      let newStreak = prev.monthlyReview.streak
      let newStep = prev.monthlyReview.step

      // If both confirmed, complete review and increase streak!
      if (newA && newB) {
        newStreak += 1
        newStep = 4 // Completed step
      }

      return {
        ...prev,
        monthlyReview: {
          ...prev.monthlyReview,
          partnerAConfirmed: newA,
          partnerBConfirmed: newB,
          streak: newStreak,
          step: newStep,
        },
      }
    })
  }

  const resetReview = () => {
    setState((prev) => ({
      ...prev,
      monthlyReview: {
        step: 1,
        partnerAConfirmed: false,
        partnerBConfirmed: false,
        reflections: {
          question1: "",
          question2: "",
          question3: "",
        },
        streak: prev.monthlyReview.streak,
      },
    }))
  }

  // Calculate Metrics & Avatar State
  // Weighted state machine logic:
  // - emergencyFundMonths: 30% weight
  // - budgetAdherence: 30% weight
  // - goalVelocity: 20% weight
  // - engagement14d: 20% weight
  const getAvatarCalculatedState = (): AvatarState => {
    // 1. Calculate Emergency Fund Coverage
    // Total emergency fund goal target is R$108,000, currently saved R$17,000.
    // Monthly fixed expenses = rent + utility + food, etc. Say around R$6,000 base.
    // Let's compute actual months:
    const efGoal = state.goals.find((g) => g.type === "EMERGENCY_FUND")
    const efSaved = efGoal ? efGoal.currentAmount : 17000
    const fixedExpensesTotal = state.transactions
      .filter((t) => t.category === "Fixed")
      .reduce((sum, t) => sum + t.amount, 0)
    
    // Fallback if no fixed items logged yet
    const estimatedFixedExpenses = fixedExpensesTotal > 0 ? fixedExpensesTotal : 5400
    const emergencyFundMonths = efSaved / estimatedFixedExpenses

    // 2. Budget adherence: % of categories on target.
    // Let's set budgets: Fixed R$9000, Food R$2500, Lifestyle R$2000, allowance R$2000.
    // Check spent vs budget for each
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
      spent[t.category] += t.amount
    })

    let adherentCategories = 0
    const categories: Array<keyof typeof budgets> = ["Fixed", "Food", "Lifestyle", "Each", "Investment"]
    
    categories.forEach((cat) => {
      if (spent[cat] <= budgets[cat]) {
        adherentCategories++
      }
    })
    const budgetAdherence = adherentCategories / categories.length

    // 3. Goal Contribution Velocity: slider + base vs target.
    const hdGoal = state.goals.find((g) => g.type === "HOME_DOWN_PAYMENT")
    const velocityFactor = hdGoal 
      ? (hdGoal.monthlyContribution + hdGoal.extraContribution) / 3000 // normalized velocity, target R$3k
      : 0.8
    const goalVelocity = Math.min(velocityFactor, 1.0)

    // 4. Engagement: both partners active
    const engagement14d = state.isPartnerOnline ? 1.0 : 0.6

    // Put together metrics object
    const metrics: UserMetrics = {
      emergencyFundMonths,
      budgetAdherence,
      goalVelocity,
      engagement14d,
    }

    // Determine state
    // Let's implement the state machine score helper
    const efScore = Math.min(Math.max(emergencyFundMonths / 6, 0), 1.0)
    const baScore = Math.min(Math.max(budgetAdherence, 0), 1.0)
    const gvScore = Math.min(Math.max(goalVelocity, 0), 1.0)
    const engScore = Math.min(Math.max(engagement14d, 0), 1.0)

    const score = (
      efScore * 0.3 +
      baScore * 0.3 +
      gvScore * 0.2 +
      engScore * 0.2
    )

    // Apply basic state ranges
    let rawState: AvatarState = "stable"
    if (score >= 0.8) rawState = "thriving"
    else if (score >= 0.6) rawState = "stable"
    else if (score >= 0.45) rawState = "recovering"
    else if (score >= 0.3) rawState = "stressed"
    else rawState = "incomplete"

    // If review is currently waiting for a partner's confirmation
    if (state.monthlyReview.step === 3 && (state.monthlyReview.partnerAConfirmed !== state.monthlyReview.partnerBConfirmed)) {
      return "waiting"
    }

    // If both confirmed, let's celebrate!
    if (state.monthlyReview.step === 4) {
      return "celebrating"
    }

    return rawState
  }

  return {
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
    avatarState: getAvatarCalculatedState(),
  }
}

"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Home as HomeIcon, 
  PiggyBank, 
  Goal, 
  CalendarCheck, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Lock, 
  Check, 
  Info,
  Smartphone,
  TrendingUp,
  Heart,
  User,
  Zap,
  Flame,
  AlertCircle
} from "lucide-react"
import { ConfettiPop } from "@fincouple/ui"

interface Slide {
  id: string
  title: string
  icon: React.ComponentType<any>
  whatItDoes: string
  motivation: string
  details: string[]
}

const slides: Slide[] = [
  {
    id: "home",
    title: "1. Shared Dashboard & Avatar (Home)",
    icon: HomeIcon,
    whatItDoes: "Centraliza o progresso do casal em um único painel e introduz o Avatar Financeiro Co-propriedade ('Finny'). O Finny reflete em tempo real a saúde das finanças por meio de expressões (feliz, estável, estressado), roupas desbloqueadas e do crescimento de seu pet/planta companheiro.",
    motivation: "Reduz o atrito conjugal ao substituir conversas tensas ('Precisamos falar sobre seus gastos') por uma linguagem compartilhada ('O Finny está estressado'). Inspirado em SushApp e POU, estimula a responsabilidade conjunta sem usar notas ou pontuações punitivas que causam ansiedade.",
    details: [
      "Avatar vivo que responde à Reserva de Emergência, Aderência ao Orçamento e Velocidade de Economia.",
      "Banner de 'Próxima Ação' sugerida pelo sistema de forma contextualizada.",
      "Indicador de presença em tempo real para saber quando o parceiro está ativo."
    ]
  },
  {
    id: "budget",
    title: "2. Budget Tracker (Orçamento)",
    icon: PiggyBank,
    whatItDoes: "Acompanhamento de orçamento categorizado em: Fixas, Alimentação, Estilo de Vida, Investimento e a categoria especial 'Cada Um' (mesada pessoal privada). O orçamento exibe os investimentos no topo para incentivar poupar antes de gastar.",
    motivation: "Adota a metodologia 'Pague-se Primeiro' e resolve o maior atrito de confiança: a privacidade individual. A mesada 'Cada Um' oculta os detalhes das compras pessoais do parceiro, eliminando a vigilância mútua sobre pequenos luxos, enquanto mantém o controle do orçamento geral.",
    details: [
      "Categorias prioritárias (Investimentos/Reserva) no topo da tela.",
      "Mesada 'Cada Um' com privacidade: parceiro vê apenas o total gasto, não a lista de itens.",
      "Detecção automática de despesas duplicadas lançadas pelos dois parceiros."
    ]
  },
  {
    id: "goals",
    title: "3. Goal Tracker & Simulator (Metas)",
    icon: Goal,
    whatItDoes: "Gerencia as metas financeiras do casal (Reserva de Emergência, Casa Própria, Viagem) exibindo o progresso e uma data estimada de conclusão. Inclui um simulador onde o casal arrasta um slider para ver imediatamente o impacto de economias extras.",
    motivation: "Inspirado no Duolingo, celebra pequenas vitórias gerando animações e evoluções de avatar em marcos de 25%, 50%, 75% e 100%. O simulador de cenários engaja o parceiro mais passivo ao mostrar visualmente como pequenas economias reduzem anos de espera pelo sonho da casa própria.",
    details: [
      "Projeção automática da data de entrega baseada na velocidade de poupança.",
      "Simulador interativo 'E se economizarmos R$ 500 a mais/mês?' com impacto imediato.",
      "Desbloqueio de acessórios/cenários para o Avatar a cada marco alcançado."
    ]
  },
  {
    id: "review",
    title: "4. Monthly Review (Ritual Mensal)",
    icon: CalendarCheck,
    whatItDoes: "Um assistente passo a passo (Wizard) conjunto de 20 minutos iniciado no fim de cada mês. Reúne o resumo financeiro, oferece 3 perguntas reflexivas rotativas não financeiras e permite o ajuste consensual dos tetos para o mês seguinte.",
    motivation: "Substitui a ansiedade de planilhas por um ritual leve e aguardado (geralmente associado a um jantar especial do casal). A liderança da reunião rotaciona mensalmente (Maria nos meses pares, Pedro nos ímpares) para neutralizar a governança assimétrica.",
    details: [
      "Fluxo gamificado com perguntas reflexivas (ex: 'Qual gasto te trouxe mais felicidade este mês?').",
      "Confirmação dupla necessária para fechar o ciclo e avançar o 'Streak' (consequência).",
      "Suporte a preenchimento assíncrono (parceiro tem 24h para validar o envio do outro)."
    ]
  },
  {
    id: "impulse",
    title: "5. Impulse Control (Controle de Impulso)",
    icon: Clock,
    whatItDoes: "Para compras acima de um teto configurável (ex: R$ 300), o app inicia um cronômetro de resfriamento de 48 horas. Se o casal decidir desistir da compra ao fim desse prazo, o valor é adicionado ao contador acumulado de 'Economia de Impulso'.",
    motivation: "Baseado em psicologia comportamental, insere uma barreira de fricção deliberada entre o impulso de compra e o pagamento. Ao gamificar a desistência (contador de Economia de Impulso), transforma um sacrifício (não comprar) em uma vitória visível e celebrável no dashboard.",
    details: [
      "Threshold configurável (padrão de R$ 300) para acionar a trava de impulso.",
      "Gaveta de compras pendentes com contagem regressiva em tempo real.",
      "Gamificação positiva: comemoração e aumento de pontuação do avatar ao economizar."
    ]
  }
]

export default function PresentationPage() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [extraContribution, setExtraContribution] = useState(500)
  const [impulseSavings, setImpulseSavings] = useState(1200)
  const [showImpulseSuccess, setShowImpulseSuccess] = useState(false)
  const [confettiActive, setConfettiActive] = useState(false)
  const [activeStep, setActiveStep] = useState(1)

  const slide = slides[currentSlideIndex]

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length)
  }

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  // Goal calculation simulator
  const targetAmount = 100000
  const savedAmount = 17000
  const baseMonthly = 2000
  const remaining = targetAmount - savedAmount
  const currentMonthlyTotal = baseMonthly + extraContribution
  const monthsRemaining = Math.ceil(remaining / currentMonthlyTotal)

  const triggerConfetti = () => {
    setConfettiActive(true)
    setTimeout(() => setConfettiActive(false), 500)
  }

  const handleCancelImpulse = () => {
    setImpulseSavings(prev => prev + 350)
    setShowImpulseSuccess(true)
    triggerConfetti()
    setTimeout(() => {
      setShowImpulseSuccess(false)
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col relative overflow-hidden">
      {/* Confetti Trigger */}
      <ConfettiPop active={confettiActive} />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <Link href="/" className="w-10 h-10 rounded-xl bg-[#7C3AED] flex items-center justify-center text-white font-black text-lg shadow-lg shadow-violet-600/30">
            FC
          </Link>
          <div>
            <h1 className="text-lg font-black font-display tracking-tight text-white leading-tight">FinCouple</h1>
            <span className="text-[10px] text-violet-400 font-bold uppercase tracking-wider">Apresentação do Produto</span>
          </div>
        </div>
        <Link href="/dashboard" className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold font-display transition-colors border border-slate-700 text-slate-200">
          <ArrowLeft className="w-3.5 h-3.5" />
          Voltar ao App
        </Link>
      </header>

      {/* Main Grid Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 items-center justify-center z-10">
        
        {/* Left Half: Slide Description */}
        <div className="flex-1 flex flex-col justify-between h-full space-y-6 w-full lg:max-w-xl">
          
          <div className="space-y-4">
            {/* Header Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-bold font-display">
              <Smartphone className="w-3.5 h-3.5" />
              Foco em Visualização Mobile PWA
            </div>

            {/* Slide Title */}
            <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight text-white mt-2">
              {slide.title}
            </h2>

            {/* Carousel dots indicators */}
            <div className="flex gap-1.5 py-1">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlideIndex 
                      ? "w-8 bg-[#7C3AED]" 
                      : "w-2 bg-slate-700 hover:bg-slate-600"
                  }`}
                  aria-label={`Ir para slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Animating Slide text content */}
          <div className="bg-slate-800/40 border border-slate-800/80 rounded-3xl p-6 space-y-5 backdrop-blur-sm shadow-xl min-h-[320px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Description 1: O Que Faz */}
                <div className="space-y-1.5">
                  <h3 className="text-xs font-black uppercase text-violet-400 font-display flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    O que esta tela faz?
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    {slide.whatItDoes}
                  </p>
                </div>

                {/* Description 2: Motivation */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                  <h3 className="text-xs font-black uppercase text-amber-500 font-display flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 fill-amber-500/20" />
                    Motivação Comportamental
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    {slide.motivation}
                  </p>
                </div>

                {/* Details list */}
                <div className="pt-2">
                  <h3 className="text-[11px] font-bold uppercase text-slate-400 font-display mb-1.5">Destaques do MVP:</h3>
                  <ul className="space-y-1 text-xs text-slate-400 font-sans list-disc list-inside">
                    {slide.details.map((detail, dIdx) => (
                      <li key={dIdx} className="leading-relaxed">{detail}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons inside the Description block */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800/60 mt-auto">
              <button 
                onClick={handlePrev}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>
              <span className="text-xs font-display text-slate-500 font-bold">
                {currentSlideIndex + 1} de {slides.length}
              </span>
              <button 
                onClick={handleNext}
                className="flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] hover:text-violet-400 transition-colors"
              >
                Próximo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Right Half: Simulated Phone Viewport */}
        <div className="w-full max-w-[340px] flex-shrink-0 flex flex-col items-center justify-center relative py-4">
          
          {/* External Phone Frame wrapper */}
          <div className="w-[320px] h-[640px] bg-slate-950 rounded-[48px] border-[10px] border-slate-800 shadow-2xl relative flex flex-col overflow-hidden ring-4 ring-[#7C3AED]/20">
            
            {/* Camera notch cutout */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-slate-800 rounded-b-2xl z-50 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-slate-950 border border-slate-900" />
            </div>

            {/* Mobile Header status bar */}
            <div className="bg-slate-950 px-6 pt-3 pb-1 flex justify-between items-center text-[10px] font-sans font-bold text-slate-400 z-40 select-none">
              <span>09:41</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-2 rounded bg-slate-400 relative">
                  <span className="absolute top-0.5 right-[-2px] w-0.5 h-1 bg-slate-400 rounded-r-sm" />
                </span>
                <span className="text-[8px] bg-violet-600/30 px-1 py-0.5 rounded text-violet-400 font-bold border border-violet-500/20">5G</span>
              </div>
            </div>

            {/* Simulated App screen container */}
            <div className="flex-1 bg-slate-900 flex flex-col relative text-slate-100 overflow-y-auto">
              
              {/* App Inner Header bar */}
              <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-lg bg-[#7C3AED] flex items-center justify-center text-white font-black text-xs shadow-sm">FC</div>
                  <span className="font-black text-xs font-display tracking-tight text-white leading-none">FinCouple</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-semibold text-slate-400 font-sans uppercase">Pedro Ativo</span>
                </div>
              </div>

              {/* Simulated Screen Content - Dynamic based on Slide */}
              <div className="flex-1 p-3 flex flex-col space-y-4">
                
                {/* 1. MOCKUP: HOME VIEW */}
                {slide.id === "home" && (
                  <div className="space-y-4 flex-1 flex flex-col animate-fade-in justify-between">
                    
                    {/* Living Avatar Box */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center space-y-3 relative shadow-inner">
                      {/* Avatar Render */}
                      <div className="w-28 h-28 relative flex items-center justify-center">
                        {/* Simulated SVG character */}
                        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_12px_rgba(124,58,237,0.3)] animate-pulse">
                          {/* Face Base */}
                          <circle cx="50" cy="50" r="35" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.5" />
                          {/* Crown/Outfit Tier Indicator */}
                          <path d="M 30,22 L 50,10 L 70,22 L 62,30 L 38,30 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
                          {/* Glowing Eyes */}
                          <circle cx="40" cy="48" r="4.5" fill="#1E1B4B" />
                          <circle cx="60" cy="48" r="4.5" fill="#1E1B4B" />
                          <circle cx="39" cy="46" r="1.5" fill="white" />
                          <circle cx="59" cy="46" r="1.5" fill="white" />
                          {/* Cheerful Mouth */}
                          <path d="M 40,62 Q 50,72 60,62" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
                          {/* Companion Plant in background */}
                          <path d="M 78,55 Q 86,40 82,32 Q 74,40 78,55" fill="#34D399" stroke="#059669" strokeWidth="1" />
                        </svg>
                        <span className="absolute bottom-1 right-2 bg-indigo-600 text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-indigo-400/30">Tier 3</span>
                      </div>

                      <div className="text-center">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Avatar Financeiro</span>
                        <h4 className="font-black text-sm font-display text-white mt-0.5">Finny Fernandes</h4>
                        <p className="text-[9px] text-[#A78BFA] mt-1 font-semibold flex items-center justify-center gap-1">
                          <Flame className="w-3 h-3 fill-amber-500 text-amber-500" />
                          Humor: Próspero & Saudável!
                        </p>
                      </div>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-2 gap-2 text-left">
                      <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <span className="text-[9px] text-slate-400 font-semibold leading-tight">Fundo Reserva</span>
                        <span className="text-sm font-bold text-[#7C3AED] font-display mt-1">43%</span>
                        <div className="w-full bg-slate-800 h-1 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-[#7C3AED] h-full" style={{ width: "43%" }} />
                        </div>
                      </div>
                      <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <span className="text-[9px] text-slate-400 font-semibold leading-tight">Aderência DRE</span>
                        <span className="text-sm font-bold text-emerald-500 font-display mt-1">80%</span>
                        <div className="w-full bg-slate-800 h-1 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-emerald-500 h-full" style={{ width: "80%" }} />
                        </div>
                      </div>
                    </div>

                    {/* Next Action Banner */}
                    <div className="bg-violet-950/40 border border-violet-800/40 rounded-xl p-3 flex gap-2 items-start text-left text-violet-300">
                      <Info className="w-4 h-4 flex-shrink-0 text-violet-400 mt-0.5" />
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-wider block leading-none mb-0.5 text-violet-400">Ação Sugerida</span>
                        <p className="text-[10px] leading-tight opacity-90">Meta de reserva em 43%. Adicione R$200 no simulador para acelerar em 2 meses!</p>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. MOCKUP: BUDGET TRACKER */}
                {slide.id === "budget" && (
                  <div className="space-y-3 flex-1 flex flex-col animate-fade-in justify-between">
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-left">
                        <div>
                          <h4 className="font-bold text-xs font-display">Limites de Categoria</h4>
                          <p className="text-[9px] text-slate-400 leading-none">Pague-se primeiro: Poupança no topo</p>
                        </div>
                        <span className="text-[10px] text-violet-400 font-semibold">Total: R$18k</span>
                      </div>

                      {/* 1. Investimento (Priority Top) */}
                      <div className="bg-slate-950/85 p-2 rounded-xl border border-violet-950">
                        <div className="flex justify-between text-[10px] font-semibold mb-1">
                          <span className="text-violet-400 flex items-center gap-1 font-display">
                            <Zap className="w-3 h-3 text-[#D97706] fill-amber-500" />
                            Investimento (Top)
                          </span>
                          <span className="text-slate-200">R$2.500 / R$2.500</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#7C3AED] h-full" style={{ width: "100%" }} />
                        </div>
                      </div>

                      {/* 2. Despesas Fixas */}
                      <div className="bg-slate-950/85 p-2 rounded-xl border border-slate-800">
                        <div className="flex justify-between text-[10px] font-semibold mb-1">
                          <span className="text-slate-300">Moradia & Contratos</span>
                          <span className="text-slate-200">R$6.600 / R$6.600</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#D97706] h-full" style={{ width: "100%" }} />
                        </div>
                      </div>

                      {/* 3. Alimentação */}
                      <div className="bg-slate-950/85 p-2 rounded-xl border border-slate-800">
                        <div className="flex justify-between text-[10px] font-semibold mb-1">
                          <span className="text-slate-300">Alimentação & Feira</span>
                          <span className="text-slate-200">R$1.200 / R$2.500</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full" style={{ width: "48%" }} />
                        </div>
                      </div>

                      {/* 4. Cada Um (Privacy boundary) */}
                      <div className="bg-violet-950/20 p-2.5 rounded-xl border border-violet-900/30 text-left relative overflow-hidden">
                        <div className="flex justify-between text-[10px] font-bold mb-1.5">
                          <span className="text-[#A78BFA] flex items-center gap-1">
                            <Lock className="w-3 h-3 text-[#A78BFA]" />
                            Gastos Pessoais (Maria / Pedro)
                          </span>
                          <span className="text-violet-400 font-display">Limite R$1.000/cada</span>
                        </div>
                        
                        <div className="bg-slate-950/70 p-2 rounded-lg text-[9px] text-slate-400 leading-snug border border-slate-800 flex gap-2 items-center">
                          <div className="w-7 h-7 rounded-full bg-violet-600/20 text-[#7C3AED] flex items-center justify-center flex-shrink-0">
                            <Lock className="w-3.5 h-3.5" />
                          </div>
                          <p>Os itens e compras individuais de cada um são privados! O app exibe apenas o valor acumulado.</p>
                        </div>
                      </div>
                    </div>

                    <div className="text-[9px] text-slate-500 leading-tight border-t border-slate-800/80 pt-2 flex gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                      <span>Lançamentos mostram quem registrou a compra para transparência mútua.</span>
                    </div>

                  </div>
                )}

                {/* 3. MOCKUP: GOAL TRACKER & SIMULATOR */}
                {slide.id === "goals" && (
                  <div className="space-y-4 flex-1 flex flex-col animate-fade-in justify-between">
                    
                    {/* Goal Card */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-left space-y-2.5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs font-display">Meta: Casa Própria</h4>
                        <span className="text-[10px] bg-amber-500/10 text-amber-500 font-bold px-1.5 py-0.5 rounded border border-amber-500/20">Fase 2</span>
                      </div>

                      <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400">Acumulado:</span>
                        <strong className="text-slate-200">R$17.000 / R$100.000</strong>
                      </div>

                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#D97706] h-full" style={{ width: "17%" }} />
                      </div>

                      <div className="flex justify-between items-center text-[10px] border-t border-slate-800/60 pt-2">
                        <span className="text-slate-400">Tempo estimado:</span>
                        <span className="font-bold text-amber-500 font-display flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {monthsRemaining} meses
                        </span>
                      </div>
                    </div>

                    {/* Interactive Simulator Slider */}
                    <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 text-left space-y-3 shadow-inner">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider font-display">Simulador Dinâmico</span>
                        <span className="text-xs font-bold text-[#D97706]">+ R$ {extraContribution} /mês</span>
                      </div>
                      
                      <input 
                        type="range"
                        min="0"
                        max="2000"
                        step="100"
                        value={extraContribution}
                        onChange={(e) => setExtraContribution(Number(e.target.value))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#D97706]"
                      />

                      <div className="bg-violet-950/30 p-2.5 rounded-xl text-[9px] border border-violet-900/30 leading-snug text-violet-300">
                        <p className="font-bold text-violet-400 mb-0.5">Impacto no Sonho:</p>
                        Se economizarem <strong className="text-[#D97706]">R$ {extraContribution}/mês</strong> a mais, vocês eliminam <strong className="text-white">{(42 - monthsRemaining) > 0 ? (42 - monthsRemaining) : 0} meses</strong> de espera da entrada do imóvel!
                      </div>
                    </div>

                  </div>
                )}

                {/* 4. MOCKUP: MONTHLY REVIEW */}
                {slide.id === "review" && (
                  <div className="space-y-3 flex-1 flex flex-col animate-fade-in justify-between">
                    
                    {/* Stepper Wizard Indicator */}
                    <div className="flex justify-between items-center px-2">
                      {[1, 2, 3].map((step) => (
                        <div key={step} className="flex items-center">
                          <button 
                            onClick={() => setActiveStep(step)}
                            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                              step === activeStep 
                                ? "bg-[#7C3AED] text-white ring-2 ring-violet-500/30" 
                                : step < activeStep 
                                ? "bg-emerald-500 text-white" 
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            {step < activeStep ? <Check className="w-3 h-3" /> : step}
                          </button>
                          {step < 3 && <div className={`w-14 h-0.5 ${step < activeStep ? "bg-emerald-500" : "bg-slate-800"}`} />}
                        </div>
                      ))}
                    </div>

                    {/* Step Content */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-left space-y-3 shadow-sm min-h-[170px] flex flex-col justify-between">
                      {activeStep === 1 && (
                        <div className="space-y-2 animate-fade-in">
                          <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400">Passo 1: Resumo do Mês</span>
                          <h4 className="text-xs font-bold text-white font-display">Como foram suas finanças?</h4>
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-[8px] text-slate-400 block">Receitas</span>
                              <span className="text-[11px] font-bold text-emerald-500">R$ 18.000</span>
                            </div>
                            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                              <span className="text-[8px] text-slate-400 block">Despesas</span>
                              <span className="text-[11px] font-bold text-red-400">R$ 12.800</span>
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-300 leading-snug">Superávit de <strong>R$ 5.200</strong>! Vocês atingiram a meta proposta.</p>
                        </div>
                      )}

                      {activeStep === 2 && (
                        <div className="space-y-2 animate-fade-in">
                          <span className="text-[8px] font-bold uppercase tracking-wider text-[#A78BFA]">Passo 2: Reflexão do Casal</span>
                          <h4 className="text-xs font-bold text-white font-display leading-tight">Pergunta reflexiva do mês:</h4>
                          <div className="bg-slate-900/90 p-2.5 rounded-xl border border-violet-950/50 text-[10px] italic text-[#C4B5FD] leading-snug">
                            "Qual foi a decisão de compra ou lazer este mês que mais gerou felicidade compartilhada para vocês?"
                          </div>
                          <input 
                            type="text" 
                            placeholder="Toque para digitar a resposta conjunta..." 
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-[10px] text-slate-300 focus:outline-none focus:border-[#7C3AED]"
                            disabled
                          />
                        </div>
                      )}

                      {activeStep === 3 && (
                        <div className="space-y-2 animate-fade-in">
                          <span className="text-[8px] font-bold uppercase tracking-wider text-amber-500">Passo 3: Assinatura & Streak</span>
                          <h4 className="text-xs font-bold text-white font-display">Confirmar ritual mensal</h4>
                          
                          <div className="space-y-1.5 pt-1">
                            <div className="flex items-center gap-1.5 text-[10px]">
                              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center"><Check className="w-2.5 h-2.5" /></div>
                              <span className="text-slate-300">Maria: <strong>Confirmado</strong></span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px]">
                              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center"><Check className="w-2.5 h-2.5" /></div>
                              <span className="text-slate-300">Pedro: <strong>Confirmado</strong></span>
                            </div>
                          </div>

                          <div className="mt-2 p-1.5 rounded-lg bg-amber-500/10 text-[9px] text-amber-400 font-bold border border-amber-500/20 text-center flex items-center justify-center gap-1">
                            <Flame className="w-3.5 h-3.5 fill-amber-500" />
                            Vocês estenderam o streak para 6 meses! 🔥
                          </div>
                        </div>
                      )}

                      <button 
                        onClick={() => setActiveStep(prev => prev < 3 ? prev + 1 : 1)}
                        className="w-full py-2 px-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[10px] font-bold font-display shadow-md shadow-violet-600/20 mt-2 text-center"
                      >
                        {activeStep === 3 ? "Reiniciar Simulação" : "Avançar Etapa"}
                      </button>
                    </div>

                  </div>
                )}

                {/* 5. MOCKUP: IMPULSE CONTROL */}
                {slide.id === "impulse" && (
                  <div className="space-y-3 flex-1 flex flex-col animate-fade-in justify-between">
                    
                    {/* Header counter */}
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-left flex justify-between items-center">
                      <div>
                        <span className="text-[8px] text-slate-400 block font-bold leading-none mb-0.5">Economias de Impulso</span>
                        <span className="text-sm font-black text-violet-400 font-display">R$ {impulseSavings}</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-violet-400" />
                    </div>

                    {/* Pending impulse item shelf */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-left">
                        <span className="text-[10px] font-bold text-slate-400 font-display">Gaveta de Resfriamento (48h)</span>
                        <span className="text-[9px] bg-rose-500/10 text-rose-500 font-semibold px-1 rounded">1 Compra</span>
                      </div>

                      {/* Item card */}
                      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 text-left space-y-2 relative shadow-md">
                        
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-bold text-white">Tênis de Corrida</h4>
                            <span className="text-[10px] text-rose-400 font-semibold">R$ 350,00</span>
                          </div>
                          <span className="text-[9px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-full font-mono flex items-center gap-1 font-bold">
                            <Clock className="w-3 h-3 text-[#D97706]" />
                            23h 48m
                          </span>
                        </div>

                        <p className="text-[9px] text-slate-400 leading-snug">
                          Aguardando o fim da regra de 48 horas para reduzir o comportamento compulsivo e restabelecer o racional.
                        </p>

                        {/* Interactive cancellation triggers confetti */}
                        <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-slate-900">
                          <button 
                            onClick={() => alert("Simulação: Compra autorizada consumiria R$ 350 do orçamento de Estilo de Vida.")}
                            className="py-1 rounded bg-slate-800 hover:bg-slate-700 text-white text-[8px] font-bold text-center"
                          >
                            Comprar
                          </button>
                          <button 
                            onClick={handleCancelImpulse}
                            className="py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[8px] font-bold text-center shadow shadow-emerald-700/20"
                          >
                            Poupar R$ 350!
                          </button>
                        </div>

                      </div>
                    </div>

                    {/* Success prompt */}
                    <div className="h-12 flex items-center justify-center">
                      <AnimatePresence>
                        {showImpulseSuccess && (
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 rounded-xl p-2 text-[9px] font-bold leading-tight text-center"
                          >
                            🎉 Fantástico! R$ 350 salvos e adicionados à economia!
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>
                )}

              </div>

              {/* Mobile Bottom navigation indicator bar */}
              <div className="bg-slate-950 border-t border-slate-800 px-4 py-2.5 flex justify-around items-center select-none z-30">
                <div className={`flex flex-col items-center gap-0.5 text-xs ${slide.id === "home" ? "text-[#7C3AED]" : "text-slate-500"}`}>
                  <HomeIcon className="w-4 h-4" />
                  <span className="text-[8px]">Home</span>
                </div>
                <div className={`flex flex-col items-center gap-0.5 text-xs ${slide.id === "budget" ? "text-[#7C3AED]" : "text-slate-500"}`}>
                  <PiggyBank className="w-4 h-4" />
                  <span className="text-[8px]">Budget</span>
                </div>
                <div className={`flex flex-col items-center gap-0.5 text-xs ${slide.id === "goals" ? "text-[#7C3AED]" : "text-slate-500"}`}>
                  <Goal className="w-4 h-4" />
                  <span className="text-[8px]">Goals</span>
                </div>
                <div className={`flex flex-col items-center gap-0.5 text-xs ${slide.id === "review" ? "text-[#7C3AED]" : "text-slate-500"}`}>
                  <CalendarCheck className="w-4 h-4" />
                  <span className="text-[8px]">Review</span>
                </div>
                <div className={`flex flex-col items-center gap-0.5 text-xs ${slide.id === "impulse" ? "text-[#7C3AED]" : "text-slate-500"}`}>
                  <Clock className="w-4 h-4" />
                  <span className="text-[8px]">Impulse</span>
                </div>
              </div>

              {/* iPhone home indicator line */}
              <div className="bg-slate-950 pb-1 flex justify-center z-30">
                <div className="w-24 h-1 bg-slate-700 rounded-full" />
              </div>

            </div>

          </div>

          <span className="text-slate-500 text-[10px] mt-2.5 flex items-center gap-1 font-mono">
            <Smartphone className="w-3.5 h-3.5" />
            Clique nas abas do mockup ou use os botões ao lado
          </span>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/70 p-4 text-center text-xs text-slate-500 z-10 font-sans">
        <p>FinCouple app — Trabalho de Graduação UFPE/CIn. Análise baseada no diagnóstico do Casal Fernandes.</p>
      </footer>
    </div>
  )
}

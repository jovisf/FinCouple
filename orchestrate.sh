#!/bin/bash
# ==============================================================================
# FinCouple Development Orchestration Script
# Coordinates agent personas and tasks using agy and gemini CLI tools.
# Reference: https://ai.google.dev/
# ==============================================================================

# Exit immediately if a command exits with a non-zero status
set -e

# Styling colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Print Header
echo -e "${PURPLE}======================================================================${NC}"
echo -e "${PURPLE}                 FinCouple PWA Orchestrator CLI                       ${NC}"
echo -e "${PURPLE}======================================================================${NC}"
echo -e "This script orchestrates the generation of the FinCouple monorepo using"
echo -e "predefined developer personas and task-specific Gemini models."
echo ""

# Verify CLI tools
echo -e "${BLUE}[*] Checking CLI tools availability...${NC}"
if command -v agy >/dev/null 2>&1; then
    CLI_TOOL="agy"
    echo -e "    Using CLI: ${GREEN}agy${NC}"
elif command -v gemini >/dev/null 2>&1; then
    CLI_TOOL="gemini"
    echo -e "    Using CLI: ${GREEN}gemini${NC}"
else
    echo -e "${RED}[!] Error: Neither agy nor gemini CLI tools were found in your PATH.${NC}"
    echo -e "    Please install the CLI tools or add them to your environment."
    exit 1
fi

# Function to display task header
function log_phase() {
    local phase_num=$1
    local phase_name=$2
    local persona=$3
    local model=$4
    echo ""
    echo -e "${CYAN}----------------------------------------------------------------------${NC}"
    echo -e "${CYAN}PHASE $phase_num: $phase_name${NC}"
    echo -e "  Persona:  ${YELLOW}$persona${NC}"
    echo -e "  Model:    ${GREEN}$model${NC}"
    echo -e "${CYAN}----------------------------------------------------------------------${NC}"
}

# Function to execute a prompt non-interactively using the chosen CLI
function execute_task() {
    local model=$1
    local prompt=$2
    local target_desc=$3

    echo -e "${BLUE}[*] Executing Task: $target_desc...${NC}"
    if [ "$CLI_TOOL" = "agy" ]; then
        # Use agy syntax
        agy --model "$model" --print "$prompt"
    else
        # Use gemini syntax
        gemini --model "$model" --prompt "$prompt" --approval-mode auto_edit
    fi
    echo -e "${GREEN}[+] Task Complete!${NC}"
}

# Ask user for confirmation
read -p "Do you want to start the orchestration process? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${RED}Orchestration cancelled by user.${NC}"
    exit 0
fi

# ==============================================================================
# PHASE 1: Scaffolding and Monorepo Setup
# ==============================================================================
log_phase "1" "Monorepo Foundation Setup" "Lead Architect" "Gemini 3.1 Pro (High)"
execute_task "Gemini 3.1 Pro (High)" \
"Create a Turborepo monorepo workspace for FinCouple at /home/joaovictor/Documents/contab/.
Structure requirements:
- apps/web: Next.js 16 App Router PWA shell.
- apps/api: NestJS API backend shell.
- packages/ui: Shared Component Library (with Tailwind config template).
- packages/avatar: Custom Canvas compositor and state machine types.
- packages/types: Shared contracts and validation schemas (Zod).
- scripts/asset-gen: Empty script directory for Gemini offline asset pipe.
Generate root package.json, pnpm-workspace.yaml, turbo.json, and tsconfig base files." \
"Scaffold Turborepo monorepo structural config files"

# Create logs directory for concurrent execution output
mkdir -p logs

# ==============================================================================
# PHASES 2, 3, 4, 5: Parallel Execution
# ==============================================================================
echo ""
echo -e "${PURPLE}======================================================================${NC}"
echo -e "${PURPLE}         Starting Concurrent Execution (Phases 2, 3, 4, and 5)         ${NC}"
echo -e "${PURPLE}======================================================================${NC}"

# Define output log files
LOG_PHASE2="logs/phase2.log"
LOG_PHASE3="logs/phase3.log"
LOG_PHASE4="logs/phase4.log"
LOG_PHASE5="logs/phase5.log"

# Launch Phase 2
log_phase "2" "Database Schema & API Design" "Backend Engineer" "Gemini 3.1 Pro (High)"
(
    execute_task "Gemini 3.1 Pro (High)" \
    "In the apps/api folder (NestJS API backend), initialize Prisma ORM.
Create schema.prisma targeting PostgreSQL with models for:
- User (id, email, name, avatarName, skinTone, role: PARTNER_A/PARTNER_B, coupleId)
- Couple (id, shareableCode, inviteExpiresAt)
- BudgetEntry (id, category: FIXED/FOOD/LIFESTYLE/EACH/INVESTMENT, amount, merchant, loggedByUserId, date, isPrivate, coupleId)
- SavingsGoal (id, type: EMERGENCY_FUND/HOME_DOWN_PAYMENT/DEBT_PAYOFF/CUSTOM, targetAmount, currentAmount, projectedCompletionDate, monthlyContribution, coupleId)
- MonthlyReview (id, month, year, partnerACompleted, partnerBCompleted, reflectionsJson, coupleId)
- ImpulsePause (id, amount, merchant, status: PENDING/CANCELLED/CONFIRMED, expiresAt, coupleId)
Generate Prisma client and NestJS boilerplate modules for User and Budget." \
    "Database Schema & Prisma model generation"
) > "$LOG_PHASE2" 2>&1 &
PID_PHASE2=$!
echo -e "  -> ${GREEN}Launched Phase 2 in the background (PID: $PID_PHASE2). Log: $LOG_PHASE2${NC}"

# Launch Phase 3 with cheap model
log_phase "3" "Asset Generation Pipeline Script" "DevOps & Asset Engineer" "Gemini 3.5 Flash (Low)"
(
    execute_task "Gemini 3.5 Flash (Low)" \
    "Write a TypeScript pipeline script in scripts/asset-gen/generate.ts.
Requirements:
- Parse scripts/asset-gen/prompts.json containing asset generation guidelines.
- Use the @google/generative-ai SDK to call the Imagen/Gemini image generation pipeline.
- Implement retry logic with exponential backoff on HTTP rate limit errors.
- Ensure a maximum rate of 2 requests/second.
- Output assets in matching subdirectories: assets/base, assets/outfit, assets/expression, assets/environment, assets/companion.
- Generate assets/manifest.json mapping each asset state combination to its path." \
    "Offline asset-gen pipeline generation"
) > "$LOG_PHASE3" 2>&1 &
PID_PHASE3=$!
echo -e "  -> ${GREEN}Launched Phase 3 in the background (PID: $PID_PHASE3). Log: $LOG_PHASE3${NC}"

# Launch Phase 4
log_phase "4" "Design System and UI Library" "Frontend UI Engineer" "Gemini 3.5 Flash (High)"
(
    execute_task "Gemini 3.5 Flash (High)" \
    "In packages/ui, set up the shared design components.
Requirements:
- Install Tailwind CSS config mapping color variables: Deep Violet (#7C3AED), Warm Amber (#D97706), and Slate tones.
- Configure Nunito display font and Inter body font.
- Create shadcn/ui components: Card, Button, Input, Modal, and Slider.
- Integrate Framer Motion with preset animations: Confetti pop on completion, spring physics bounce for alerts, and slide-overs." \
    "Implement Tailwind CSS and shadcn component library"
) > "$LOG_PHASE4" 2>&1 &
PID_PHASE4=$!
echo -e "  -> ${GREEN}Launched Phase 4 in the background (PID: $PID_PHASE4). Log: $LOG_PHASE4${NC}"

# Launch Phase 5
log_phase "5" "Avatar State Machine & Composition Engine" "Core Game Developer" "Gemini 3.1 Pro (High)"
(
    execute_task "Gemini 3.1 Pro (High)" \
    "In packages/avatar, implement:
1. Weighted state machine logic:
   - Input metrics: Emergency Fund months (30%), Budget adherence % (30%), Goal velocity % (20%), 14d Engagement % (20%).
   - Calculations: output one of the 7 states (thriving, stable, stressed, recovering, celebrating, waiting, incomplete).
   - Degradation rule: requires 2 consecutive bad months to transition to 'stressed' or 'incomplete'. Upgrades on milestone events occur immediately.
2. HTML Canvas Compositor:
   - Takes active state keys, grabs paths from manifest.json, and draws base, outfit, environment, expressions, and companion layers on a client-side <canvas> element." \
    "Implement state machine logic and Canvas layer composite renderer"
) > "$LOG_PHASE5" 2>&1 &
PID_PHASE5=$!
echo -e "  -> ${GREEN}Launched Phase 5 in the background (PID: $PID_PHASE5). Log: $LOG_PHASE5${NC}"

echo -e ""
echo -e "${YELLOW}[*] Waiting for parallel background phases to finish...${NC}"
wait $PID_PHASE2 $PID_PHASE3 $PID_PHASE4 $PID_PHASE5
echo -e "${GREEN}[+] Parallel phases (2, 3, 4, 5) completed successfully!${NC}"
echo ""

# ==============================================================================
# PHASE 6: Application Assembly (Depends on Phases 2, 4, 5)
# ==============================================================================
log_phase "6" "Next.js Web Views & State Management" "Product Engineer" "Gemini 3.5 Flash (High)"
execute_task "Gemini 3.5 Flash (High)" \
"Assemble the screens inside apps/web:
- Shared Dashboard: display living avatar, emergency fund %, budget adherence %, goal countdown, and presence indicators using Supabase Realtime triggers.
- Budget Tracker page: logs expenses, manages private 'Each' categories (hiding description details from the other partner), detects duplicates.
- Goal Tracker: scenario simulator slider indicating projected dates.
- Monthly Review wizard: async step-by-step reflection submissions.
- 48-Hour Impulse Control dashboard: showing countdown clocks for pending purchases and the accrued 'Impulse Savings' counter." \
"Develop Next.js views and UI pages"

# ==============================================================================
# PHASES 7 and 8: Parallel Execution
# ==============================================================================
echo ""
echo -e "${PURPLE}======================================================================${NC}"
echo -e "${PURPLE}         Starting Concurrent Execution (Phases 7 and 8)                ${NC}"
echo -e "${PURPLE}======================================================================${NC}"

# Define output log files
LOG_PHASE7="logs/phase7.log"
LOG_PHASE8="logs/phase8.log"

# Launch Phase 7
log_phase "7" "E2E & Unit Test Pipeline" "QA Engineer" "Gemini 3.1 Pro (High)"
(
    execute_task "Gemini 3.1 Pro (High)" \
    "Set up test configs using Vitest and Playwright.
Write tests for the following core user flows:
- Onboarding flow: Partner A invites Partner B, independent fixed expense entries reconciliations, and conflicting expense inputs validation showing the neutral conflict banner.
- Budget tracker: verify logging, and assert that private 'Each' budget details are fully masked for the other user.
- 48-Hour Impulse Control timer: mock time forward 48 hours to confirm impulse cancellation saves to the Impulse Savings counter." \
    "Write Playwright and Vitest automated test suites"
) > "$LOG_PHASE7" 2>&1 &
PID_PHASE7=$!
echo -e "  -> ${GREEN}Launched Phase 7 in the background (PID: $PID_PHASE7). Log: $LOG_PHASE7${NC}"

# Launch Phase 8 with cheap model
log_phase "8" "PWA Audit & Release Prep" "Release Engineer" "Gemini 3.5 Flash (Low)"
(
    execute_task "Gemini 3.5 Flash (Low)" \
    "Configure deployment settings and final client optimization:
- Web App Manifest setup: standalone, theme_color #7C3AED.
- Service Worker registration inside Next.js supporting offline caching of avatar assets and sync queue for offline expense logging.
- Generate railway.json configurations for api and backend deploy.
- Generate vercel.json configurations for apps/web Next.js routing." \
    "Create configuration manifests and deployment files"
) > "$LOG_PHASE8" 2>&1 &
PID_PHASE8=$!
echo -e "  -> ${GREEN}Launched Phase 8 in the background (PID: $PID_PHASE8). Log: $LOG_PHASE8${NC}"

echo -e ""
echo -e "${YELLOW}[*] Waiting for parallel background phases to finish...${NC}"
wait $PID_PHASE7 $PID_PHASE8
echo -e "${GREEN}[+] Parallel phases (7, 8) completed successfully!${NC}"
echo ""

echo -e "${GREEN}======================================================================${NC}"
echo -e "${GREEN}             Orchestration Pipeline Script Finished                   ${NC}"
echo -e "${GREEN}======================================================================${NC}"
echo -e "You can execute './orchestrate.sh' step-by-step to automatically instruct"
echo -e "the development agents to build each module of FinCouple."

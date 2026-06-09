export type AvatarState =
  | 'thriving'
  | 'stable'
  | 'stressed'
  | 'recovering'
  | 'celebrating'
  | 'waiting'
  | 'incomplete';

export interface UserMetrics {
  emergencyFundMonths: number; // 30% weight, ideally 6+ months
  budgetAdherence: number; // 30% weight, 0.0 to 1.0 (100%)
  goalVelocity: number; // 20% weight, 0.0 to 1.0
  engagement14d: number; // 20% weight, 0.0 to 1.0
}

export interface StateMachineEvents {
  hasMilestone?: boolean;
  isWaiting?: boolean;
}

const WEIGHTS = {
  emergencyFund: 0.3,
  budgetAdherence: 0.3,
  goalVelocity: 0.2,
  engagement: 0.2,
};

/**
 * Calculates a weighted score from 0.0 to 1.0 based on user metrics.
 */
export function calculateScore(metrics: UserMetrics): number {
  const efScore = Math.min(Math.max(metrics.emergencyFundMonths / 6, 0), 1.0);
  const baScore = Math.min(Math.max(metrics.budgetAdherence, 0), 1.0);
  const gvScore = Math.min(Math.max(metrics.goalVelocity, 0), 1.0);
  const engScore = Math.min(Math.max(metrics.engagement14d, 0), 1.0);

  return (
    efScore * WEIGHTS.emergencyFund +
    baScore * WEIGHTS.budgetAdherence +
    gvScore * WEIGHTS.goalVelocity +
    engScore * WEIGHTS.engagement
  );
}

/**
 * Maps a raw score to a base avatar state.
 */
export function determineRawState(score: number): AvatarState {
  if (score >= 0.8) return 'thriving';
  if (score >= 0.6) return 'stable';
  if (score >= 0.4) return 'recovering';
  if (score >= 0.2) return 'stressed';
  return 'incomplete';
}

/**
 * Determines the next avatar state, applying degradation rules and milestone events.
 * 
 * Degradation rule: requires 2 consecutive bad months to transition to 'stressed' or 'incomplete'.
 * Upgrades on milestone events occur immediately.
 */
export function determineState(
  currentMetrics: UserMetrics,
  historicalMetrics: UserMetrics[], // Array of past metrics. Index 0 is the previous month.
  currentState: AvatarState,
  events: StateMachineEvents = {}
): AvatarState {
  // Upgrades on milestone events occur immediately
  if (events.hasMilestone) {
    return 'celebrating';
  }
  if (events.isWaiting) {
    return 'waiting';
  }

  const currentScore = calculateScore(currentMetrics);
  const rawTargetState = determineRawState(currentScore);

  const isBadState = (state: AvatarState) =>
    state === 'stressed' || state === 'incomplete';

  // Apply degradation rule
  if (isBadState(rawTargetState)) {
    // Check if the previous month was also bad
    const prevMetrics = historicalMetrics[0];
    if (prevMetrics) {
      const prevScore = calculateScore(prevMetrics);
      const prevRawState = determineRawState(prevScore);

      if (!isBadState(prevRawState)) {
        // Not two consecutive bad months, prevent degradation to stressed/incomplete
        // Drop them to 'recovering' instead, unless they are already in a worse state
        if (
          currentState === 'thriving' ||
          currentState === 'stable' ||
          currentState === 'recovering' ||
          currentState === 'celebrating'
        ) {
          return 'recovering';
        }
        return currentState;
      }
    } else {
      // If there's no history, we can't have 2 consecutive bad months.
      if (currentState !== 'stressed' && currentState !== 'incomplete') {
        return 'recovering';
      }
      return currentState;
    }
  }

  return rawTargetState;
}

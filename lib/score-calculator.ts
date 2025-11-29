import { GAME_CONFIG } from "./constants";

export function calculateScore(
    patientsHandled: number,
    queueLength: number,
    timeElapsed: number
): number {
    const baseScore = patientsHandled * GAME_CONFIG.pointsPerPatient;
    const queuePenalty = queueLength * GAME_CONFIG.penaltyPerWaitingPatient;
    const timeBonus = Math.max(0, 1000 - timeElapsed / 10);

    return Math.max(0, baseScore - queuePenalty + timeBonus);
}

export function calculateEfficiency(clicks: number, patientsHandled: number): number {
    if (patientsHandled === 0) {
        return 0;
    }
    return Math.round((patientsHandled / clicks ) * 100);
}

export function getPerformanceRating(score: number): string {
  if (score >= 1000) {
    return 'Ekspert';
  }
  if (score >= 750) {
    return 'Meget god';
  }
  if (score >= 500) {
    return 'God';
  }
  if (score >= 250) {
    return 'Middels';
  }
  return 'Øv mer';
}
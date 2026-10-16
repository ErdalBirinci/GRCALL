import { GameState } from './types';

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'dora_master', name: 'DORA Master', description: 'Achieve the absolute best ending (Promoted to CRO).', icon: '🏆' },
  { id: 'survivor', name: 'The Survivor', description: 'Reach the deadline without getting fired.', icon: '🛡️' },
  { id: 'budget_optimizer', name: 'Budget Optimizer', description: 'Finish the game with more than €200,000 remaining.', icon: '💰' },
  { id: 'scapegoat', name: 'The Scapegoat', description: 'Get fired by the board before the deadline.', icon: '💀' },
  { id: 'red_team_veteran', name: 'Red Team Veteran', description: 'Commissioned a full, aggressive TLPT engagement.', icon: '🎯' },
  { id: 'shadow_hunter', name: 'Shadow Hunter', description: 'Shut down the unauthorized marketing CRM.', icon: '🕵️' },
  { id: 'cover_up', name: 'Plausible Deniability', description: 'Successfully covered up a production outage.', icon: '🙈' },
  { id: 'board_favorite', name: 'Board Favorite', description: 'Achieve 100% Board Approval.', icon: '📈' }
];

export function checkAchievements(state: GameState, unlockedIds: string[]): string[] {
  const newSet = new Set(unlockedIds);
  
  if (state.isGameOver) {
    if (state.currentEventId === 'ending_success') newSet.add('dora_master');
    if (state.currentEventId === 'ending_fired') newSet.add('scapegoat');
    if (state.currentEventId !== 'ending_fired') newSet.add('survivor');
    if (state.budget >= 200000) newSet.add('budget_optimizer');
  }

  if (state.boardApproval >= 100) newSet.add('board_favorite');
  if (state.flags['DID_TLPT']) newSet.add('red_team_veteran');
  if (state.flags['COVERED_UP_OUTAGE']) newSet.add('cover_up');
  if (state.flags['SHUT_DOWN_CRM']) newSet.add('shadow_hunter');

  return Array.from(newSet);
}

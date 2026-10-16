import { useState, useEffect } from 'react';
import { GameState } from '../types';

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const BADGE_DEFINITIONS: BadgeDef[] = [
  { id: 'iso_expert', name: 'ISO Expert', description: 'Score over 850 points in a single audit.', icon: 'Award' },
  { id: 'compliance_legend', name: 'Compliance Legend', description: 'Score over 950 points with an immaculate ISMS.', icon: 'ShieldCheck' },
  { id: 'eagle_eye', name: 'Eagle Eye', description: 'Correctly identify 3 major non-conformities.', icon: 'Target' },
  { id: 'speed_demon', name: 'Speed Demon', description: 'Complete the audit with over 15 hours remaining.', icon: 'Clock' },
  { id: 'diplomat', name: 'Diplomat', description: 'Finish the audit with 100% auditee patience.', icon: 'Users' }
];

const BADGES_KEY = 'iso27001_sim_badges';

export function useBadges() {
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [newlyUnlocked, setNewlyUnlocked] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(BADGES_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setUnlockedBadges(Array.from(new Set(parsed)));
        }
      } catch (e) {}
    }
  }, []);

  const unlockBadge = (badgeId: string) => {
    setUnlockedBadges(prev => {
      if (prev.includes(badgeId)) return prev;
      const next = [...prev, badgeId];
      localStorage.setItem(BADGES_KEY, JSON.stringify(next));
      setNewlyUnlocked(current => {
        if (current.includes(badgeId)) return current;
        return [...current, badgeId];
      });
      return next;
    });
  };

  const evaluateEndGameBadges = (gameState: GameState) => {
    if (gameState.score.points > 850) unlockBadge('iso_expert');
    if (gameState.score.points > 950) unlockBadge('compliance_legend');
    
    const majorNCsFound = gameState.recordedFindings.filter(f => f.isCorrect && f.severity === 'majorNC').length;
    if (majorNCsFound >= 3) unlockBadge('eagle_eye');
    
    if (gameState.maxTimeMinutes - gameState.elapsedTimeMinutes >= 900) unlockBadge('speed_demon');
    
    if (gameState.auditeePatience === 100) unlockBadge('diplomat');
  };

  return { unlockedBadges, newlyUnlocked, evaluateEndGameBadges };
}

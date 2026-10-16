import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Metrics {
  performance: number;
  cultureAgility: number;
  integrity: number;
  riskResilience: number;
}

export interface Role {
  role_id: string;
  title: string;
  description: string;
  starting_metrics: Partial<Metrics>;
  hidden_bias: keyof Metrics;
}

export interface GameState {
  metrics: Metrics;
  selectedRole: Role | null;
}

interface GameContextType {
  gameState: GameState;
  selectRole: (role: Role) => void;
  applyOptionImpact: (impacts: Partial<Metrics>) => void;
}

const defaultMetrics: Metrics = {
  performance: 50,
  cultureAgility: 50,
  integrity: 50,
  riskResilience: 50,
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>({
    metrics: defaultMetrics,
    selectedRole: null,
  });

  const selectRole = (role: Role) => {
    setGameState((prev) => ({
      ...prev,
      selectedRole: role,
      metrics: {
        performance: defaultMetrics.performance + (role.starting_metrics.performance || 0),
        cultureAgility: defaultMetrics.cultureAgility + (role.starting_metrics.cultureAgility || 0),
        integrity: defaultMetrics.integrity + (role.starting_metrics.integrity || 0),
        riskResilience: defaultMetrics.riskResilience + (role.starting_metrics.riskResilience || 0),
      },
    }));
  };

  const applyOptionImpact = (impacts: Partial<Metrics>) => {
    setGameState((prev) => {
      const bias = prev.selectedRole?.hidden_bias;
      
      const applyBias = (key: keyof Metrics, val: number) => {
        if (bias === key && val < 0) {
          // Eğer bias alanı etkilenmişse ve değer negatifse (zarar), x1.5 çarpanla daha sert düşer.
          return val * 1.5;
        }
        return val;
      };

      return {
        ...prev,
        metrics: {
          performance: Math.min(100, Math.max(0, prev.metrics.performance + applyBias('performance', impacts.performance || 0))),
          cultureAgility: Math.min(100, Math.max(0, prev.metrics.cultureAgility + applyBias('cultureAgility', impacts.cultureAgility || 0))),
          integrity: Math.min(100, Math.max(0, prev.metrics.integrity + applyBias('integrity', impacts.integrity || 0))),
          riskResilience: Math.min(100, Math.max(0, prev.metrics.riskResilience + applyBias('riskResilience', impacts.riskResilience || 0))),
        },
      };
    });
  };

  return (
    <GameContext.Provider value={{ gameState, selectRole, applyOptionImpact }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

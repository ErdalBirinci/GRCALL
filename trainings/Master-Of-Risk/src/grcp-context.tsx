import React, { createContext, useContext, useReducer, ReactNode } from "react";

// 1. Veri Modeli
export interface GRCPMetrics {
  performance: number;     // Değer Yaratma & Hedefler (0-100)
  riskResilience: number;  // Risk Direnci & Hazırlık (0-100)
  integrity: number;       // Dürüstlük & Uyumluluk (0-100)
  cultureAgility: number;  // Dönüşüm Kültürü & Çeviklik (0-100)
}

export interface GRCPGameState {
  metrics: GRCPMetrics;
  isGameOver: boolean;
  gameOverReason: string | null;
  currentPhase: "Learn" | "Align" | "Perform" | "Review";
}

// 2. Action'lar (Oyuncunun kararlarına göre metriklerin artıp azalması)
export type GRCPAction =
  | { type: "APPLY_DECISION"; impacts: Partial<GRCPMetrics> }
  | { type: "TRIGGER_RISK_EVENT"; damage: Partial<GRCPMetrics> }
  | { type: "SET_PHASE"; phase: GRCPGameState["currentPhase"] }
  | { type: "CHECK_GAME_OVER" };

// Varsayılan Başlangıç Senaryosu
const initialState: GRCPGameState = {
  metrics: {
    performance: 50,
    riskResilience: 50,
    integrity: 50,
    cultureAgility: 50,
  },
  isGameOver: false,
  gameOverReason: null,
  currentPhase: "Learn",
};

// 3. Reducer Mantığı ve Game Over Kontrolleri
function grcpReducer(state: GRCPGameState, action: GRCPAction): GRCPGameState {
  switch (action.type) {
    case "APPLY_DECISION":
      const newMetrics = {
        performance: Math.min(100, Math.max(0, state.metrics.performance + (action.impacts.performance || 0))),
        riskResilience: Math.min(100, Math.max(0, state.metrics.riskResilience + (action.impacts.riskResilience || 0))),
        integrity: Math.min(100, Math.max(0, state.metrics.integrity + (action.impacts.integrity || 0))),
        cultureAgility: Math.min(100, Math.max(0, state.metrics.cultureAgility + (action.impacts.cultureAgility || 0))),
      };
      return { ...state, metrics: newMetrics };

    case "CHECK_GAME_OVER":
      let reason = null;
      if (state.metrics.performance <= 0) reason = "Yönetim Kurulu Müdahalesi: Hedeflere ulaşılamadı. İflas.";
      else if (state.metrics.riskResilience <= 0) reason = "Felaket: Sıfır risk direnciyle yaşanan ilk krizde operasyonlar durdu.";
      else if (state.metrics.integrity <= 0) reason = "Yasal Kapatma: Ağır uyumluluk ihlalleri ve güven kaybı nedeniyle devlet el koydu.";
      else if (state.metrics.cultureAgility <= 0) reason = "Kültürel Çöküş: Kimse süreçlere uymuyor, çalışanlar işi bıraktı.";

      return {
        ...state,
        isGameOver: reason !== null,
        gameOverReason: reason,
      };

    case "SET_PHASE":
      return { ...state, currentPhase: action.phase };

    default:
      return state;
  }
}

// 4. Context ve Hook Kurulumu
const GRCPContext = createContext<{
  state: GRCPGameState;
  dispatch: React.Dispatch<GRCPAction>;
} | null>(null);

export function GRCPProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(grcpReducer, initialState);
  return (
    <GRCPContext.Provider value={{ state, dispatch }}>
      {children}
    </GRCPContext.Provider>
  );
}

export function useGRCP() {
  const context = useContext(GRCPContext);
  if (!context) throw new Error("useGRCP must be used within GRCPProvider");
  return context;
}

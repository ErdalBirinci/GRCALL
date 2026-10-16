import { GameState } from "./types";

export interface NewsHeadline {
  id: string;
  text: string;
  condition?: (state: GameState) => boolean;
}

export const headlines: NewsHeadline[] = [
  {
    id: "news_1",
    text: "ESAs release final draft of Regulatory Technical Standards for DORA...",
  },
  {
    id: "news_2",
    text: "Major European bank fined €10M for legacy IT failures...",
    condition: (state) => state.month > 2,
  },
  {
    id: "news_3",
    text: "Ransomware gang 'LockBit' targets financial sector third-party vendors...",
    condition: (state) => state.month > 4,
  },
  {
    id: "news_4",
    text: "Regulators warn: 60% of financial entities behind schedule on DORA implementation.",
    condition: (state) => state.month > 6 && state.complianceScore < 50,
  },
  {
    id: "news_5",
    text: "Cloud service providers face increased scrutiny under new oversight framework.",
  },
  {
    id: "news_6",
    text: "Cyber insurance premiums skyrocket for banks lacking robust incident reporting.",
  },
  {
    id: "news_7",
    text: "Industry leaders praise proactive risk management as key to market stability.",
    condition: (state) => state.complianceScore > 70,
  },
  {
    id: "news_8",
    text: "Board members held personally liable for gross negligence in IT risk oversight in landmark ruling.",
    condition: (state) => state.boardApproval < 40,
  }
];

export function getActiveHeadlines(state: GameState): NewsHeadline[] {
  return headlines.filter(h => !h.condition || h.condition(state));
}

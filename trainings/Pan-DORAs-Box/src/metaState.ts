import { GameState, HistoryEntry } from './types';

export const UNLOCKED_ENDINGS_KEY = 'dora_unlocked_endings';

export function getUnlockedEndings(): string[] {
  try {
    const raw = localStorage.getItem(UNLOCKED_ENDINGS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function unlockEnding(eventId: string) {
  const endings = new Set(getUnlockedEndings());
  endings.add(eventId);
  localStorage.setItem(UNLOCKED_ENDINGS_KEY, JSON.stringify(Array.from(endings)));
}

// Multi-Save Support
export const SAVE_SLOTS_KEY = 'dora_save_slots';

export interface SaveSlot {
  id: string;
  name: string;
  timestamp: number;
  gameState: GameState;
  history: HistoryEntry[];
}

export function getSaveSlots(): SaveSlot[] {
  try {
    const raw = localStorage.getItem(SAVE_SLOTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveToSlot(id: string, name: string, gameState: GameState, history: HistoryEntry[]) {
  const slots = getSaveSlots();
  const existingIndex = slots.findIndex(s => s.id === id);
  
  const newSlot: SaveSlot = {
    id,
    name,
    timestamp: Date.now(),
    gameState,
    history
  };

  if (existingIndex >= 0) {
    slots[existingIndex] = newSlot;
  } else {
    slots.push(newSlot);
  }
  
  localStorage.setItem(SAVE_SLOTS_KEY, JSON.stringify(slots));
}

export function deleteSaveSlot(id: string) {
  const slots = getSaveSlots().filter(s => s.id !== id);
  localStorage.setItem(SAVE_SLOTS_KEY, JSON.stringify(slots));
}

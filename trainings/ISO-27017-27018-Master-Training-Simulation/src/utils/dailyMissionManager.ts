import { ISO_27017_CONTROLS } from '../data/iso27017Controls';
import { ISO_27018_CONTROLS } from '../data/iso27018Controls';
import { IsoControl } from '../types';

export interface DailyMissionState {
  dateStr: string; // Format: "YYYY-MM-DD"
  controlCode: string;
  completed: boolean;
  completedAt?: string;
  xpReward: number;
}

const STORAGE_KEY = 'iso_daily_mission';
const ALL_CONTROLS: IsoControl[] = [...ISO_27017_CONTROLS, ...ISO_27018_CONTROLS];

export function getTodayDateString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOrInitDailyMission(): { mission: DailyMissionState; control: IsoControl } {
  const todayStr = getTodayDateString();
  const storedJson = localStorage.getItem(STORAGE_KEY);

  if (storedJson) {
    try {
      const parsed: DailyMissionState = JSON.parse(storedJson);
      if (parsed.dateStr === todayStr) {
        const found = ALL_CONTROLS.find((c) => c.code.toLowerCase() === parsed.controlCode.toLowerCase());
        if (found) {
          return { mission: parsed, control: found };
        }
      }
    } catch {
      // Ignore JSON parse errors
    }
  }

  // Generate deterministic control based on date string hash so all users get a standard daily target
  let charSum = 0;
  for (let i = 0; i < todayStr.length; i++) {
    charSum += todayStr.charCodeAt(i) * (i + 1);
  }
  const index = charSum % ALL_CONTROLS.length;
  const selectedControl = ALL_CONTROLS[index] || ALL_CONTROLS[0];

  const newMission: DailyMissionState = {
    dateStr: todayStr,
    controlCode: selectedControl.code,
    completed: false,
    xpReward: 150,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newMission));
  return { mission: newMission, control: selectedControl };
}

export function completeDailyMission(): { mission: DailyMissionState; control: IsoControl } {
  const todayStr = getTodayDateString();
  const { mission, control } = getOrInitDailyMission();

  const updatedMission: DailyMissionState = {
    ...mission,
    dateStr: todayStr,
    completed: true,
    completedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMission));
  return { mission: updatedMission, control };
}

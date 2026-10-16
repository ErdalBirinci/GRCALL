export interface RedUnitTemplate {
  name: string;
  hp: number;
  attack: number;
  isHeavy?: boolean;
}

export interface LevelWave {
  quarter: number;
  turn: number;
  units: { templateId: string; q: number; r: number; s: number }[];
}

export const RedTemplates: Record<string, RedUnitTemplate> = {
  "phishing": { name: "Phishing Probe", hp: 40, attack: 15 },
  "ransomware": { name: "Ransomware Node", hp: 80, attack: 30, isHeavy: true },
  "worm": { name: "Worm Instance", hp: 120, attack: 45, isHeavy: true },
  "apt": { name: "APT Boss", hp: 300, attack: 80, isHeavy: true },
};

export const levelData: LevelWave[] = [
  // Quarter 1
  { quarter: 1, turn: 1, units: [{ templateId: 'phishing', q: 0, r: -9, s: 9 }] },
  { quarter: 1, turn: 3, units: [{ templateId: 'phishing', q: -2, r: -9, s: 11 }, { templateId: 'phishing', q: 2, r: -9, s: 7 }] },
  { quarter: 1, turn: 5, units: [{ templateId: 'ransomware', q: 0, r: -9, s: 9 }] },
  
  // Quarter 2
  { quarter: 2, turn: 1, units: [{ templateId: 'ransomware', q: -3, r: -8, s: 11 }] },
  { quarter: 2, turn: 3, units: [{ templateId: 'phishing', q: 3, r: -8, s: 5 }, { templateId: 'ransomware', q: 0, r: -9, s: 9 }] },
  { quarter: 2, turn: 5, units: [{ templateId: 'worm', q: -1, r: -9, s: 10 }] },

  // Quarter 3
  { quarter: 3, turn: 1, units: [{ templateId: 'worm', q: 2, r: -9, s: 7 }, { templateId: 'phishing', q: -4, r: -7, s: 11 }] },
  { quarter: 3, turn: 3, units: [{ templateId: 'worm', q: -2, r: -9, s: 11 }, { templateId: 'ransomware', q: 4, r: -7, s: 3 }] },
  { quarter: 3, turn: 5, units: [{ templateId: 'worm', q: 0, r: -9, s: 9 }, { templateId: 'worm', q: 1, r: -9, s: 8 }] },

  // Quarter 4
  { quarter: 4, turn: 1, units: [{ templateId: 'apt', q: 0, r: -9, s: 9 }] },
  { quarter: 4, turn: 3, units: [{ templateId: 'worm', q: -3, r: -8, s: 11 }, { templateId: 'worm', q: 3, r: -8, s: 5 }] },
  { quarter: 4, turn: 5, units: [{ templateId: 'apt', q: -2, r: -9, s: 11 }, { templateId: 'apt', q: 2, r: -9, s: 7 }] },
];

export class WaveSpawner {
  static getSpawns(quarter: number, turn: number) {
    const wave = levelData.find(w => w.quarter === quarter && w.turn === turn);
    return wave ? wave.units : [];
  }

  static getWarnings(quarter: number, turn: number, turnsPerQuarter: number) {
    let nextTurn = turn + 1;
    let nextQuarter = quarter;
    if (nextTurn > turnsPerQuarter) {
      nextTurn = 1;
      nextQuarter += 1;
    }

    const warnings: string[] = [];
    
    const waveNext = levelData.find(w => w.quarter === nextQuarter && w.turn === nextTurn);
    if (waveNext) {
      waveNext.units.filter(u => RedTemplates[u.templateId].isHeavy).forEach(u => {
        warnings.push(`${u.q},${u.r},${u.s}`);
      });
    }
    
    const waveCurrent = levelData.find(w => w.quarter === quarter && w.turn === turn);
    if (waveCurrent) {
        waveCurrent.units.filter(u => RedTemplates[u.templateId].isHeavy).forEach(u => {
            warnings.push(`${u.q},${u.r},${u.s}`);
        });
    }

    // Return unique coords
    return Array.from(new Set(warnings));
  }
}

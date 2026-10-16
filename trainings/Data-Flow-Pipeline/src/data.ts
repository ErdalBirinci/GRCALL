import { LevelSchema, PipeDef } from './types';

const standardPipes: PipeDef[] = [
  { shape: 'none', rotation: 0 },
  { shape: 'straight', rotation: 0 },
  { shape: 'L', rotation: 90 },
  { shape: 'straight', rotation: 0 },
  { shape: 'L', rotation: 90 },
  { shape: 'straight', rotation: 90 },

  { shape: 'L', rotation: 0 },
  { shape: 'cross', rotation: 0 },
  { shape: 'L', rotation: 180 },
  { shape: 'T', rotation: 90 },
  { shape: 'L', rotation: 270 },
  { shape: 'straight', rotation: 90 },

  { shape: 'straight', rotation: 90 },
  { shape: 'L', rotation: 0 },
  { shape: 'straight', rotation: 0 },
  { shape: 'cross', rotation: 0 },
  { shape: 'straight', rotation: 0 },
  { shape: 'L', rotation: 270 },

  { shape: 'L', rotation: 270 },
  { shape: 'straight', rotation: 0 },
  { shape: 'T', rotation: 180 },
  { shape: 'straight', rotation: 0 },
  { shape: 'straight', rotation: 0 },
  { shape: 'none', rotation: 0 },
];

export const levels: LevelSchema[] = [
  {
    levelId: "lvl-1",
    scenarioDescription: "Simple internal CRM data transfer between two EU branches.",
    dataType: "Standard",
    sourceNode: {
      label: "EU Sales CRM",
      geography: "EU"
    },
    destinationNode: {
      label: "EU Marketing Server",
      geography: "EU"
    },
    gridSize: { cols: 6, rows: 4 },
    requiredControls: ["DPA"],
    initialPipes: standardPipes
  },
  {
    levelId: "lvl-2",
    scenarioDescription: "Marketing Analytics with profiling involving web tracking data.",
    dataType: "Standard",
    sourceNode: {
      label: "EU Web Tracking",
      geography: "EU"
    },
    destinationNode: {
      label: "EU Analytics Engine",
      geography: "EU"
    },
    gridSize: { cols: 6, rows: 4 },
    requiredControls: ["CookieConsent", "Anonymization"],
    initialPipes: standardPipes
  },
  {
    levelId: "lvl-3",
    scenarioDescription: "HR Biometric Time-tracking system deployment.",
    dataType: "Health/Biometric",
    sourceNode: {
      label: "Biometric Scanner",
      geography: "EU"
    },
    destinationNode: {
      label: "HR Core System",
      geography: "EU"
    },
    gridSize: { cols: 6, rows: 4 },
    requiredControls: ["DPIA", "Encryption"],
    initialPipes: standardPipes
  },
  {
    levelId: "lvl-4",
    scenarioDescription: "Global SaaS deployment spanning EU to Non-EU for core business operations.",
    dataType: "Standard",
    sourceNode: {
      label: "EU Central Database",
      geography: "EU"
    },
    destinationNode: {
      label: "US Cloud Provider",
      geography: "Non-EU"
    },
    gridSize: { cols: 6, rows: 4 },
    requiredControls: ["SCC", "TIA", "DPA", "Encryption"],
    initialPipes: standardPipes
  }
];



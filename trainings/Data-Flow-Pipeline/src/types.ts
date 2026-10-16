export type Geography = 'EU' | 'Non-EU';
export type DataType = 'Standard' | 'Health/Biometric' | 'Financial';

export interface NodeDef {
  label: string;
  geography: Geography;
}

export interface GridSize {
  cols: number;
  rows: number;
}

export type PipeShape = 'straight' | 'L' | 'T' | 'cross' | 'none';

export interface PipeDef {
  shape: PipeShape;
  rotation: number;
}

export interface LevelSchema {
  levelId: string;
  scenarioDescription: string;
  dataType: DataType;
  sourceNode: NodeDef;
  destinationNode: NodeDef;
  gridSize: GridSize;
  requiredControls: string[];
  initialPipes: PipeDef[];
}

export type ToolType = 'Encryption' | 'Anonymization' | 'DPA' | 'SCC' | 'Empty' | 'Source' | 'Destination' | 'TIA' | 'Patch' | 'CookieConsent' | 'DPIA';

export interface GridCell {
  id: string;
  type: ToolType;
  label?: string;
  pipeShape: PipeShape;
  rotation: number;
}

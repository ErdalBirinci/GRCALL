export type Zone = 'Reception' | 'Open Office' | 'Server Room' | 'Executive Suite' | 'All';
export type Severity = 'Observation' | 'Minor Non-Conformity' | 'Major Non-Conformity';

export interface Policy {
  id: string;
  name: string;
  description: string;
}

export interface DialogOption {
  text: string;
  outcomeStatus: 'fail' | 'success';
  rootCauseFound?: string;
}

export interface DialogScenario {
  npcId: string;
  name: string;
  role: string;
  violationLinked: string;
  initialStatement: string;
  options: DialogOption[];
}

export interface Violation {
  id: string;
  name: string;
  description: string;
  isoControl: string;
  svgElementId: string;
  points: number;
  zone: Zone;
  spawnTime: string;
  despawnTime: string;
  policyId: string;
  severity: Severity;
  dialog?: DialogScenario;
}

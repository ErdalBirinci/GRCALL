export type NodeType = 'user' | 'server' | 'database';

export interface Node {
  id: string;
  type: NodeType;
  x: number;
  y: number;
}

export interface Edge {
  sourceNode: string;
  targetNode: string;
}

export interface Control {
  name: string;
  cost: number;
  type: string;
  icon: string;
}

export interface ThreatRouteStep {
  nodeId: string;
  controlTypeToStop: string;
}

export interface Level {
  levelId: string;
  scenarioDescription: string;
  totalBudget: number;
  nodes: Node[];
  edges: Edge[];
  availableControls: Control[];
  threatRoute?: ThreatRouteStep[];
  threatRoutes?: ThreatRouteStep[][];
}

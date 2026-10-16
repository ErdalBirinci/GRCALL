export type NodeType = 'critical' | 'standard' | 'edge';
export type EdgeStatus = 'active' | 'compromised' | 'offline';
export type NodeStatus = 'healthy' | 'infected' | 'offline' | 'isolated';
export type GamePhase = 'intro' | 'detection' | 'containment' | 'eradication';

export interface NetworkNode {
  id: string;
  label: string;
  type: NodeType;
  businessValue: number;
  status: NodeStatus;
  x: number;
  y: number;
}

export interface NetworkEdge {
  source: string;
  target: string;
  status: EdgeStatus;
}

export interface NetworkTopology {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
}

export interface ExecutiveDilemma {
  id: string;
  title: string;
  description: string;
  options: {
    label: string;
    action: () => void;
  }[];
}

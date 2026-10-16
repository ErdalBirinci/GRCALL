export interface Metrics {
  compliance: number;
  budget: number;
  morale: number;
}

export interface Evidence {
  type: 'email' | 'policy' | 'chat' | 'report';
  title: string;
  content: string;
  sender?: string;
  date?: string;
}

export interface ActionCondition {
  metric: keyof Metrics;
  operator: 'gt' | 'lt' | 'gte' | 'lte';
  value: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Action {
  text: string;
  effects: Partial<Metrics>;
  next_node_id: string;
  required_conditions?: ActionCondition[];
}

export interface ScenarioNode {
  id: string;
  title: string;
  situation: string;
  evidence?: Evidence;
  actions: Action[];
}

export interface ScenarioData {
  nodes: Record<string, ScenarioNode>;
  start_node_id: string;
}

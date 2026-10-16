import { Level } from './schema';

export const levels: Level[] = [
  {
    levelId: "level-1",
    scenarioDescription: "Level 1: Phishing Attack targeting a User node. Stop it at the source.",
    totalBudget: 400,
    nodes: [
      { id: "User PC", type: "user", x: 200, y: 200 },
      { id: "Internal Server", type: "server", x: 600, y: 200 }
    ],
    edges: [
      { sourceNode: "User PC", targetNode: "Internal Server" }
    ],
    availableControls: [
      { name: "Multi-Factor Auth", cost: 300, type: "mfa", icon: "key" },
      { name: "Network Firewall", cost: 500, type: "firewall", icon: "shield" }
    ],
    threatRoutes: [
      [
        { nodeId: "User PC", controlTypeToStop: "mfa" },
        { nodeId: "Internal Server", controlTypeToStop: "mfa" }
      ]
    ]
  },
  {
    levelId: "level-2",
    scenarioDescription: "Level 2: Ransomware Lateral Movement. Prevent it from crossing the network.",
    totalBudget: 1000,
    nodes: [
      { id: "Compromised VM", type: "server", x: 150, y: 200 },
      { id: "App Server", type: "server", x: 400, y: 200 },
      { id: "Core DB", type: "database", x: 650, y: 200 }
    ],
    edges: [
      { sourceNode: "Compromised VM", targetNode: "App Server" },
      { sourceNode: "App Server", targetNode: "Core DB" }
    ],
    availableControls: [
      { name: "Network Seg", cost: 1000, type: "segmentation", icon: "lock" },
      { name: "Basic AV", cost: 400, type: "av", icon: "shield" },
      { name: "MFA", cost: 500, type: "mfa", icon: "key" }
    ],
    threatRoutes: [
      [
        { nodeId: "Compromised VM", controlTypeToStop: "none" },
        { nodeId: "App Server", controlTypeToStop: "segmentation" },
        { nodeId: "Core DB", controlTypeToStop: "segmentation" }
      ]
    ]
  },
  {
    levelId: "level-3",
    scenarioDescription: "Level 3: DDoS & Injection combo. Block both vectors exactly to win.",
    totalBudget: 1800,
    nodes: [
      { id: "Public Web", type: "server", x: 200, y: 120 },
      { id: "API Gateway", type: "server", x: 200, y: 280 },
      { id: "App Server", type: "server", x: 500, y: 200 },
      { id: "Backend DB", type: "database", x: 700, y: 200 }
    ],
    edges: [
      { sourceNode: "Public Web", targetNode: "App Server" },
      { sourceNode: "API Gateway", targetNode: "App Server" },
      { sourceNode: "App Server", targetNode: "Backend DB" }
    ],
    availableControls: [
      { name: "WAF", cost: 1000, type: "waf", icon: "shield" },
      { name: "Endpoint Protect", cost: 800, type: "edp", icon: "lock" },
      { name: "Data Encryption", cost: 1500, type: "crypto", icon: "key" }
    ],
    threatRoutes: [
      [
        { nodeId: "Public Web", controlTypeToStop: "waf" },
        { nodeId: "App Server", controlTypeToStop: "waf" },
        { nodeId: "Backend DB", controlTypeToStop: "waf" }
      ],
      [
        { nodeId: "API Gateway", controlTypeToStop: "edp" },
        { nodeId: "App Server", controlTypeToStop: "edp" },
        { nodeId: "Backend DB", controlTypeToStop: "edp" }
      ]
    ]
  }
];

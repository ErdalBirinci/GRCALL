export interface UnitSkill {
  name: string;
  description: string;
}

export interface BlueUnitData {
  id: string;
  name: string;
  role: string;
  hp: number;
  movementRange: number;
  defensePower: number;
  actionCost: number;
  skills: UnitSkill[];
}

export const blueTeamJSON: BlueUnitData[] = [
  {
    id: "soc_analyst",
    name: "SOC Analyst",
    role: "High tech defense, low range",
    hp: 120,
    movementRange: 2,
    defensePower: 50,
    actionCost: 1,
    skills: [
      { name: "Firewall Protocol", description: "Blocks incoming tech attacks." },
      { name: "Deep Scan", description: "Reveals hidden areas on the grid." }
    ]
  },
  {
    id: "net_eng",
    name: "Network Engineer",
    role: "Creates barriers",
    hp: 100,
    movementRange: 3,
    defensePower: 30,
    actionCost: 2,
    skills: [
      { name: "VLAN Segmentation", description: "Creates impassable barriers." },
      { name: "Packet Routing", description: "Allows allies to move faster." }
    ]
  },
  {
    id: "pr_spec",
    name: "PR Specialist",
    role: "Heals Corporate Reputation",
    hp: 80,
    movementRange: 4,
    defensePower: 10,
    actionCost: 1,
    skills: [
      { name: "Press Release", description: "Heals Corporate Reputation." },
      { name: "Spin Control", description: "Pushes back against Negative Media by 20." }
    ]
  },
  {
    id: "legal_counsel",
    name: "Legal Counsel",
    role: "Provides compliance shields",
    hp: 90,
    movementRange: 2,
    defensePower: 40,
    actionCost: 2,
    skills: [
      { name: "Cease & Desist", description: "Freezes target red unit for 1 turn." },
      { name: "Compliance Shield", description: "Provides a compliance shield to the Endzone." }
    ]
  },
  {
    id: "incident_commander",
    name: "Incident Commander",
    role: "Global tactical buffs",
    hp: 200,
    movementRange: 3,
    defensePower: 80,
    actionCost: 3,
    skills: [
      { name: "Executive Override", description: "Grants +1 Action Point globally." },
      { name: "Global Rally", description: "Heals all deployed Blue units by 30 HP." }
    ]
  }
];

export class BlueUnit {
  public id: string;
  public name: string;
  public role: string;
  public hp: number;
  public maxHp: number;
  public movementRange: number;
  public defensePower: number;
  public actionCost: number;
  public skills: UnitSkill[];

  constructor(data: BlueUnitData) {
    this.id = data.id;
    this.name = data.name;
    this.role = data.role;
    this.hp = data.hp;
    this.maxHp = data.hp; // Set initial hp as max
    this.movementRange = data.movementRange;
    this.defensePower = data.defensePower;
    this.actionCost = data.actionCost;
    this.skills = [...data.skills];
  }

  /**
   * Parses JSON string or raw object array and returns an array of instantiated BlueUnit entities.
   */
  static parseRoster(jsonData: BlueUnitData[] | string): BlueUnit[] {
    let parsedData: BlueUnitData[];
    if (typeof jsonData === 'string') {
      parsedData = JSON.parse(jsonData);
    } else {
      parsedData = jsonData;
    }
    return parsedData.map(data => new BlueUnit(data));
  }
}

export const blueTeamRoster = BlueUnit.parseRoster(blueTeamJSON);

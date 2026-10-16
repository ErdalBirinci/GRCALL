export interface BaseEntityData {
  id: string;
  name: string;
  hp: number;
  movementRange: number;
  actionCost: number;
}

export class BaseEntity {
  public id: string;
  public name: string;
  public hp: number;
  public maxHp: number;
  public movementRange: number;
  public actionCost: number;

  constructor(data: BaseEntityData) {
    this.id = data.id;
    this.name = data.name;
    this.hp = data.hp;
    this.maxHp = data.hp;
    this.movementRange = data.movementRange;
    this.actionCost = data.actionCost;
  }
}

export interface RedUnitData extends BaseEntityData {
  attackPower: number;
  threatType: string;
  targetPriority: string;
  description: string;
}

export const redTeamJSON: RedUnitData[] = [
  {
    id: "phishing_lure",
    name: "Phishing Lure",
    hp: 40,
    movementRange: 4,
    actionCost: 1,
    attackPower: 20,
    threatType: "Social Engineering",
    targetPriority: "Personnel",
    description: "Fast, targets personnel"
  },
  {
    id: "ransomware_payload",
    name: "Ransomware Payload",
    hp: 150,
    movementRange: 1,
    actionCost: 2,
    attackPower: 80,
    threatType: "Malware",
    targetPriority: "Infrastructure",
    description: "Slow, high damage to adjacent hexes"
  },
  {
    id: "ddos_botnet",
    name: "DDoS Botnet",
    hp: 100,
    movementRange: 2,
    actionCost: 2,
    attackPower: 10,
    threatType: "Network Attack",
    targetPriority: "Any",
    description: "Immobilizes Blue units"
  },
  {
    id: "insider_threat",
    name: "Insider Threat",
    hp: 60,
    movementRange: 3,
    actionCost: 1,
    attackPower: 40,
    threatType: "Compromised Credentials",
    targetPriority: "High Value Assets",
    description: "Spawns behind the defense line"
  }
];

export class RedUnit extends BaseEntity {
  public attackPower: number;
  public threatType: string;
  public targetPriority: string;
  public description: string;

  constructor(data: RedUnitData) {
    super(data);
    this.attackPower = data.attackPower;
    this.threatType = data.threatType;
    this.targetPriority = data.targetPriority;
    this.description = data.description;
  }

  static parseRoster(jsonData: RedUnitData[] | string): RedUnit[] {
    let parsedData: RedUnitData[];
    if (typeof jsonData === 'string') {
      parsedData = JSON.parse(jsonData);
    } else {
      parsedData = jsonData;
    }
    return parsedData.map(data => new RedUnit(data));
  }
}

export const redTeamRoster = RedUnit.parseRoster(redTeamJSON);

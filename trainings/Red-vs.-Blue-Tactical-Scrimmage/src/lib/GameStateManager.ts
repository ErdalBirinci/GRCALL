import { gameEvents, GameEvent } from './GameEvents';
import { WaveSpawner, RedTemplates } from './WaveSpawner';

/**
 * Simple pub/sub event emitter for state changes.
 */
class EventEmitter {
  private listeners: { [event: string]: Function[] } = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  off(event: string, callback: Function) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback);
  }

  emit(event: string, ...args: any[]) {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach((cb) => cb(...args));
  }
}

export type Team = 'Blue' | 'Red';

export interface UnitState {
  id: string;
  name: string;
  team: Team;
  hp: number;
  maxHp: number;
  attackPower: number;
  defensePower: number;
  movementRange: number;
  skills?: any[];
  stunned?: boolean;
  quarantined?: boolean;
  actionsPerformed?: number;
  xp?: number;
  level?: number;
}

export interface BoardState {
  // Map of hex coordinate strings (e.g., "q,r,s") to UnitState
  [coordinate: string]: UnitState | null;
}

/**
 * Singleton class managing the core game state.
 */
export class GameStateManager extends EventEmitter {
  private static instance: GameStateManager;

  public currentTurn: Team = 'Blue';
  public currentQuarter: number = 1;
  public maxQuarters: number = 4;
  public turnNumber: number = 1;
  public globalTurn: number = 1;
  public turnsPerQuarter: number = 5;
  public budget: number = 5000;
  public actionPoints: number = 3;
  public maxActionPoints: number = 3;
  public boardState: BoardState = {};
  public scannedHexes: Set<string> = new Set();
  public unlockedUnits: string[] = ['soc_analyst', 'net_eng', 'pr_spec', 'legal_counsel', 'sysadmin'];
  public logs: { id: string, time: string, msg: string, turn: number }[] = [{ id: "init", time: new Date().toLocaleTimeString([], { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }), msg: "SYSTEM: Game Initialized.", turn: 1 }];

  public blueReputation: number = 8450;
  public redReputation: number = 7200;

  public negativeMedia: number = 0;
  public endzoneShields: number = 0;
  
  public threatsNeutralized: number = 0;
  public unitActions: Record<string, number> = {};

  public activeEvent: GameEvent | null = null;
  public incomingWarnings: string[] = [];
  public blueDefenseModifier: number = 1.0;
  public blueAttackModifier: number = 1.0;
  public redAttackModifier: number = 1.0;
  
  public lastSnapshot: any = null;

  private constructor() {
    super();
    // Initialize with default board state (demo data)
    this.boardState = {
      "2,2,-4": { id: "blue_1", name: "Senior Dev", team: "Blue", hp: 100, maxHp: 100, attackPower: 45, defensePower: 45, movementRange: 2, skills: [{ name: "Debug", description: "Heals an ally for 20 HP" }] },
      "6,4,-10": { id: "red_1", name: "Hostile Takeover", team: "Red", hp: 150, maxHp: 150, attackPower: 60, defensePower: 60, movementRange: 1 }
    };
  }

  /**
   * Retrieves the singleton instance of the GameStateManager.
   */
  public static getInstance(): GameStateManager {
    if (!GameStateManager.instance) {
      GameStateManager.instance = new GameStateManager();
      GameStateManager.instance.incomingWarnings = WaveSpawner.getWarnings(1, 1, 5);
    }
    return GameStateManager.instance;
  }

  public log(msg: string) {
    const time = new Date().toLocaleTimeString([], { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    this.logs.unshift({ id: Math.random().toString(36).substring(7), time, msg, turn: this.globalTurn });
    if (this.logs.length > 50) this.logs.pop();
    this.emit('stateUpdated', this.getState());
  }

  private spawnRedUnits() {
    const spawns = WaveSpawner.getSpawns(this.currentQuarter, this.turnNumber);
    for (let i = 0; i < spawns.length; i++) {
      const spawn = spawns[i];
      const coord = `${spawn.q},${spawn.r},${spawn.s}`;
      const template = RedTemplates[spawn.templateId];
      if (!this.boardState[coord]) {
        this.boardState[coord] = {
          id: `red_spawn_${Date.now()}_${i}`,
          name: template.name,
          team: "Red",
          hp: template.hp, maxHp: template.hp,
          attackPower: template.attack, defensePower: template.attack,
          movementRange: 1
        };
        this.log(`WARNING: ${template.name} spawned in Sector ${coord}`);
      }
    }
  }

  /**
   * Purchases an upgrade using the budget.
   */
  public buyUpgrade(cost: number, buffType: 'hp' | 'atk') {
    if (this.budget >= cost) {
      this.budget -= cost;
      Object.values(this.boardState).forEach(unit => {
        if (unit && unit.team === 'Blue') {
          if (buffType === 'hp') {
             unit.maxHp += 20;
             unit.hp += 20;
          } else if (buffType === 'atk') {
             unit.attackPower += 10;
             unit.defensePower += 10;
          }
        }
      });
      this.log(`Purchased ${buffType.toUpperCase()} Upgrade.`);
      this.emit('stateUpdated', this.getState());
    }
  }

  /**
   * Purchases a new unit and adds it to the roster
   */
  public buyUnit(cost: number, unitId: string) {
    if (this.budget >= cost) {
      this.budget -= cost;
      
      // In a real app, we'd add this to a dynamic roster array in state.
      // For now, we'll just emit an event to trigger UI updates, but since blueTeamRoster is an array,
      // we can push to it if we import it, or we can just let App.tsx handle it or ignore it and rely on a state array.
      // Let's add it to an unlockedUnits array in state so the UI knows.
      this.unlockedUnits.push(unitId);
      this.log(`Recruited new unit: ${unitId}`);
      this.emit('stateUpdated', this.getState());
    }
  }
  public nextTurn() {
    this.lastSnapshot = null;
    if (this.currentTurn === 'Blue') {
      this.currentTurn = 'Red';
      this.spawnRedUnits();
      this.negativeMedia += 15; // Red actions passively increase negative media
      
      // Let RedAI handle the turn and call nextTurn() when done
      import('./RedAI').then(({ RedAI }) => {
        RedAI.executeTurn(this);
      });
    } else {
      this.currentTurn = 'Blue';
      this.turnNumber += 1;
      this.globalTurn += 1;
      
      const event = gameEvents.find(e => e.turnTrigger === this.globalTurn);
      if (event) {
        this.activeEvent = event;
        this.log(`CRISIS EVENT: ${event.title}`);
        this.emit('eventTriggered', event);
      }
      
      if (this.turnNumber > this.turnsPerQuarter) {
        this.turnNumber = 1;
        this.currentQuarter += 1;
        
        if (this.currentQuarter <= this.maxQuarters) {
           this.budget += 1000;
           this.emit('quarterEnded', this.currentQuarter);
           this.log(`Quarter ${this.currentQuarter - 1} Ended. Locker Room Briefing initiated. +$1,000 Budget.`);
        }
      }
      
      this.incomingWarnings = WaveSpawner.getWarnings(this.currentQuarter, this.turnNumber, this.turnsPerQuarter);
    }

    // Check for end of game
    if (this.currentQuarter > this.maxQuarters) {
      this.emit('gameOver', this.blueReputation > this.redReputation ? 'Blue' : 'Red');
      return;
    }

    // Reset action points for the new turn, applying negative media penalty
    const apPenalty = Math.floor(this.negativeMedia / 50);
    this.actionPoints = Math.max(1, this.maxActionPoints - apPenalty);
    if (apPenalty > 0 && this.currentTurn === 'Blue') {
      this.log(`Corporate Panic: Lost ${apPenalty} Action Point(s) due to Negative Media!`);
    }

    // Trigger end-of-turn / start-of-turn effects here
    this.emit('turnChanged', {
      currentTurn: this.currentTurn,
      currentQuarter: this.currentQuarter,
      turnNumber: this.turnNumber,
      actionPoints: this.actionPoints
    });

    if (this.currentTurn === 'Blue') {
      this.log(`${this.currentTurn} Team's Turn Started. Quarter ${this.currentQuarter}, Turn ${this.turnNumber}`);
    } else {
      this.log(`Red Team is taking action...`);
    }
    
    this.emit('stateUpdated', this.getState());
  }

  /**
   * Reveals an area on the grid.
   */
  public revealArea(centerCoord: string, radius: number) {
    const [cq, cr, cs] = centerCoord.split(',').map(Number);
    for (let q = -radius; q <= radius; q++) {
      for (let r = Math.max(-radius, -q - radius); r <= Math.min(radius, -q + radius); r++) {
        const s = -q - r;
        this.scannedHexes.add(`${cq + q},${cr + r},${cs + s}`);
      }
    }
    this.emit('stateUpdated', this.getState());
  }

  /**
   * PR Specialist skill: Spin Control / Press Release
   */
  public reduceNegativeMedia(amount: number) {
    this.negativeMedia = Math.max(0, this.negativeMedia - amount);
    this.emit('stateUpdated', this.getState());
  }

  /**
   * PR Specialist skill: Increase Corporate Reputation
   */
  public increaseReputation(amount: number) {
    this.blueReputation += amount;
    this.emit('stateUpdated', this.getState());
  }

  /**
   * Legal Counsel skill: Compliance Shield
   */
  public addEndzoneShield() {
    this.endzoneShields += 1;
    this.emit('stateUpdated', this.getState());
  }

  /**
   * Saves a snapshot of the current state before an action.
   */
  private saveSnapshot() {
    this.lastSnapshot = {
      budget: this.budget,
      actionPoints: this.actionPoints,
      boardState: JSON.parse(JSON.stringify(this.boardState)),
      scannedHexes: new Set(this.scannedHexes),
      unlockedUnits: [...this.unlockedUnits],
      negativeMedia: this.negativeMedia,
      endzoneShields: this.endzoneShields,
      blueReputation: this.blueReputation,
      threatsNeutralized: this.threatsNeutralized,
      unitActions: { ...this.unitActions },
      logs: [...this.logs]
    };
  }

  /**
   * Reverts the last action performed during the current turn.
   */
  public revertLastAction() {
    if (this.currentTurn !== 'Blue' || !this.lastSnapshot) return false;
    
    // The player's AP must be sufficient to afford the penalty. 
    // They get their spent AP refunded by restoring the snapshot, but we charge 1 AP.
    if (this.lastSnapshot.actionPoints < 1) return false;
    
    this.budget = this.lastSnapshot.budget;
    this.actionPoints = Math.max(0, this.lastSnapshot.actionPoints - 1);
    this.boardState = JSON.parse(JSON.stringify(this.lastSnapshot.boardState));
    this.scannedHexes = new Set(this.lastSnapshot.scannedHexes);
    this.unlockedUnits = [...this.lastSnapshot.unlockedUnits];
    this.negativeMedia = this.lastSnapshot.negativeMedia;
    this.endzoneShields = this.lastSnapshot.endzoneShields;
    this.blueReputation = this.lastSnapshot.blueReputation;
    this.threatsNeutralized = this.lastSnapshot.threatsNeutralized;
    this.unitActions = { ...this.lastSnapshot.unitActions };
    this.logs = [...this.lastSnapshot.logs];
    
    this.lastSnapshot = null; // Can only undo once
    this.log(`SYSTEM: Last action cancelled (AP Penalty Applied)`);
    
    this.emit('boardUpdated', this.boardState);
    this.emit('stateUpdated', this.getState());
    return true;
  }

  /**
   * Performs an action using action points.
   */
  public useActionPoint(cost: number = 1): boolean {
    if (this.currentTurn === 'Red') return true;
    if (this.actionPoints >= cost) {
      this.saveSnapshot();
      this.actionPoints -= cost;
      this.emit('stateUpdated', this.getState());
      return true;
    }
    return false;
  }

  /**
   * Moves a unit from one hex to another.
   */
  public moveUnit(fromCoord: string, toCoord: string) {
    const unit = this.boardState[fromCoord];
    if (unit && !this.boardState[toCoord]) {
      if (this.useActionPoint()) {
        this.boardState[toCoord] = unit;
        delete this.boardState[fromCoord];
        if (unit.team === 'Blue') {
          unit.actionsPerformed = (unit.actionsPerformed || 0) + 1;
          this.unitActions[unit.name] = (this.unitActions[unit.name] || 0) + 1;
        }
        this.emit('boardUpdated', this.boardState);
        this.log(`Unit ${unit.name} moved to ${toCoord}`);
        
        // Check for endzone (Red reaching the bottom edge)
        if (unit.team === 'Red') {
          const [q, r, s] = toCoord.split(',').map(Number);
          // Assuming bottom rows are around r >= 8 (if rows=10, 0-9)
          // We can just check if r is large enough, or pass maxRows
          // For simplicity, let's say r >= 8 is endzone
          if (r >= 8) {
            if (this.endzoneShields > 0) {
              this.log(`SHIELD ACTIVATED: ${unit.name} hit a Compliance Shield in the Endzone! Unit destroyed.`);
              this.endzoneShields -= 1;
            } else {
              this.log(`CRITICAL: ${unit.name} breached the Endzone!`);
              const oldRep = this.blueReputation;
              this.blueReputation = Math.max(0, this.blueReputation - unit.attackPower * 50);
              if (this.blueReputation < 20 && oldRep >= 20) {
                 this.emit('reputationCritical');
              }
              this.negativeMedia += 30; // Massive negative media penalty
            }
            delete this.boardState[toCoord];
            this.emit('boardUpdated', this.boardState);
            this.emit('stateUpdated', this.getState());
          }
        }
      }
    }
  }

  /**
   * Resolves a crisis event based on the selected option index.
   */
  public resolveEvent(optionIndex: number) {
    if (!this.activeEvent) return;
    const option = this.activeEvent.options[optionIndex];
    
    if (option.effect.blueDefenseMod) this.blueDefenseModifier += option.effect.blueDefenseMod;
    if (option.effect.blueAttackMod) this.blueAttackModifier += option.effect.blueAttackMod;
    if (option.effect.redAttackMod) this.redAttackModifier += option.effect.redAttackMod;
    if (option.effect.reputationMod) {
        const oldRep = this.blueReputation;
        this.blueReputation += option.effect.reputationMod;
        if (this.blueReputation < 20 && oldRep >= 20) {
            this.emit('reputationCritical');
        }
    }
    if (option.effect.budgetMod) this.budget += option.effect.budgetMod;

    this.log(`Board Directive Executed: ${option.text}`);
    this.activeEvent = null;
    this.emit('eventResolved');
    this.emit('stateUpdated', this.getState());
  }

  /**
   * Resolves combat between an attacker and a defender.
   */
  public addShields(amount: number) {
    this.endzoneShields += amount;
    this.emit("stateUpdated", this.getState());
  }
  public increaseBudget(amount: number) {
    this.budget += amount;
    this.emit("stateUpdated", this.getState());
  }

  public resolveCombat(attackerCoord: string, defenderCoord: string) {
    const attacker = this.boardState[attackerCoord];
    const defender = this.boardState[defenderCoord];

    if (!attacker || !defender) return;

    if (this.useActionPoint(1)) {
      // Apply modifiers
      const atkMod = attacker.team === 'Blue' ? this.blueAttackModifier : this.redAttackModifier;
      const defMod = defender.team === 'Blue' ? this.blueDefenseModifier : 1.0;

      // RNG variance +/- 10%
      const variance = (Math.random() * 0.2) - 0.1;
      const effectiveAttack = attacker.attackPower * atkMod;
      const effectiveDefense = defender.defensePower * defMod;
      const baseDamage = effectiveAttack - (effectiveDefense * 0.5); // Simple mitigation
      const damage = Math.max(1, Math.floor(baseDamage * (1 + variance)));

      defender.hp -= damage;
      this.log(`COMBAT: ${attacker.name} hit ${defender.name} for ${damage} dmg.`);
      
      this.emit('combatVisual', { attackerCoord, defenderCoord, isLaser: attacker.name === 'SOC Analyst' });

      if (attacker.team === 'Blue') {
        attacker.actionsPerformed = (attacker.actionsPerformed || 0) + 1;
        this.unitActions[attacker.name] = (this.unitActions[attacker.name] || 0) + 1;
      }

      if (defender.hp <= 0) {
        this.log(`Unit ${defender.name} was Overwhelmed.`);
        if (defender.team === 'Red') {
          this.threatsNeutralized += 1;
          if (attacker.team === 'Blue') {
            attacker.xp = (attacker.xp || 0) + 1;
            const requiredXp = [3, 6, 10, 15, 21];
            const currentLevel = attacker.level || 0;
            if (currentLevel < requiredXp.length && attacker.xp >= requiredXp[currentLevel]) {
              attacker.level = currentLevel + 1;
              attacker.maxHp = Math.ceil(attacker.maxHp * 1.05);
              attacker.hp = Math.ceil(attacker.hp * 1.05);
              attacker.attackPower = Math.ceil(attacker.attackPower * 1.05);
              attacker.defensePower = Math.ceil(attacker.defensePower * 1.05);
              this.log(`VETERANCY: ${attacker.name} leveled up to Rank ${attacker.level}! Stats +5%.`);
            }
          }
        }
        this.emit('unitDestroyed', { coord: defenderCoord, unit: defender });
        // Delay removal so animation can play
        setTimeout(() => {
          delete this.boardState[defenderCoord];
          this.emit('boardUpdated', this.boardState);
          this.emit('stateUpdated', this.getState());
        }, 500);
      } else {
        this.emit('boardUpdated', this.boardState);
        this.emit('stateUpdated', this.getState());
      }
    } else {
      this.log(`Action failed: Insufficient Action Points.`);
    }
  }

  /**
   * Returns a snapshot of the current state.
   */
  public getState() {
    return {
      currentTurn: this.currentTurn,
      currentQuarter: this.currentQuarter,
      turnNumber: this.turnNumber,
      turnsPerQuarter: this.turnsPerQuarter,
      budget: this.budget,
      actionPoints: this.actionPoints,
      boardState: { ...this.boardState },
      scannedHexes: new Set(this.scannedHexes),
      unlockedUnits: [...this.unlockedUnits],
      activeEvent: this.activeEvent,
      incomingWarnings: [...this.incomingWarnings],
      negativeMedia: this.negativeMedia,
      endzoneShields: this.endzoneShields,
      blueReputation: this.blueReputation,
      redReputation: this.redReputation,
      threatsNeutralized: this.threatsNeutralized,
      unitActions: this.unitActions,
      logs: [...this.logs]
    };
  }
}

export const gameState = GameStateManager.getInstance();

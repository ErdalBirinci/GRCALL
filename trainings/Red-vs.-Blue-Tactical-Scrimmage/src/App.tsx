/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Clock, Shield, Activity, Users, ChevronRight, ChevronDown, Info, Volume2, VolumeX, Grid, Undo2, Lightbulb, Star } from 'lucide-react';
import { gameState } from './lib/GameStateManager';
import { blueTeamRoster } from './lib/BlueTeamUnits';
import { AudioManager } from './lib/AudioManager';
import { DialogueManager } from './vanilla-dialogue/DialogueManager';
import './vanilla-dialogue/DialogueManager.css';

interface Hex {
  q: number;
  r: number;
  s: number;
  x: number;
  y: number;
  points: string;
}

function generateHexGrid(rows: number, cols: number, hexRadius: number): Hex[] {
  const hexes: Hex[] = [];
  const hexWidth = Math.sqrt(3) * hexRadius;
  const hexHeight = 2 * hexRadius;

  for (let row = -1; row < rows + 2; row++) {
    const qOffset = Math.floor(row / 2);
    for (let col = -1; col < cols + 2; col++) {
      const q = col - qOffset;
      const r = row;
      const s = -q - r;

      const x = hexRadius * Math.sqrt(3) * (q + r / 2) + hexWidth / 2;
      const y = hexRadius * 3 / 2 * r + hexHeight / 2;

      const points: string[] = [];
      for (let i = 0; i < 6; i++) {
        const angle_deg = 60 * i - 30;
        const angle_rad = (Math.PI / 180) * angle_deg;
        const px = x + hexRadius * Math.cos(angle_rad);
        const py = y + hexRadius * Math.sin(angle_rad);
        points.push(`${px.toFixed(2)},${py.toFixed(2)}`);
      }

      hexes.push({ q, r, s, x, y, points: points.join(' ') });
    }
  }
  return hexes;
}

async function generateCompletionHash(score: number, rep: number, threats: number): Promise<string> {
  const encoder = new TextEncoder();
  const salt = "GRCHUB_CISO_SIM_2024";
  const dateStr = new Date().toISOString().split('T')[0];
  const data = `${salt}|${dateStr}|${score}|${rep}|${threats}`;
  const buffer = encoder.encode(data);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function getTacticalAdvice(state: any): string {
  if (state.currentTurn !== 'Blue') {
    return 'Red team is processing its move. Wait for your turn.';
  }

  const redUnits = Object.entries(state.boardState).filter(([_, u]: [string, any]) => u.team === 'Red');
  const blueUnits = Object.entries(state.boardState).filter(([_, u]: [string, any]) => u.team === 'Blue');

  const apts = redUnits.filter(([_, u]: [string, any]) => u.name.includes('APT'));
  if (apts.length > 0) {
    return 'Critical Threat: APT Boss detected! Focus all firepower on it immediately.';
  }

  const threatsNearEndzone = redUnits.filter(([coord, _]: [string, any]) => {
    const r = parseInt(coord.split(',')[1] || '0', 10);
    return r >= 6;
  });
  if (threatsNearEndzone.length > 0) {
    return 'Warning: Red units are approaching the Endzone. Deploy defenders or use shields to protect the bottom edge.';
  }

  const ransomware = redUnits.filter(([_, u]: [string, any]) => u.name.includes('Ransomware'));
  if (ransomware.length > 0) {
    return 'Target Suggestion: Destroy Ransomware Nodes before they encrypt critical systems.';
  }

  const worms = redUnits.filter(([_, u]: [string, any]) => u.name.includes('Worm'));
  if (worms.length > 0) {
    return 'Target Suggestion: Worm Instances deal heavy damage. Take them out with heavy attacks.';
  }

  if (state.actionPoints === 0) {
    return 'You are out of Action Points. End your turn or wait for the timer to expire.';
  }

  if (blueUnits.length < 3 && state.budget >= 1000) {
    return 'You have a high budget. Consider deploying new units from your roster on the left.';
  }

  if (redUnits.length > 0) {
    return 'Engage the remaining threats on the board. Make use of your units\' skills.';
  }

  return 'No immediate threats. Position your units defensively or stockpile resources.';
}

const Tooltip = ({ children, content, hotkey, position = 'bottom' }: { children: React.ReactNode, content: string, hotkey?: string, position?: 'top' | 'bottom' }) => {
  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className={`absolute ${position === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2'} whitespace-nowrap z-[100] px-3 py-1.5 bg-slate-800 text-black text-xs rounded shadow-lg flex items-center gap-2 font-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-slate-700 pointer-events-none`}>
        {content}
        {hotkey && <span className="px-1.5 py-0.5 bg-slate-700 rounded text-[10px] font-mono tracking-widest text-slate-800 border border-slate-600">{hotkey}</span>}
      </div>
    </div>
  );
};

export default function App() {
  const [turnTimer, setTurnTimer] = useState(45);
  const gridContainerRef = useRef<HTMLElement>(null);
  const [gridDimensions, setGridDimensions] = useState({ width: 800, height: 600 });
  const [hexRadius, setHexRadius] = useState(36);
  const [state, setState] = useState(gameState.getState());

  const [dragState, setDragState] = useState<{
    unit: typeof blueTeamRoster[0];
    x: number;
    y: number;
    isDragging: boolean;
    originX: number;
    originY: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const [selectedUnitCoord, setSelectedUnitCoord] = useState<string | null>(null);
  const [reachableHexes, setReachableHexes] = useState<Set<string>>(new Set());
  const [contextMenu, setContextMenu] = useState<{ coord: string; x: number; y: number; unit: any } | null>(null);
  const [activeSkill, setActiveSkill] = useState<any | null>(null);
  const [skillTargetHexes, setSkillTargetHexes] = useState<Set<string>>(new Set());
  const [isBriefingOpen, setIsBriefingOpen] = useState(false);
  const [visualEffects, setVisualEffects] = useState<any[]>([]);
  const [dyingUnits, setDyingUnits] = useState<Set<string>>(new Set());
  const [gameOverResult, setGameOverResult] = useState<'Blue' | 'Red' | null>(null);
  const [completionHash, setCompletionHash] = useState<string | null>(null);
  const [collapsedTurns, setCollapsedTurns] = useState<Set<number>>(new Set());
  const [showGridCoords, setShowGridCoords] = useState(false);
  const [hoveredUnitInfo, setHoveredUnitInfo] = useState<{ unit: any; x: number; y: number } | null>(null);
  const [isIntroRunning, setIsIntroRunning] = useState(true);
  const dialogueInitialized = useRef(false);

  useEffect(() => {
    if (dialogueInitialized.current) return;
    dialogueInitialized.current = true;

    const introSequence = [
      { speakerName: 'Cmdr. Reynolds (Blue Coach)', side: 'right', text: 'Listen up! The Red Team is about to initiate a full-scale tactical assault on our grid. We have 4 quarters to survive this scrimmage.', rightAvatarImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Reynolds&backgroundColor=1e3a8a' },
      { speakerName: 'You (Tactical Commander)', side: 'left', text: 'I am reviewing the roster. I have SOC Analysts and Network Engineers ready for deployment.', leftAvatarImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Commander&backgroundColor=0f172a' },
      { speakerName: 'Cmdr. Reynolds (Blue Coach)', side: 'right', text: 'Tech alone will not win this. Red Team will use ransomware and insider threats to damage our Corporate Reputation HP. Deploy your Legal Counsel to cast compliance shields, and use your PR Specialists to heal our reputation.', rightAvatarImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Reynolds&backgroundColor=1e3a8a' },
      { speakerName: 'You (Tactical Commander)', side: 'left', text: 'Understood. Managing action points between tech defense and corporate image.', leftAvatarImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Commander&backgroundColor=0f172a' },
      { speakerName: 'Cmdr. Reynolds (Blue Coach)', side: 'right', text: 'The Red Team moves in the fog of war. Anticipate their attacks, hold the line of scrimmage, and do not let them reach the Endzone. Deploy your units!', rightAvatarImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Reynolds&backgroundColor=1e3a8a' }
    ];

    const dialogueManager = new DialogueManager(introSequence, () => {
      setIsIntroRunning(false);
    });

    return () => {
      // Cleanup if unmounted before intro finishes
      if (dialogueManager && dialogueManager.overlay && dialogueManager.overlay.parentNode) {
        dialogueManager.overlay.parentNode.removeChild(dialogueManager.overlay);
      }
      dialogueInitialized.current = false;
    };
  }, []);

  const toggleTurnCollapse = (turn: number) => {
    setCollapsedTurns(prev => {
      const next = new Set(prev);
      if (next.has(turn)) next.delete(turn);
      else next.add(turn);
      return next;
    });
  };

  const groupedLogs = React.useMemo(() => {
    const groups: Record<number, any[]> = {};
    state.logs.forEach((log: any) => {
      if (!groups[log.turn]) groups[log.turn] = [];
      groups[log.turn].push(log);
    });
    return Object.entries(groups)
      .sort((a, b) => Number(b[0]) - Number(a[0]))
      .map(([turn, logs]) => ({ turn: Number(turn), logs }));
  }, [state.logs]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      setGridDimensions({ width, height });
    });

    if (gridContainerRef.current) {
      observer.observe(gridContainerRef.current);
    }

    const handleStateUpdate = (newState: any) => {
      setState(newState);
    };
    const handleQuarterEnded = () => {
      setIsBriefingOpen(true);
    };
    const handleGameOver = async (winner: 'Blue' | 'Red') => {
      setGameOverResult(winner);
      const hash = await generateCompletionHash(state.blueReputation - state.redReputation, state.blueReputation, state.threatsNeutralized);
      setCompletionHash(hash);
    };
    
    const handleReputationCritical = () => {
      AudioManager.getInstance().play('klaxon');
    };
    
    const handleCombatVisual = ({ attackerCoord, defenderCoord, isLaser }: any) => {
      AudioManager.getInstance().play('attack');
      if (isLaser) {
        const id = `laser-${Date.now()}`;
        setVisualEffects(prev => [...prev, { id, type: 'laser', startCoord: attackerCoord, endCoord: defenderCoord, timestamp: Date.now() }]);
        setTimeout(() => {
          setVisualEffects(prev => prev.filter(e => e.id !== id));
        }, 500);
      }
    };

    const handleUnitDestroyed = ({ coord }: any) => {
      setDyingUnits(prev => new Set(prev).add(coord));
      setTimeout(() => {
        setDyingUnits(prev => {
          const next = new Set(prev);
          next.delete(coord);
          return next;
        });
      }, 500);
    };

    gameState.on('stateUpdated', handleStateUpdate);
    gameState.on('quarterEnded', handleQuarterEnded);
    gameState.on('combatVisual', handleCombatVisual);
    gameState.on('unitDestroyed', handleUnitDestroyed);
    gameState.on('reputationCritical', handleReputationCritical);
    gameState.on('gameOver', handleGameOver);

    return () => {
      observer.disconnect();
      gameState.off('stateUpdated', handleStateUpdate);
      gameState.off('quarterEnded', handleQuarterEnded);
      gameState.off('combatVisual', handleCombatVisual);
      gameState.off('unitDestroyed', handleUnitDestroyed);
      gameState.off('reputationCritical', handleReputationCritical);
      gameState.off('gameOver', handleGameOver);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch(e.key.toLowerCase()) {
        case 'enter':
          gameState.nextTurn();
          break;
        case 'g':
          setShowGridCoords(prev => !prev);
          break;
        case '=':
        case '+':
          setHexRadius(r => Math.min(r + 6, 80));
          break;
        case '-':
          setHexRadius(r => Math.max(r - 6, 16));
          break;
        case 'z':
          gameState.revertLastAction();
          break;
        case 'm':
          AudioManager.getInstance().toggleMute();
          setState(prev => ({...prev}));
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hexWidth = Math.sqrt(3) * hexRadius;
  const hexHeight = 2 * hexRadius;
  const cols = Math.ceil(gridDimensions.width / hexWidth);
  const rows = Math.ceil(gridDimensions.height / (hexHeight * 0.75));
  const hexes = generateHexGrid(rows, cols, hexRadius);

  const handleZoomIn = () => setHexRadius(r => Math.min(r + 6, 80));
  const handleZoomOut = () => setHexRadius(r => Math.max(r - 6, 16));

  const calculateVisibleHexes = () => {
    const visible = new Set<string>();
    const cubeDirections = [
      [1, 0, -1], [1, -1, 0], [0, -1, 1], [-1, 0, 1], [-1, 1, 0], [0, 1, -1]
    ];
    
    // Add scanned hexes
    state.scannedHexes?.forEach(coord => visible.add(coord));
    
    Object.entries(state.boardState).forEach(([coord, unit]) => {
      const u = unit as any;
      if (u && u.team === 'Blue') {
        const [uq, ur, us] = coord.split(',').map(Number);
        
        hexes.forEach(hex => {
          const dist = Math.max(Math.abs(hex.q - uq), Math.abs(hex.r - ur), Math.abs(hex.s - us));
          if (dist <= 2) {
            visible.add(`${hex.q},${hex.r},${hex.s}`);
          }
        });
      }
    });
    return visible;
  };
  const visibleHexes = calculateVisibleHexes();

  const calculateReachableHexes = (startCoord: string, range: number) => {
    const reachable = new Set<string>();
    const queue = [{ coord: startCoord, dist: 0 }];
    
    const cubeDirections = [
      [1, 0, -1], [1, -1, 0], [0, -1, 1], [-1, 0, 1], [-1, 1, 0], [0, 1, -1]
    ];

    const validHexSet = new Set(hexes.map(h => `${h.q},${h.r},${h.s}`));

    while (queue.length > 0) {
      const { coord, dist } = queue.shift()!;
      if (dist >= range) continue;
      
      const [q, r, s] = coord.split(',').map(Number);
      for (const [dq, dr, ds] of cubeDirections) {
        const nextCoord = `${q + dq},${r + dr},${s + ds}`;
        
        if (!reachable.has(nextCoord) && validHexSet.has(nextCoord)) {
          if (!state.boardState[nextCoord]) {
            reachable.add(nextCoord);
            queue.push({ coord: nextCoord, dist: dist + 1 });
          }
        }
      }
    }
    return reachable;
  };

  const calculateTargetHexes = (startCoord: string, range: number) => {
    const reachable = new Set<string>();
    const queue = [{ coord: startCoord, dist: 0 }];
    
    const cubeDirections = [
      [1, 0, -1], [1, -1, 0], [0, -1, 1], [-1, 0, 1], [-1, 1, 0], [0, 1, -1]
    ];

    const validHexSet = new Set(hexes.map(h => `${h.q},${h.r},${h.s}`));

    while (queue.length > 0) {
      const { coord, dist } = queue.shift()!;
      if (dist >= range) continue;
      
      const [q, r, s] = coord.split(',').map(Number);
      for (const [dq, dr, ds] of cubeDirections) {
        const nextCoord = `${q + dq},${r + dr},${s + ds}`;
        
        if (!reachable.has(nextCoord) && validHexSet.has(nextCoord)) {
          reachable.add(nextCoord);
          queue.push({ coord: nextCoord, dist: dist + 1 });
        }
      }
    }
    return reachable;
  };

  const handleHexContextMenu = (coord: string, e: React.MouseEvent) => {    e.preventDefault();    const unit = state.boardState[coord];    if (unit) setContextMenu({ coord, x: e.clientX, y: e.clientY, unit });  };

  const handleHexClick = (coord: string, e: React.MouseEvent) => {
    if (isIntroRunning) return;
    const unit = state.boardState[coord];
    
    if (activeSkill && contextMenu) {
      if (skillTargetHexes.has(coord)) {
        if (activeSkill.name === 'Deep Scan') {
          if (gameState.useActionPoint(1)) {
            gameState.revealArea(coord, 2);
            gameState.log(`Unit ${contextMenu.unit.name} used Deep Scan on Sector ${coord}`);
          } else {
            gameState.log(`Action failed: Insufficient Action Points.`);
          }
        } else if (unit && unit.team !== contextMenu.unit.team) {
          gameState.resolveCombat(contextMenu.coord, coord);
          gameState.log(`Unit ${contextMenu.unit.name} used ${activeSkill.name} to attack ${unit.name} at Sector ${coord}`);
        } else {
          if (gameState.useActionPoint(1)) {
            gameState.log(`Unit ${contextMenu.unit.name} used ${activeSkill.name} on Sector ${coord}`);
            gameState.emit('stateUpdated', gameState.getState());
          } else {
            gameState.log(`Action failed: Insufficient Action Points.`);
          }
        }
        setActiveSkill(null);
        setSkillTargetHexes(new Set());
        setContextMenu(null);
        setSelectedUnitCoord(null);
        setReachableHexes(new Set());
      } else {
        setActiveSkill(null);
        setSkillTargetHexes(new Set());
        setContextMenu(null);
      }
      return;
    }

    if (selectedUnitCoord) {
      if (reachableHexes.has(coord)) {
        gameState.moveUnit(selectedUnitCoord, coord);
        setSelectedUnitCoord(null);
        setReachableHexes(new Set());
        setContextMenu(null);
      } else if (unit && unit.team === 'Blue') {
        setSelectedUnitCoord(coord);
        setReachableHexes(calculateReachableHexes(coord, unit.movementRange));
        setContextMenu({ coord, x: e.clientX, y: e.clientY, unit });
      } else {
        setSelectedUnitCoord(null);
        setReachableHexes(new Set());
        setContextMenu(null);
      }
    } else {
      if (unit && unit.team === 'Blue') {
        setSelectedUnitCoord(coord);
        setReachableHexes(calculateReachableHexes(coord, unit.movementRange));
        setContextMenu({ coord, x: e.clientX, y: e.clientY, unit });
      } else {
        setContextMenu(null);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent, unit: typeof blueTeamRoster[0]) => {
    if (isIntroRunning) return;
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setDragState({
      unit,
      x: rect.left,
      y: rect.top,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      originX: rect.left,
      originY: rect.top,
      isDragging: true
    });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState || !dragState.isDragging) return;
    setDragState(prev => prev ? { ...prev, x: e.clientX - prev.offsetX, y: e.clientY - prev.offsetY } : null);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragState || !dragState.isDragging) return;
    
    const elements = document.elementsFromPoint(e.clientX, e.clientY);
    const dropTarget = elements.find(el => el.hasAttribute('data-coordinate'));
    const coord = dropTarget?.getAttribute('data-coordinate');
    
    let deployed = false;
    if (coord) {
      const [q, r, s] = coord.split(',').map(Number);
      if (r >= rows - 2) {
        if (!state.boardState[coord]) {
          if (gameState.useActionPoint(dragState.unit.actionCost)) {
            gameState.boardState[coord] = {
              id: dragState.unit.id + '_' + Date.now(),
              name: dragState.unit.name,
              team: 'Blue',
              hp: dragState.unit.hp,
              maxHp: dragState.unit.maxHp,
              attackPower: dragState.unit.defensePower, // Using defensePower for attackPower as fallback for blue units since they only have defensePower in schema, but for consistency maybe 0 or defensePower
              defensePower: dragState.unit.defensePower,
              movementRange: dragState.unit.movementRange,
              skills: dragState.unit.skills
            };
            gameState.log(`Deployed ${dragState.unit.name} to Sector ${coord}`);
            gameState.emit('stateUpdated', gameState.getState());
            AudioManager.getInstance().play('place');
            deployed = true;
          } else {
            gameState.log(`Deployment failed: Insufficient Action Points.`);
          }
        } else {
          gameState.log(`Deployment failed: Sector occupied.`);
        }
      } else {
        gameState.log(`Deployment failed: Must deploy in bottom 2 rows.`);
      }
    }
    
    if (deployed) {
      setDragState(null);
    } else {
      setDragState(prev => prev ? { ...prev, isDragging: false, x: prev.originX, y: prev.originY } : null);
      setTimeout(() => setDragState(null), 300);
    }
  };

  let currentPhaseText = 'Command Phase';
  let phaseColor = 'text-blue-600 bg-blue-100';
  
  if (state.currentTurn === 'Red') {
    currentPhaseText = 'Red AI Processing';
    phaseColor = 'text-red-600 bg-red-100';
  } else if (dragState?.isDragging) {
    currentPhaseText = 'Deployment Phase';
    phaseColor = 'text-purple-600 bg-purple-100';
  } else if (activeSkill) {
    currentPhaseText = 'Targeting Phase';
    phaseColor = 'text-amber-600 bg-amber-100';
  }

  return (
    <div 
      className="flex flex-col w-full h-screen bg-[#F8FAFC] text-[#0F172A] font-sans border-[8px] border-black overflow-hidden shadow-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Top Scoreboard */}
      <header className="h-16 w-full flex items-center justify-between px-8 bg-white border-b-[4px] border-black z-10 shrink-0">
        <div className="flex items-center space-x-12">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest flex items-center gap-1">
              <Shield className="w-3 h-3 text-[#2563EB]" /> Blue Corporate Reputation
            </span>
            <div className="flex items-center space-x-3 mt-1">
              <div className="w-32 h-4 border-2 border-black bg-white overflow-hidden">
                <div className="h-full bg-[#2563EB]" style={{ width: `${Math.max(0, Math.min(100, (state.blueReputation / 10000) * 100))}%` }}></div>
              </div>
              <span className="text-xl font-heading tracking-widest">{state.blueReputation.toLocaleString()} HP</span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest flex items-center gap-1 flex-row-reverse">
              <Activity className="w-3 h-3 text-[#EF4444]" /> Red Corporate Reputation
            </span>
            <div className="flex items-center space-x-3 mt-1 flex-row-reverse">
              <span className="text-xl font-heading tracking-widest">{state.redReputation.toLocaleString()} HP</span>
              <div className="w-32 h-4 border-2 border-black bg-white overflow-hidden">
                <div className="h-full bg-[#EF4444]" style={{ width: `${Math.max(0, Math.min(100, (state.redReputation / 10000) * 100))}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-800">FISCAL YEAR 2024</span>
            <span className={`text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded ${phaseColor}`}>
              {currentPhaseText}
            </span>
          </div>
          <span className="text-3xl font-heading tracking-widest">
            QUARTER {state.currentQuarter} <span className="text-slate-800">/ 4</span>
          </span>
          <div className="flex gap-4 mt-1">
            <span className="text-[10px] font-bold text-[#2563EB] tracking-widest">
              AP: {state.actionPoints} / {gameState.maxActionPoints}
            </span>
            <span className="text-[10px] font-bold text-emerald-600 tracking-widest">
              BUDGET: ${state.budget?.toLocaleString() || 0}
            </span>
            <span className="text-[10px] font-bold text-red-500 tracking-widest" title="Lose AP if this reaches 50+">
              NEG. MEDIA: {state.negativeMedia || 0}
            </span>
            <span className="text-[10px] font-bold text-indigo-500 tracking-widest">
              SHIELDS: {state.endzoneShields || 0}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <Tooltip content="Toggle Tactical Grid Coordinates" hotkey="G">
            <button 
              onClick={() => setShowGridCoords(prev => !prev)}
              className={`p-2 rounded-full transition-colors ${showGridCoords ? 'text-blue-600 bg-blue-50' : 'text-slate-700 hover:text-slate-600 hover:bg-slate-100'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
          </Tooltip>
          <Tooltip content={AudioManager.getInstance().isMuted ? "Unmute Audio" : "Mute Audio"} hotkey="M">
            <button 
              onClick={() => {
                 const audioManager = AudioManager.getInstance();
                 audioManager.toggleMute();
                 setState(prev => ({...prev}));
              }}
              className="p-2 text-slate-700 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              {AudioManager.getInstance().isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </Tooltip>

          {state.currentTurn === 'Blue' && (
            <Tooltip content="Cancel Last Move (Costs 1 AP)" hotkey="Z">
              <button 
                onClick={() => gameState.revertLastAction()}
                disabled={!gameState.lastSnapshot || gameState.actionPoints < 1}
                className="p-2 text-slate-700 hover:text-blue-600 rounded-full hover:bg-slate-100 transition-colors disabled:opacity-30 disabled:hover:text-slate-700 disabled:hover:bg-transparent"
              >
                <Undo2 className="w-5 h-5" />
              </button>
            </Tooltip>
          )}

          <div className="text-right">
            <span className="block text-[10px] font-bold text-slate-700 uppercase tracking-widest flex items-center justify-end gap-1">
              <Clock className="w-3 h-3" /> Turn Timer
            </span>
            <span className="text-2xl font-mono font-bold text-[#2563EB]">00:{turnTimer.toString().padStart(2, '0')}</span>
          </div>
          <Tooltip content="End Current Turn" hotkey="ENTER">
            <button 
              onClick={() => {
                if (!isIntroRunning) gameState.nextTurn();
              }}
              disabled={isIntroRunning}
              className={`comic-button px-5 py-2 text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform`}
            >
              End Turn ({state.currentTurn})
            </button>
          </Tooltip>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Blue Team Roster */}
        <aside className="w-64 bg-white border-r-[4px] border-black p-4 flex flex-col space-y-4 shrink-0 overflow-y-auto">
          <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2 mb-2">
            <Users className="w-4 h-4" />
            Blue Team Roster
          </h2>
          <div className="flex flex-col space-y-3">
            {/* Draggable Unit Cards */}
            {blueTeamRoster.filter(u => state.unlockedUnits?.includes(u.id)).map((unit, i) => (
              <div
                key={unit.id}
                onPointerDown={(e) => handlePointerDown(e, unit)}
                className={`p-3 comic-panel cursor-grab transition-opacity touch-none select-none ${
                  i === 0 ? "border-4 border-blue-500 bg-blue-50" : "border-4 border-black bg-white"
                } ${dragState?.unit.id === unit.id ? 'opacity-50' : 'opacity-100'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold">{unit.name}</span>
                  <span className={i === 0 
                    ? "bg-[#2563EB] text-black text-[9px] px-1.5 rounded" 
                    : "bg-slate-200 text-slate-600 text-[9px] px-1.5 rounded"}>
                    COST {unit.actionCost}
                  </span>
                </div>
                <div className="mt-2 text-[10px] text-slate-600">Role: {unit.role}</div>
                <div className="mt-2 flex justify-between text-[10px] font-bold">
                  <span className="text-blue-700">HP {unit.hp}</span>
                  <span className="text-emerald-600">DEF {unit.defensePower}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto p-4 border-4 border-black bg-white comic-text">
            <p className="text-[10px] text-slate-700 text-center italic uppercase tracking-tighter">Drag units onto the grid to deploy strategies</p>
          </div>
        </aside>

        {/* Center Container: SVG Hex Grid Area */}
        <section 
          ref={gridContainerRef}
          className="flex-1 bg-slate-100 relative overflow-hidden"
        >
          <div className="absolute top-4 left-4 flex space-x-2 z-20 pointer-events-none">
            <span className="px-2 py-1 comic-panel text-[11px] font-bold uppercase comic-text tracking-widest text-slate-800 shadow-sm pointer-events-auto">
              Tactical Grid: Site A
            </span>
          </div>

          <svg width="100%" height="100%" className="absolute inset-0 z-10">
            {hexes.map((hex: any) => {
              const coord = `${hex.q},${hex.r},${hex.s}`;
              const unit = state.boardState[coord];
              const isSelected = selectedUnitCoord === coord;
              const isReachable = reachableHexes.has(coord);
              const isTarget = skillTargetHexes.has(coord);
              const isVisible = visibleHexes.has(coord);
              
              let fill = 'transparent';
              if (!isVisible && !unit) {
                fill = '#E2E8F0';
              } else if (isTarget) {
                fill = 'rgba(239, 68, 68, 0.2)';
              } else if (isReachable) {
                fill = 'rgba(59, 130, 246, 0.1)';
              }

              return (
                <g key={coord} transform={`translate(${hex.x}, ${hex.y})`}
                   onClick={(e) => handleHexClick(coord, e)}
                   onContextMenu={(e) => handleHexContextMenu(coord, e)}
                   onMouseEnter={(e) => {
                     if (unit) setHoveredUnitInfo({ unit, x: e.clientX, y: e.clientY });
                   }}
                   onMouseLeave={() => setHoveredUnitInfo(null)}
                   data-coordinate={coord}
                   className="cursor-pointer"
                >
                  <polygon 
                    points={hex.points} 
                    fill={fill}
                    stroke={isSelected ? "#2563EB" : "black"}
                    strokeWidth={isSelected ? 4 : 2}
                    className="transition-all duration-200 hover:fill-slate-200"
                  />
                  {showGridCoords && (
                    <text x="0" y="0" textAnchor="middle" dominantBaseline="middle" className="text-[8px] fill-slate-400 select-none pointer-events-none">
                      {coord}
                    </text>
                  )}
                  {unit && !dyingUnits.has(coord) && (
                    <g className={unit.team === 'Blue' ? 'text-blue-600' : 'text-red-600'}>
                      <circle r={hexRadius * 0.6} fill="white" stroke="black" strokeWidth="3" filter="drop-shadow(3px 3px 0px rgba(0,0,0,1))" />
                      <text x="0" y="0" textAnchor="middle" dominantBaseline="middle" className="text-[10px] font-bold fill-current pointer-events-none">
                        {unit.name.substring(0, 2).toUpperCase()}
                      </text>
                      <text x="0" y={hexRadius * 0.8} textAnchor="middle" className="text-[8px] font-bold fill-slate-700 pointer-events-none">
                        {unit.hp} HP
                      </text>
                    </g>
                  )}
                  {unit && dyingUnits.has(coord) && (
                     <g className="unit-destroy text-slate-400">
                        <circle r={hexRadius * 0.6} fill="white" stroke="black" strokeWidth="3" />
                     </g>
                  )}
                </g>
              );
            })}
            
            {visualEffects.map(effect => {
              if (effect.type === 'laser') {
                const startHex = hexes.find((h: any) => `${h.q},${h.r},${h.s}` === effect.startCoord);
                const endHex = hexes.find((h: any) => `${h.q},${h.r},${h.s}` === effect.endCoord);
                if (startHex && endHex) {
                  return (
                    <line key={effect.id} x1={startHex.x} y1={startHex.y} x2={endHex.x} y2={endHex.y} stroke="red" strokeWidth="4" className="animate-laser" />
                  );
                }
              }
              return null;
            })}
          </svg>

          <div className="absolute right-4 top-4 flex flex-col space-y-2 z-20 pointer-events-none">
            <Tooltip content="Zoom In" hotkey="=" position="top">
              <button onClick={handleZoomIn} className="w-6 h-6 comic-panel flex items-center justify-center font-bold text-xs hover:bg-slate-50 cursor-pointer shadow-sm active:bg-slate-100 transition-colors pointer-events-auto">+</button>
            </Tooltip>
            <Tooltip content="Zoom Out" hotkey="-" position="top">
              <button onClick={handleZoomOut} className="w-6 h-6 comic-panel flex items-center justify-center font-bold text-xs hover:bg-slate-50 cursor-pointer shadow-sm active:bg-slate-100 transition-colors pointer-events-auto">-</button>
            </Tooltip>
          </div>

          {/* Context Menu */}
          {contextMenu && (
            <div 
              className="fixed z-50 comic-panel-yellow p-2 w-48 font-bold text-sm text-slate-800"
              style={{ left: contextMenu.x, top: contextMenu.y }}
              onMouseLeave={() => setContextMenu(null)}
            >
              <div className="font-bold border-b-2 border-black pb-1 mb-1">
                {contextMenu.unit.name}
              </div>
              {contextMenu.unit.team === 'Blue' && contextMenu.unit.skills?.map((skill: any, idx: number) => (
                <div 
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    const instantSkills = ['Spin Control', 'Press Release', 'Compliance Shield', 'Executive Override', 'Global Rally'];
                    if (instantSkills.includes(skill.name)) {
                      if (gameState.useActionPoint(1)) {
                        if (skill.name === 'Spin Control') {
                          gameState.reduceNegativeMedia(20);
                        } else if (skill.name === 'Press Release') {
                          gameState.increaseReputation(500);
                          gameState.reduceNegativeMedia(10);
                        } else if (skill.name === 'Compliance Shield') {
                          gameState.addShields(1);
                        } else if (skill.name === 'Executive Override') {
                          gameState.increaseBudget(500);
                        } else if (skill.name === 'Global Rally') {
                          gameState.increaseReputation(1000);
                        }
                        gameState.log(`Unit ${contextMenu.unit.name} used ${skill.name}`);
                        gameState.emit('stateUpdated', gameState.getState());
                      } else {
                        gameState.log(`Action failed: Insufficient Action Points.`);
                      }
                      setContextMenu(null);
                      setActiveSkill(null);
                      setSkillTargetHexes(new Set());
                    } else {
                      setActiveSkill(skill);
                      setSkillTargetHexes(calculateTargetHexes(contextMenu.coord, skill.range));
                    }
                  }}
                  className="w-full text-left px-2 py-1.5 hover:bg-slate-100 rounded text-xs transition-colors cursor-pointer"
                >
                  {skill.name} (Range: {skill.range || 'Self'})
                </div>
              ))}
            </div>
          )}
        </section>
        
        {/* Right Sidebar: Action Log / Play-by-Play */}
        <aside className="w-72 bg-[#bfdbfe] flex flex-col overflow-hidden shrink-0 border-l-[4px] border-black">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center">
            <h2 className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Operation Log</h2>
            <div className="flex space-x-1 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[8px] text-slate-800 font-mono">LIVE</span>
            </div>
          </div>
          
          <div className="flex-1 p-4 font-mono text-[10px] leading-relaxed overflow-y-auto text-slate-800 space-y-4 flex flex-col-reverse">
            {groupedLogs.map(group => (
              <div key={group.turn} className="flex flex-col space-y-2">
                <div 
                  onClick={() => toggleTurnCollapse(group.turn)}
                  className="flex items-center justify-between cursor-pointer group bg-white border-2 border-black hover:bg-slate-100 p-1.5 rounded text-slate-700 select-none transition-colors"
                >
                  <span className="font-bold uppercase tracking-wider text-[9px]">Turn {group.turn}</span>
                  {collapsedTurns.has(group.turn) ? <span className="font-bold">▶</span> : <span className="font-bold">▼</span>}
                </div>
                {!collapsedTurns.has(group.turn) && (
                  <div className="flex flex-col-reverse space-y-2 space-y-reverse pl-2 border-l-2 border-black">
                    {group.logs.map((log: any) => {
                      if (log.msg.includes("RED INC") || log.msg.includes("Red Team") || log.msg.includes("breached") || log.msg.includes("WARNING")) {
                        return <div key={log.id} className="text-red-700">[{log.time}] {log.msg}</div>;
                      }
                      if (log.msg.includes("SYSTEM") || log.msg.includes("Blue Team") || log.msg.includes("Purchased")) {
                        return <div key={log.id} className="text-blue-700">[{log.time}] {log.msg}</div>;
                      }
                      return <div key={log.id}>[{log.time}] {log.msg}</div>;
                    })}
                  </div>
                )}
              </div>
            ))}
            <div className="w-full h-4 bg-transparent border-b border-slate-700 text-slate-800 text-[10px] flex items-center">_</div>
          </div>
        </aside>
      </main>

      {/* Drag overlay logic */}
      {dragState && dragState.isDragging && (
        <div 
          className="fixed pointer-events-none z-50 p-3 comic-panel transition-transform duration-75"
          style={{ 
            left: dragState.x, 
            top: dragState.y,
            transform: 'translate(-50%, -50%) scale(1.05)'
          }}
        >
          <div className="text-xs font-bold">{dragState.unit.name}</div>
        </div>
      )}

      {hoveredUnitInfo && !dragState?.isDragging && !activeSkill && (
        <div 
          className="fixed z-[100] pointer-events-none comic-panel-yellow border-[3px] border-black shadow-xl rounded p-3 w-48 flex flex-col gap-2 transform translate-x-3 translate-y-3 transition-opacity"
          style={{ left: hoveredUnitInfo.x, top: hoveredUnitInfo.y }}
        >
          <div className="font-bold text-sm border-b-2 border-black pb-1">{hoveredUnitInfo.unit.name}</div>
          <div className="flex justify-between text-xs font-bold">
            <span className="text-blue-700">HP {hoveredUnitInfo.unit.hp}</span>
            <span className="text-emerald-700">DEF {hoveredUnitInfo.unit.defensePower}</span>
          </div>
          <div className="text-[10px] text-slate-800 mt-1">{hoveredUnitInfo.unit.role}</div>
        </div>
      )}

      {isBriefingOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
          <div className="comic-panel p-6 w-[500px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Locker Room Briefing</h2>
              <button onClick={() => setIsBriefingOpen(false)} className="text-slate-700 font-bold hover:text-black">✕</button>
            </div>
            <div className="space-y-4 text-sm text-slate-800">
              <p>Welcome to the Corporate Scrimmage!</p>
              <p>Your goal is to protect the Blue Corporate Reputation from the Red Team's tactical assaults.</p>
              <button onClick={() => setIsBriefingOpen(false)} className="comic-button px-6 py-2 text-sm font-bold w-full transition-colors mt-4">Close</button>
            </div>
          </div>
        </div>
      )}

      {gameOverResult && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-900/95 backdrop-blur-lg overflow-y-auto py-10">
          <div className="comic-panel p-8 w-[600px] m-auto relative">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">POST-INCIDENT DEBRIEF</h1>
              <div className={`text-xl font-bold ${gameOverResult === 'Blue' ? 'text-blue-600' : 'text-red-600'}`}>
                {gameOverResult === 'Blue' ? 'DEFENSE SUCCESSFUL' : 'SYSTEM COMPROMISED'}
              </div>
            </div>
            <button onClick={() => window.location.reload()} className="comic-button px-6 py-2 text-sm font-bold w-full transition-colors">Restart Simulation</button>
          </div>
        </div>
      )}
    </div>
  );
}

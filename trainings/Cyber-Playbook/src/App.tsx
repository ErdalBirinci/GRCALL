/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { levels } from './levels';
import { Shield, Key, Lock, Play, CircleDollarSign, Info, ShieldAlert, Bug, RotateCcw, Copy, CheckCircle, HelpCircle, X } from 'lucide-react';
import { Control } from './schema';
import { BootSequence } from './BootSequence';
import { DialogueManager, DialogueNode } from './DialogueManager';
import './dialogue.css';

async function generateLMSHash(budgetSaved: number) {
  const date = new Date().toISOString().split('T')[0];
  const salt = "CYBER_PLAYBOOK_SECRET_SALT";
  const msg = `${date}-${budgetSaved}-${salt}`;
  
  const encoder = new TextEncoder();
  const data = encoder.encode(msg);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

const getIcon = (iconName: string, className: string = "w-5 h-5") => {
  switch (iconName) {
    case 'key': return <Key className={className} />;
    case 'shield': return <Shield className={className} />;
    case 'lock': return <Lock className={className} />;
    default: return <Shield className={className} />;
  }
};

interface PlacedControl {
  id: string;
  control: Control;
  locationId: string;
  locationType: 'node' | 'edge';
}

export default function App() {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [booted, setBooted] = useState(false);
  const [dialogueFinished, setDialogueFinished] = useState(false);
  const dialogueRef = useRef<DialogueManager | null>(null);

  useEffect(() => {
    if (!booted) return;
    if (dialogueFinished) return;
    if (dialogueRef.current) return;
    
    let isCancelled = false;
    
    const dialogues: DialogueNode[] = [
      { speakerName: 'Sarah (CISO)', side: 'right', text: 'We have a critical situation. The SOC just detected unauthorized lateral movement originating from the vendor network.', avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Sarah&backgroundColor=b6e3f4' },
      { speakerName: 'You (Security Architect)', side: 'left', text: 'I am pulling up the tactical grid now. Are they targeting the Core Database?', avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Architect&backgroundColor=c0aede' },
      { speakerName: 'Sarah (CISO)', side: 'right', text: 'Exactly. You have emergency authorization to deploy countermeasures, but the CFO has strictly capped your budget. Drag and drop security controls from your toolbox onto the network nodes and edges. Use MFA for endpoints and WAFs for external traffic.', avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Sarah&backgroundColor=b6e3f4' },
      { speakerName: 'You (Security Architect)', side: 'left', text: 'Understood. I will build the defense line before running the simulation.', avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Architect&backgroundColor=c0aede' },
      { speakerName: 'Sarah (CISO)', side: 'right', text: 'Good luck. If that threat reaches the Endzone, we are looking at a catastrophic data breach. Secure the grid!', avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Sarah&backgroundColor=b6e3f4' }
    ];

    dialogueRef.current = new DialogueManager(dialogues, () => {
      if (!isCancelled) {
        setDialogueFinished(true);
      }
    });

    return () => {
      isCancelled = true;
      if (dialogueRef.current) {
         dialogueRef.current.cleanup();
         dialogueRef.current = null;
      }
    };
  }, [booted, dialogueFinished]);

  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const currentLevel = levels[currentLevelIndex];
  const [budget, setBudget] = useState(currentLevel.totalBudget);
  const [isDragging, setIsDragging] = useState(false);
  const [dragState, setDragState] = useState<{ control: Control, x: number, y: number } | null>(null);
  const [hoveredZone, setHoveredZone] = useState<{ id: string, type: 'node' | 'edge' } | null>(null);
  const [placedControls, setPlacedControls] = useState<PlacedControl[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [simulationState, setSimulationState] = useState<'idle' | 'running' | 'win' | 'lose'>('idle');
  const [threatPosition, setThreatPosition] = useState<{x: number, y: number} | null>(null);
  const [totalBudgetSaved, setTotalBudgetSaved] = useState(0);
  const [victoryHash, setVictoryHash] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBudget(levels[currentLevelIndex].totalBudget);
    setPlacedControls([]);
    setSimulationState('idle');
    setThreatPosition(null);
  }, [currentLevelIndex]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handlePointerDown = (e: React.PointerEvent, control: Control) => {
    if (!dialogueFinished || simulationState !== 'idle') return;
    e.preventDefault(); // Prevent text selection/native drag
    setDragState({ control, x: e.clientX, y: e.clientY });
    setIsDragging(true);
  };

  const handleGlobalPointerMove = (e: React.PointerEvent) => {
    if (dragState) {
      setDragState({ ...dragState, x: e.clientX, y: e.clientY });
      
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const dropZone = el?.closest('[data-drop-zone="true"]');
      
      if (dropZone) {
        const type = dropZone.getAttribute('data-drop-type') as 'node' | 'edge';
        const id = dropZone.getAttribute('data-drop-id');
        if (type && id) {
          setHoveredZone({ type, id });
        }
      } else {
        setHoveredZone(null);
      }
    }
  };

  const handleGlobalPointerUp = (e: React.PointerEvent) => {
    if (dragState) {
      if (hoveredZone) {
        if (budget >= dragState.control.cost) {
          setBudget(b => b - dragState.control.cost);
          setPlacedControls(prev => [...prev, {
            id: Math.random().toString(36).substr(2, 9),
            control: dragState.control,
            locationId: hoveredZone.id,
            locationType: hoveredZone.type
          }]);
        } else {
          showToast("Not enough budget!");
        }
      }
      setDragState(null);
      setIsDragging(false);
      setHoveredZone(null);
    }
  };

  const handleRemoveControl = (pc: PlacedControl) => {
    if (simulationState !== 'idle') return;
    setBudget(b => b + pc.control.cost);
    setPlacedControls(prev => prev.filter(c => c.id !== pc.id));
  };

  const runSimulation = async () => {
    if (simulationState !== 'idle') return;
    setSimulationState('running');
    setIsDragging(false);
    setDragState(null);
    setHoveredZone(null);

    const routes = currentLevel.threatRoutes || (currentLevel.threatRoute ? [currentLevel.threatRoute] : []);
    if (routes.length === 0) return;

    let anyBreach = false;

    for (let rIdx = 0; rIdx < routes.length; rIdx++) {
      const route = routes[rIdx];
      let routeBlocked = false;

      const startNode = currentLevel.nodes.find(n => n.id === route[0].nodeId)!;
      setThreatPosition({ x: startNode.x, y: startNode.y });
      
      await new Promise(r => setTimeout(r, 600));

      for (let i = 0; i < route.length; i++) {
        const step = route[i];
        const node = currentLevel.nodes.find(n => n.id === step.nodeId)!;

        setThreatPosition({ x: node.x, y: node.y });
        
        if (i > 0) {
          await new Promise(r => setTimeout(r, 800)); // wait for CSS transition
        }

        // Check Edge
        if (i > 0) {
          const prevStep = route[i-1];
          const edgeId1 = `${prevStep.nodeId}-${step.nodeId}`;
          const edgeId2 = `${step.nodeId}-${prevStep.nodeId}`;
          const edgeControls = placedControls.filter(pc => pc.locationType === 'edge' && (pc.locationId === edgeId1 || pc.locationId === edgeId2));
          
          let blockedByEdge = false;
          for (const ec of edgeControls) {
            if (ec.control.type === step.controlTypeToStop) {
              blockedByEdge = true;
              showToast(`Threat blocked on the network!`);
              await new Promise(r => setTimeout(r, 800));
              break;
            } else {
              showToast(`Threat bypassed ${ec.control.name}`);
              await new Promise(r => setTimeout(r, 600));
            }
          }
          if (blockedByEdge) {
            routeBlocked = true;
            break;
          }
        }

        // Check Node
        const nodeControls = placedControls.filter(pc => pc.locationType === 'node' && pc.locationId === step.nodeId);
        let blockedByNode = false;
        for (const nc of nodeControls) {
          if (nc.control.type === step.controlTypeToStop || (i === 0 && nc.control.type === route[i].controlTypeToStop)) {
             blockedByNode = true;
             showToast(`Threat blocked at ${step.nodeId}!`);
             await new Promise(r => setTimeout(r, 800));
             break;
          } else {
             showToast(`Threat bypassed ${nc.control.name}`);
             await new Promise(r => setTimeout(r, 600));
          }
        }
        if (blockedByNode) {
          routeBlocked = true;
          break;
        }

        if (i === route.length - 1 && !routeBlocked) {
          anyBreach = true;
          break;
        }
      }

      setThreatPosition(null);

      if (anyBreach) {
        setSimulationState('lose');
        showToast('Data Breach! The threat reached the target.');
        return;
      }
    }

    if (!anyBreach) {
       setSimulationState('win');
       showToast('All threats blocked!');
       setTotalBudgetSaved(prev => prev + budget);

       if (currentLevelIndex === levels.length - 1) {
          generateLMSHash(totalBudgetSaved + budget).then(hash => {
             setVictoryHash(hash);
          });
       }
    }
  };

  const resetSimulation = () => {
    setSimulationState('idle');
    setThreatPosition(null);
  };

  return (
    <>
    {!booted && <BootSequence onComplete={() => setBooted(true)} />}
    <div 
      className={`flex flex-col h-screen overflow-hidden select-none transition-colors p-4 gap-4 duration-700 ${
        simulationState === 'win' ? 'bg-[#f0fdf4] text-green-900' :
        simulationState === 'lose' ? 'bg-[#fef2f2] text-red-900' : 'bg-[#fff9e6] text-slate-900'
      }`}
      style={{
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 2px, transparent 2px)',
        backgroundSize: '16px 16px'
      }}
      onPointerMove={handleGlobalPointerMove}
      onPointerUp={handleGlobalPointerUp}
      onPointerLeave={handleGlobalPointerUp}
    >
      {toast && (
        <div className="fixed top-28 left-1/2 transform -translate-x-1/2 bg-white border-4 border-black text-black px-6 py-3 rounded-lg shadow-[8px_8px_0_0_rgba(0,0,0,1)] z-50 text-xl font-bold uppercase transition-all">
          {toast}
        </div>
      )}

      {/* Ghost Drag Element */}
      {dragState && (
        <div 
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 shadow-2xl opacity-90 scale-105"
          style={{ left: dragState.x, top: dragState.y }}
        >
          <div className="w-48 bg-white border-4 border-black rounded-xl p-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] rotate-3">
            <div className="flex justify-between items-start mb-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg border-2 border-black font-bold bg-[#38bdf8] text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                {getIcon(dragState.control.icon)}
              </div>
              <span className="text-sm font-bold text-black bg-[#fbbf24] border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                ${dragState.control.cost.toLocaleString()}
              </span>
            </div>
            <h3 className="text-base font-bold text-black mb-1 uppercase tracking-wide mt-2">{dragState.control.name}</h3>
            <p className="text-xs font-bold text-slate-500">{dragState.control.type.toUpperCase()} CONTROL</p>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="h-20 shrink-0 bg-white border-4 border-black px-6 flex items-center justify-between shadow-[8px_8px_0_0_rgba(0,0,0,1)] z-10 relative">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#fbbf24] border-2 border-black rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center justify-center text-black font-bold text-xl">
            CP
          </div>
          <h1 className="text-xl font-bold tracking-tight text-black flex items-baseline gap-2 uppercase">
            Cyber Playbook <span className="text-slate-500 font-normal text-sm">/ {currentLevel.levelId.toUpperCase()}</span>
          </h1>
        </div>

        <div className="flex items-center gap-12">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Current Scenario</span>
            <span className="text-sm font-bold text-black">{currentLevel.scenarioDescription}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Budget Remaining</span>
            <span className={`text-lg font-bold ${budget === 0 ? 'text-slate-500' : 'text-[#38bdf8]'}`}>${budget.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowHelpModal(true)}
              className="p-2 bg-white text-black border-2 border-black rounded-full hover:bg-[#fbbf24] hover:-translate-y-1 transition-transform shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
              title="How to Play"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
            {simulationState === 'idle' ? (
            <button 
              onClick={runSimulation}
              disabled={!dialogueFinished}
              className={`px-6 py-2 border-2 border-black text-black rounded-md font-bold text-sm transition-all flex items-center gap-2 uppercase ${
                !dialogueFinished ? 'bg-slate-300 shadow-[2px_2px_0_0_rgba(0,0,0,0.3)] cursor-not-allowed opacity-70' : 'bg-[#38bdf8] hover:bg-[#0ea5e9] shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px]'
              }`}>
              <Play className="w-4 h-4 fill-current" />
              Run Simulation
            </button>
          ) : simulationState === 'win' && currentLevelIndex < levels.length - 1 ? (
            <button 
              onClick={() => setCurrentLevelIndex(i => i + 1)}
              className="px-6 py-2 bg-[#22c55e] border-2 border-black text-black rounded-md font-bold text-sm shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] transition-all cursor-pointer flex items-center gap-2 uppercase">
              <Play className="w-4 h-4 fill-current" />
              Next Level
            </button>
          ) : simulationState === 'lose' ? (
            <button 
              onClick={resetSimulation}
              className="px-6 py-2 bg-[#ef4444] border-2 border-black text-white rounded-md font-bold text-sm shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] transition-all cursor-pointer flex items-center gap-2 uppercase">
              <RotateCcw className="w-4 h-4" />
              Reset Scenario
            </button>
          ) : null}
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="flex-1 relative flex overflow-hidden">
        {/* Network Board */}
        <div 
          className={`flex-1 bg-white border-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative overflow-hidden transition-colors duration-700 ${
            simulationState === 'win' ? 'border-[#22c55e]' :
            simulationState === 'lose' ? 'border-[#ef4444]' : 'border-black'
          }`} 
          style={{ 
            backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.15) 3px, transparent 3px)', 
            backgroundSize: '16px 16px' 
          }}
        >
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <span className="px-2 py-1 bg-white border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] rounded font-bold text-xs text-black">SCALE: 1:1</span>
            <span className="px-2 py-1 bg-white border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] rounded font-bold text-xs text-black">LATENCY: 14ms</span>
          </div>

          <div className="w-full h-full relative p-4 flex items-center justify-center">
            {/* SVG Board Background */}
            <svg 
              className="w-full h-full"
              viewBox="0 0 800 400"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#000" />
                </marker>
              </defs>
              
              {/* Edges */}
              {currentLevel.edges.map((edge, i) => {
                const source = currentLevel.nodes.find(n => n.id === edge.sourceNode);
                const target = currentLevel.nodes.find(n => n.id === edge.targetNode);
                if (!source || !target) return null;
                
                const midX = (source.x + target.x) / 2;
                const midY = (source.y + target.y) / 2;
                const edgeId = `${source.id}-${target.id}`;
                const isHovered = hoveredZone?.id === edgeId;
                
                return (
                  <g key={`edge-${i}`} data-drop-zone="true" data-drop-type="edge" data-drop-id={edgeId}>
                    <line 
                      x1={source.x} 
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke="#000"
                      strokeWidth="6"
                      markerEnd="url(#arrowhead)"
                    />
                    <line 
                      x1={source.x} 
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke="#fff"
                      strokeWidth="2"
                    />
                    {/* Edge Drop Zone Indicator */}
                    <rect
                      x={midX - 30}
                      y={midY - 20}
                      width="60"
                      height="40"
                      rx="8"
                      fill={isHovered ? "rgba(251, 191, 36, 0.3)" : "transparent"}
                      stroke="#000"
                      strokeWidth="4"
                      strokeDasharray="4 4"
                      className={`transition-all duration-300 ${isDragging ? 'opacity-100 cursor-crosshair' : 'opacity-0 pointer-events-none'}`}
                    />

                    {/* Placed Controls on Edge */}
                    {placedControls.filter(pc => pc.locationType === 'edge' && pc.locationId === edgeId).map((pc, idx) => (
                      <foreignObject 
                        key={pc.id} 
                        x={midX + (idx * 32) - 16} 
                        y={midY - 40} 
                        width="32" 
                        height="32"
                        className="cursor-pointer overflow-visible"
                        onPointerDown={(e) => { e.stopPropagation(); handleRemoveControl(pc); }}
                      >
                        <div className="w-8 h-8 text-black flex items-center justify-center bg-[#fbbf24] rounded-md border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-[#f59e0b] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] transition-all group" title="Click to sell">
                          {getIcon(pc.control.icon, "w-4 h-4")}
                        </div>
                      </foreignObject>
                    ))}
                  </g>
                );
              })}

              {/* Nodes */}
              {currentLevel.nodes.map(node => {
                const colors: Record<string, { fill: string }> = {
                  user: { fill: '#4ade80' },
                  server: { fill: '#38bdf8' },
                  database: { fill: '#c0aede' }
                };
                const c = colors[node.type] || colors.server;
                const isHovered = hoveredZone?.id === node.id;
                
                return (
                  <g key={`node-${node.id}`} transform={`translate(${node.x}, ${node.y}) rotate(${node.id.length % 2 === 0 ? 2 : -2})`} data-drop-zone="true" data-drop-type="node" data-drop-id={node.id}>
                    {/* Node Drop Zone Indicator */}
                    <rect 
                      x="-60" y="-50" 
                      width="120" height="100" 
                      rx="16" 
                      fill={isHovered ? "rgba(251, 191, 36, 0.3)" : "transparent"} 
                      stroke="#000" 
                      strokeWidth="4" 
                      strokeDasharray="6 6" 
                      className={`transition-all duration-300 ${isDragging ? 'opacity-100 cursor-crosshair' : 'opacity-0 pointer-events-none'}`} 
                    />
                    
                    {/* Shadow Layer for Node */}
                    <rect 
                      x="-44" y="-34" 
                      width="100" height="80" 
                      rx="12" 
                      fill="#000" 
                    />

                    {/* Node Body */}
                    <rect 
                      x="-50" y="-40" 
                      width="100" height="80" 
                      rx="12" 
                      fill={c.fill} 
                      stroke="#000" 
                      strokeWidth="4"
                      className="transition-all"
                    />
                    
                    {/* Node Content */}
                    <text x="0" y="5" textAnchor="middle" className="text-sm font-bold font-['Comic_Neue'] pointer-events-none uppercase" fill="#000">
                      {node.id}
                    </text>
                    <text x="0" y="24" textAnchor="middle" className="text-xs font-bold font-['Comic_Neue'] uppercase tracking-wider pointer-events-none" fill="#000">
                      [{node.type}]
                    </text>

                    {/* Placed Controls on Node */}
                    {placedControls.filter(pc => pc.locationType === 'node' && pc.locationId === node.id).map((pc, idx) => (
                      <foreignObject 
                        key={pc.id} 
                        x={(idx * 32) - 16} 
                        y="-65" 
                        width="32" 
                        height="32"
                        className="cursor-pointer overflow-visible"
                        onPointerDown={(e) => { e.stopPropagation(); handleRemoveControl(pc); }}
                      >
                        <div className="w-8 h-8 text-black flex items-center justify-center bg-[#22c55e] rounded-md border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-[#16a34a] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] transition-all group" title="Click to sell">
                          {getIcon(pc.control.icon, "w-4 h-4")}
                        </div>
                      </foreignObject>
                    ))}
                  </g>
                );
              })}

              {/* Threat Actor */}
              {simulationState !== 'idle' && threatPosition && (
                <g 
                  className="transition-all ease-linear"
                  style={{ 
                    transitionDuration: '800ms',
                    transform: `translate(${threatPosition.x}px, ${threatPosition.y}px)`
                  }}
                >
                  <circle 
                    r="22" 
                    fill="#000" 
                    cx="2"
                    cy="2"
                  />
                  <circle 
                    r="20" 
                    fill={simulationState === 'win' ? '#22c55e' : '#ef4444'} 
                    stroke="#000"
                    strokeWidth="4"
                    className={simulationState === 'running' ? 'animate-pulse' : ''}
                  />
                  <g transform="translate(-12, -12)" className="text-black">
                    {simulationState === 'win' ? (
                      <Shield width="24" height="24" strokeWidth={3} />
                    ) : (
                      <Bug width="24" height="24" strokeWidth={3} />
                    )}
                  </g>
                </g>
              )}
            </svg>
          </div>
        </div>
      </main>

      {/* Bottom Toolbox */}
      <footer className="shrink-0 bg-white border-4 border-black pt-4 flex flex-col gap-4 z-10 relative shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2 px-6">
          <span className="w-3 h-3 bg-[#38bdf8] border-2 border-black rounded-full"></span>
          <h2 className="text-sm font-bold uppercase tracking-widest text-black">Security Control Toolbox</h2>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-8 px-6 pt-2">
          {currentLevel.availableControls.map((control, i) => {
            const getIconColorClasses = () => {
              if (control.type === 'mfa') return 'bg-[#22c55e] text-black';
              if (control.type === 'waf') return 'bg-[#fbbf24] text-black';
              return 'bg-[#38bdf8] text-black';
            };

            const isAffordable = budget >= control.cost;
            const isClickable = dialogueFinished && isAffordable;

            return (
              <div 
                key={i} 
                onPointerDown={(e) => isAffordable && handlePointerDown(e, control)}
                className={`w-48 shrink-0 bg-white border-4 border-black rounded-xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all touch-none select-none
                  ${isClickable ? 'cursor-grab hover:-translate-y-2 hover:-rotate-2 hover:shadow-[8px_8px_0_0_rgba(0,0,0,1)]' : 'opacity-50 grayscale cursor-not-allowed'}
                `}
              >
                <div className="flex justify-between items-start mb-2 pointer-events-none">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg border-2 border-black font-bold shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${getIconColorClasses()}`}>
                    {getIcon(control.icon)}
                  </div>
                  <span className={`text-sm font-bold ${isAffordable ? 'text-black' : 'text-slate-500'} bg-slate-200 border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)]`}>
                    ${control.cost.toLocaleString()}
                  </span>
                </div>
                <h3 className="text-base font-bold text-black mb-1 pointer-events-none uppercase tracking-wide mt-2">{control.name}</h3>
                <p className="text-xs font-bold text-slate-500 pointer-events-none">{control.type.toUpperCase()} CONTROL</p>
              </div>
            );
          })}
          
          {/* Mock Disabled Item */}
          <div className="w-48 shrink-0 bg-slate-50 border-4 border-black border-dashed rounded-xl p-4 opacity-60 grayscale select-none">
            <div className="flex justify-between items-start mb-2">
              <div className="w-10 h-10 bg-slate-200 text-black border-2 border-black flex items-center justify-center rounded-lg font-bold shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                <Shield className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-black bg-slate-200 border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)]">$1,200</span>
            </div>
            <h3 className="text-base font-bold text-black mb-1 uppercase tracking-wide mt-2">EDR</h3>
            <p className="text-xs font-bold text-slate-500">Endpoint protection. Reach level 5 to unlock.</p>
          </div>
        </div>
      </footer>

      {/* Victory Modal */}
      {victoryHash && (
        <div className="fixed inset-0 bg-slate-900/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-[12px_12px_0_0_rgba(0,0,0,1)] w-full max-w-md p-8 border-4 border-black text-center animate-in fade-in zoom-in duration-300 -rotate-2">
            <div className="w-20 h-20 bg-[#22c55e] text-black border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold text-black mb-2 uppercase">Simulation Complete</h2>
            <p className="text-base text-slate-800 font-bold mb-6">You've successfully defended the network across all scenarios.</p>
            
            <div className="bg-[#fbbf24] border-4 border-black rounded-xl p-4 mb-6 shadow-inner">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-black uppercase tracking-wider">Proof of Completion</span>
                <span className="text-xs font-bold text-black uppercase tracking-wider bg-white px-2 py-0.5 rounded border-2 border-black">Verified</span>
              </div>
              <div className="font-mono text-sm text-black font-bold break-all bg-white p-3 rounded-lg border-2 border-black shadow-[inset_2px_2px_0px_rgba(0,0,0,0.1)]">
                {victoryHash}
              </div>
              <div className="mt-3 flex justify-between items-center border-t-2 border-black pt-3">
                <span className="text-sm font-bold text-black">Total Budget Saved:</span>
                <span className="text-xl font-bold text-black">${(totalBudgetSaved + budget).toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={() => {
                navigator.clipboard.writeText(victoryHash);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="w-full py-4 bg-[#38bdf8] border-4 border-black text-black rounded-xl font-bold text-lg hover:bg-[#0ea5e9] transition-all shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] flex items-center justify-center gap-2 uppercase"
            >
              {copied ? <CheckCircle className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
              {copied ? 'Copied to Clipboard' : 'Copy Hash for LMS'}
            </button>
          </div>
        </div>
      )}
      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 bg-slate-900/80 z-[60] flex items-center justify-center p-4" onClick={() => setShowHelpModal(false)}>
          <div className="bg-white rounded-2xl shadow-[16px_16px_0_0_rgba(0,0,0,1)] w-full max-w-lg overflow-hidden border-4 border-black animate-in fade-in zoom-in duration-300 rotate-1" onClick={e => e.stopPropagation()}>
            <div className="bg-[#fbbf24] border-b-4 border-black px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black flex items-center gap-2 uppercase">
                <Info className="w-6 h-6 text-black" />
                How to Play
              </h2>
              <button 
                onClick={() => setShowHelpModal(false)}
                className="text-black bg-white border-2 border-black hover:bg-slate-200 transition-colors p-1 rounded-md shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh] font-bold">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-black uppercase tracking-wider mb-2 border-b-4 border-[#38bdf8] inline-block">The Objective</h3>
                  <p className="text-base text-slate-800 leading-relaxed mt-2">
                    You are the CISO. Your job is to defend the network from incoming threats without exceeding your security budget. 
                    Place the correct security controls on the network graph to stop the attacks.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black uppercase tracking-wider mb-2 border-b-4 border-[#38bdf8] inline-block">How to Place Controls</h3>
                  <ul className="text-base text-slate-800 leading-relaxed space-y-2 list-disc list-inside mt-2">
                    <li><strong className="text-black bg-[#fbbf24] px-1 border border-black">Drag</strong> a control from the bottom toolbox.</li>
                    <li><strong className="text-black bg-[#22c55e] px-1 border border-black">Drop</strong> it onto a valid target on the graph.</li>
                    <li>Nodes (servers, databases, users) have a solid border when hovered.</li>
                    <li>Edges (network links) highlight in blue when hovered.</li>
                    <li>Controls cost money. Manage your budget carefully!</li>
                  </ul>
                </div>

                <div className="bg-[#fbbf24] border-4 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                  <h3 className="text-lg font-bold text-black flex items-center gap-2 mb-2 uppercase">
                    <ShieldAlert className="w-5 h-5" />
                    Tips & Tricks
                  </h3>
                  <ul className="text-sm text-black leading-relaxed space-y-2 list-disc list-inside">
                    <li>Read the "Current Scenario" description carefully to predict the attack vector.</li>
                    <li>Some controls (like WAF or Network Segmentation) work best on the network links (edges).</li>
                    <li>Other controls (like MFA or Endpoint Protection) must be placed directly on the nodes.</li>
                    <li>If you place a control in the wrong spot, click the red 'X' to remove it and refund your budget.</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-white border-t-4 border-black px-6 py-4">
              <button 
                onClick={() => setShowHelpModal(false)}
                className="w-full py-4 bg-[#38bdf8] border-4 border-black text-black rounded-xl font-bold text-lg hover:bg-[#0ea5e9] transition-all shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] uppercase"
              >
                Got it, let's play!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

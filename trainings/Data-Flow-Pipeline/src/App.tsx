import React, { useState, useEffect, useRef } from 'react';
import { 
  Clock, Activity, Lock, FileText, Globe, UserX, Database, Server, Play, ShieldCheck, CheckCircle, ShieldAlert, Wrench, Search, AlertTriangle, X
} from 'lucide-react';
import { motion } from 'motion/react';
import { levels } from './data';
import { ToolType, GridCell, PipeShape } from './types';
import { DialogueManager } from './DialogueManager';

// --- Pipe SVG Components ---
const PipeStraight = ({ activeClass }: { activeClass?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0 pointer-events-none z-0">
    <path d="M 0 50 L 100 50" strokeWidth="30" stroke="#94a3b8" fill="none" />
    <path d="M 0 50 L 100 50" strokeWidth="8" className={`pipe-flow transition-colors duration-300 ${activeClass || 'flow-paused'}`} fill="none" />
  </svg>
);

const PipeL = ({ activeClass }: { activeClass?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0 pointer-events-none z-0">
    <path d="M 50 0 L 50 50 L 100 50" strokeWidth="30" stroke="#94a3b8" fill="none" strokeLinejoin="miter" />
    <path d="M 50 0 L 50 50 L 100 50" strokeWidth="8" className={`pipe-flow transition-colors duration-300 ${activeClass || 'flow-paused'}`} fill="none" strokeLinejoin="round" />
  </svg>
);

const PipeT = ({ activeClass }: { activeClass?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0 pointer-events-none z-0">
    <path d="M 0 50 L 100 50 M 50 0 L 50 50" strokeWidth="30" stroke="#94a3b8" fill="none" strokeLinejoin="miter" />
    <path d="M 0 50 L 100 50 M 50 0 L 50 50" strokeWidth="8" className={`pipe-flow transition-colors duration-300 ${activeClass || 'flow-paused'}`} fill="none" strokeLinejoin="round" />
  </svg>
);

const PipeCross = ({ activeClass }: { activeClass?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0 pointer-events-none z-0">
    <path d="M 0 50 L 100 50 M 50 0 L 50 100" strokeWidth="30" stroke="#94a3b8" fill="none" strokeLinejoin="miter" />
    <path d="M 0 50 L 100 50 M 50 0 L 50 100" strokeWidth="8" className={`pipe-flow transition-colors duration-300 ${activeClass || 'flow-paused'}`} fill="none" strokeLinejoin="round" />
  </svg>
);

const PerformanceMetrics = () => {
  const [fps, setFps] = useState(0);
  const [memory, setMemory] = useState(0);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationFrameId: number;

    const updateMetrics = () => {
      const now = performance.now();
      frameCount++;

      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;

        // @ts-ignore - performance.memory is Chrome specific
        if (performance.memory) {
          // @ts-ignore
          setMemory(Math.round(performance.memory.usedJSHeapSize / 1048576));
        }
      }

      animationFrameId = requestAnimationFrame(updateMetrics);
    };

    animationFrameId = requestAnimationFrame(updateMetrics);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // @ts-ignore
  if (!import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-4 left-4 bg-white text-black font-bangers text-sm p-2 comic-panel-sm z-[500] pointer-events-none flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <span className="text-red-500">FPS:</span>
        <span className={fps < 30 ? 'text-red-500' : 'text-emerald-500'}>{fps}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-blue-500">MEM:</span>
        <span>{memory > 0 ? `${memory} MB` : 'N/A'}</span>
      </div>
    </div>
  );
};

export default function App() {
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [budget, setBudget] = useState(50000);
  const [resources, setResources] = useState(100);
  
  const [showIntroModal, setShowIntroModal] = useState(true);

  useEffect(() => {
    if (showIntroModal) {
      const introDialogue = [
        {
          speakerName: 'Elena (DPO)',
          side: 'right' as const,
          avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Elena&backgroundColor=e2e8f0&hair=pixie&baseColor=f9c9b6',
          text: 'Marketing is pushing hard to sync our European employee health records with a new cloud analytics provider based in the US.'
        },
        {
          speakerName: 'You (Data Architect)',
          side: 'left' as const,
          avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Architect&backgroundColor=e2e8f0&facialHair=beard&baseColor=f9c9b6',
          text: 'Health data? That is a special category under GDPR Article 9. Sending that outside the EU is highly restricted.'
        },
        {
          speakerName: 'Elena (DPO)',
          side: 'right' as const,
          avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Elena&backgroundColor=e2e8f0&hair=pixie&baseColor=f9c9b6',
          text: 'Which is why I need you to build a compliant data pipeline. Rotate the pipes to connect the source to the destination.'
        },
        {
          speakerName: 'Elena (DPO)',
          side: 'right' as const,
          avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Elena&backgroundColor=e2e8f0&hair=pixie&baseColor=f9c9b6',
          text: 'But before you test the flow, you MUST drop the correct compliance filters onto the pipeline. We need strong Encryption and signed SCCs.'
        },
        {
          speakerName: 'You (Data Architect)',
          side: 'left' as const,
          avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Architect&backgroundColor=e2e8f0&facialHair=beard&baseColor=f9c9b6',
          text: 'What happens if I miss a control and start the flow?'
        },
        {
          speakerName: 'Elena (DPO)',
          side: 'right' as const,
          avatarUrl: 'https://api.dicebear.com/7.x/micah/svg?seed=Elena&backgroundColor=e2e8f0&hair=pixie&baseColor=f9c9b6',
          text: 'The data packet will leak at the vulnerable junction, triggering a massive regulatory fine. Map it carefully.'
        }
      ];

      const timer = setTimeout(() => {
        new DialogueManager(introDialogue, () => {
          setShowIntroModal(false);
        });
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [showIntroModal]);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const currentLevel = levels[currentLevelIndex];
  const totalCells = currentLevel.gridSize.cols * currentLevel.gridSize.rows;
  const [grid, setGrid] = useState<GridCell[]>([]);
  const [requiredControls, setRequiredControls] = useState<string[]>(currentLevel.requiredControls);

  interface LeakRecord {
    levelId: string;
    missingControls: string[];
    articleViolations: string[];
  }
  const [leaks, setLeaks] = useState<LeakRecord[]>([]);
  const [gameComplete, setGameComplete] = useState(false);
  const [completionHash, setCompletionHash] = useState('');

  const [incident, setIncident] = useState<{
    type: 'DSAR' | 'BREACH' | 'SCHREMS' | null;
    timeLeft: number;
    data?: any;
    showModal?: boolean;
  }>({ type: null, timeLeft: 0 });

  const [dsarOpen, setDsarOpen] = useState(false);
  const [dsarSearch, setDsarSearch] = useState('');
  const [dsarFound, setDsarFound] = useState(false);

  const gridRef = useRef(grid);
  useEffect(() => { gridRef.current = grid; }, [grid]);

  const requiredControlsRef = useRef(requiredControls);
  useEffect(() => { requiredControlsRef.current = requiredControls; }, [requiredControls]);

  const [dragState, setDragState] = useState<{
    isDragging: boolean;
    tool: ToolType | null;
    x: number;
    y: number;
  }>({ isDragging: false, tool: null, x: 0, y: 0 });

  const [animationState, setAnimationState] = useState<{
    active: boolean;
    path: number[];
    currentIndex: number;
    status: 'flowing' | 'success' | 'leak';
    missingControls: string[];
  }>({ active: false, path: [], currentIndex: 0, status: 'flowing', missingControls: [] });

  useEffect(() => {
    const initialGrid: GridCell[] = Array(totalCells).fill(null).map((_, i) => ({ 
      type: 'Empty', 
      id: `cell-${i}`,
      pipeShape: currentLevel.initialPipes[i].shape,
      rotation: currentLevel.initialPipes[i].rotation
    }));
    // Place Source at top-left
    initialGrid[0] = { ...initialGrid[0], type: 'Source', label: currentLevel.sourceNode.label };
    // Place Destination at bottom-right
    initialGrid[totalCells - 1] = { ...initialGrid[totalCells - 1], type: 'Destination', label: currentLevel.destinationNode.label };
    setGrid(initialGrid);
  }, [currentLevel, totalCells]);

  useEffect(() => {
    if (showIntroModal) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [showIntroModal]);

  const handleGameEnd = async () => {
    setGameComplete(true);
    const totalScore = Math.max(0, budget - (leaks.length * 1000) + (timeLeft * 10));
    const payload = JSON.stringify({
      gameId: 'data-pipeline',
      totalLeaks: leaks.length,
      finalScore: totalScore,
      timestamp: new Date().toISOString()
    });

    const msgBuffer = new TextEncoder().encode(payload);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    setCompletionHash(hashHex);
  };

  useEffect(() => {
    if (timeLeft <= 0 && !gameComplete) {
      handleGameEnd();
    }
  }, [timeLeft, gameComplete, leaks.length, budget]);

  // Incident Trigger Loop
  useEffect(() => {
    if (showIntroModal) return;
    const interval = setInterval(() => {
      setIncident(currentIncident => {
        if (currentIncident.type !== null || animationState.active) return currentIncident;
        
        const currentGrid = gridRef.current;
        const validPipes = currentGrid.map((c, i) => (c.pipeShape !== 'none' && c.type !== 'Source' && c.type !== 'Destination') ? i : -1).filter(i => i !== -1);
        
        const roll = Math.random();
        if (roll < 0.15) {
          return { type: 'DSAR', timeLeft: 120, data: { targetId: `USR-${Math.floor(1000 + Math.random() * 9000)}` }, showModal: true };
        } else if (roll < 0.35 && validPipes.length > 0) {
          const target = validPipes[Math.floor(Math.random() * validPipes.length)];
          return { type: 'BREACH', timeLeft: 60, data: { targetPipe: target }, showModal: true };
        } else if (roll < 0.5 && currentLevel.destinationNode.geography === 'Non-EU' && !requiredControlsRef.current.includes('TIA')) {
          return { type: 'SCHREMS', timeLeft: 0, showModal: true };
        }
        return currentIncident;
      });
    }, 12000); 
    return () => clearInterval(interval);
  }, [currentLevel, animationState.active, showIntroModal]);

  // Incident Countdown
  useEffect(() => {
    if (showIntroModal) return;
    if (!incident.type || incident.timeLeft <= 0) return;
    const timer = setInterval(() => {
      setIncident(prev => {
        if (prev.timeLeft <= 1) {
          handleIncidentFailure(prev);
          return { type: null, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [incident.type, showIntroModal]);

  const handleIncidentFailure = (inc: any) => {
    alert(`❌ Incident Time Expired: ${inc.type}. Penalty: -5 Minutes!`);
    setTimeLeft(prev => Math.max(0, prev - 300));
    setDsarOpen(false);
  };

  const acknowledgeSchrems = () => {
    setRequiredControls(prev => {
      const filtered = prev.filter(c => c !== 'DPA');
      if (!filtered.includes('TIA')) filtered.push('TIA');
      return filtered;
    });
    setIncident({ type: null, timeLeft: 0 });
    setGrid(prev => prev.map(c => c.type === 'DPA' ? { ...c, type: 'Empty' } : c));
  };

  const handleDsarSearch = () => {
    if (dsarSearch === incident.data?.targetId) {
      setDsarFound(true);
    } else {
      alert('User ID not found in database.');
    }
  };

  const handleDsarExtract = () => {
    setIncident({ type: null, timeLeft: 0 });
    setDsarOpen(false);
    setDsarFound(false);
    setDsarSearch('');
    alert('✅ DSAR Fulfilled! Data extracted and sent securely.');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragState.isDragging) return;
      setDragState(prev => ({ ...prev, x: e.clientX, y: e.clientY }));
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!dragState.isDragging || !dragState.tool) return;
      
      const elements = document.elementsFromPoint(e.clientX, e.clientY);
      const cellElement = elements.find(el => el.getAttribute('data-cell-index') !== null);
      
      if (cellElement) {
        const index = parseInt(cellElement.getAttribute('data-cell-index')!, 10);
        handleDropOnCell(index, dragState.tool);
      }
      
      setDragState({ isDragging: false, tool: null, x: 0, y: 0 });
    };

    if (dragState.isDragging) {
      document.body.style.touchAction = 'none';
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    } else {
      document.body.style.touchAction = '';
    }
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      document.body.style.touchAction = '';
    };
  }, [dragState]);

  useEffect(() => {
    if (!animationState.active) return;
    
    let timer: any;
    
    if (animationState.currentIndex < animationState.path.length - 1) {
       timer = setTimeout(() => {
         setAnimationState(prev => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
       }, 500);
    } else {
       if (animationState.status === 'leak') {
         setTimeLeft(prev => Math.max(0, prev - 300));
         setLeaks(prev => [...prev, {
            levelId: currentLevel.levelId,
            missingControls: animationState.missingControls,
            articleViolations: animationState.missingControls.map(c => {
               if (c === 'Encryption') return 'Art 32 violation (Failure to secure data)';
               if (c === 'SCC' || c === 'TIA') return 'Art 46 violation (Unlawful data transfer)';
               if (c === 'CookieConsent') return 'Art 6 violation (Lack of lawful basis)';
               if (c === 'DPIA') return 'Art 35 violation (Failure to conduct DPIA)';
               return 'General GDPR violation';
            })
         }]);
         timer = setTimeout(() => {
           const isBrokenPath = animationState.path[animationState.path.length - 1] !== totalCells - 1;
           alert(`❌ Compliance Failed! ${isBrokenPath ? 'Pipeline is broken.' : `Missing controls: ${animationState.missingControls.join(', ')}`}`);
           setAnimationState(prev => ({ ...prev, active: false }));
         }, 800);
       } else {
         timer = setTimeout(() => {
           alert("✅ GDPR Compliance Check Passed! The data flow is legally secured.");
           setAnimationState(prev => ({ ...prev, active: false }));
           
           if (currentLevelIndex < levels.length - 1) {
             setCurrentLevelIndex(prev => prev + 1);
             setRequiredControls(levels[currentLevelIndex + 1].requiredControls);
           } else {
             handleGameEnd();
           }
         }, 800);
       }
    }
    return () => clearTimeout(timer);
  }, [animationState, totalCells, currentLevel, currentLevelIndex]);

  const handlePointerDown = (e: React.PointerEvent, tool: ToolType) => {
    if (showIntroModal) return;
    e.preventDefault();
    setDragState({
      isDragging: true,
      tool,
      x: e.clientX,
      y: e.clientY
    });
  };

  const handleDropOnCell = (index: number, toolType: ToolType) => {
    if (showIntroModal) return;
    if (grid[index].type === 'Source' || grid[index].type === 'Destination') return;
    if (grid[index].pipeShape === 'none') return;
    
    if (toolType === 'Patch') {
      if (incident.type === 'BREACH' && incident.data?.targetPipe === index) {
        setIncident({ type: null, timeLeft: 0 });
      }
      return; 
    }
    
    const isAddingNew = grid[index].type === 'Empty';
    
    const newGrid = [...grid];
    newGrid[index] = { ...newGrid[index], type: toolType };
    setGrid(newGrid);
    
    if (isAddingNew) {
       setBudget(prev => Math.max(0, prev - 2500));
       setResources(prev => Math.max(0, prev - 5));
    }
  };

  const removeTool = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    if (showIntroModal) return;
    if (grid[index].type === 'Source' || grid[index].type === 'Destination' || grid[index].type === 'Empty') return;
    const newGrid = [...grid];
    newGrid[index] = { ...newGrid[index], type: 'Empty' };
    setGrid(newGrid);
  };

  const handleCellClick = (index: number) => {
    if (showIntroModal) return;
    const cell = grid[index];
    if (cell.type === 'Source' || cell.type === 'Destination') return;
    if (cell.pipeShape === 'none') return;
    
    // Rotate 90 degrees clockwise
    const newGrid = [...grid];
    newGrid[index] = {
      ...newGrid[index],
      rotation: (newGrid[index].rotation + 90) % 360
    };
    setGrid(newGrid);
  };

  const getConnectedPorts = (shape: PipeShape, rotation: number) => {
    const ports = [];
    const rot = rotation % 360; // 0, 90, 180, 270
    
    if (shape === 'straight') {
      if (rot === 0 || rot === 180) ports.push(1, 3);
      else ports.push(0, 2);
    } else if (shape === 'L') {
      if (rot === 0) ports.push(0, 1);
      else if (rot === 90) ports.push(1, 2);
      else if (rot === 180) ports.push(2, 3);
      else if (rot === 270) ports.push(3, 0);
    } else if (shape === 'T') {
      if (rot === 0) ports.push(3, 0, 1);
      else if (rot === 90) ports.push(0, 1, 2);
      else if (rot === 180) ports.push(1, 2, 3);
      else if (rot === 270) ports.push(2, 3, 0);
    } else if (shape === 'cross') {
      ports.push(0, 1, 2, 3);
    }
    return ports;
  };

  const checkPath = () => {
    const cols = currentLevel.gridSize.cols;
    const rows = currentLevel.gridSize.rows;
    const totalCells = cols * rows;
    
    const graph: number[][] = Array.from({ length: totalCells }, () => []);

    const getPorts = (index: number, cell: GridCell) => {
      if (cell.type === 'Source' || cell.type === 'Destination') {
        return [0, 1, 2, 3];
      }
      return getConnectedPorts(cell.pipeShape, cell.rotation);
    };

    for (let i = 0; i < totalCells; i++) {
      const cell = grid[i];
      const ports = getPorts(i, cell);
      const row = Math.floor(i / cols);
      const col = i % cols;

      if (ports.includes(0) && row > 0) {
        const topIndex = i - cols;
        if (getPorts(topIndex, grid[topIndex]).includes(2)) graph[i].push(topIndex);
      }
      if (ports.includes(1) && col < cols - 1) {
        const rightIndex = i + 1;
        if (getPorts(rightIndex, grid[rightIndex]).includes(3)) graph[i].push(rightIndex);
      }
      if (ports.includes(2) && row < rows - 1) {
        const bottomIndex = i + cols;
        if (getPorts(bottomIndex, grid[bottomIndex]).includes(0)) graph[i].push(bottomIndex);
      }
      if (ports.includes(3) && col > 0) {
        const leftIndex = i - 1;
        if (getPorts(leftIndex, grid[leftIndex]).includes(1)) graph[i].push(leftIndex);
      }
    }

    const queue: number[][] = [[0]];
    const visited = new Set<number>();
    visited.add(0);

    let longestPath: number[] = [0];

    while (queue.length > 0) {
      const path = queue.shift()!;
      const node = path[path.length - 1];
      
      if (path.length > longestPath.length) {
        longestPath = path;
      }

      if (node === totalCells - 1) {
        return path;
      }

      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...path, neighbor]);
        }
      }
    }
    
    return longestPath;
  };

  const checkCompliance = () => {
     if (animationState.active) return;
     const path = checkPath();
     const reachedEnd = path[path.length - 1] === totalCells - 1;
     
     const placedTools = new Set<string>();
     path.forEach(idx => {
       const cell = grid[idx];
       if (cell.type !== 'Empty' && cell.type !== 'Source' && cell.type !== 'Destination') {
         placedTools.add(cell.type);
       }
     });

     const missing = requiredControls.filter(ctrl => !placedTools.has(ctrl));
     const status = (reachedEnd && missing.length === 0) ? 'success' : 'leak';

     setAnimationState({
       active: true,
       path,
       currentIndex: 0,
       status,
       missingControls: missing
     });
  };

  const renderCellContent = (cell: GridCell, idx: number) => {
    let activeClass = 'flow-paused';
    if (animationState.active) {
      const stepIndex = animationState.path.indexOf(idx);
      if (stepIndex !== -1 && stepIndex <= animationState.currentIndex) {
        if (animationState.status === 'leak' && stepIndex === animationState.path.length - 1) {
          activeClass = 'flow-leak';
        } else {
          activeClass = 'flow-active';
        }
      }
    }

    let content = null;
    switch (cell.type) {
      case 'Source':
        return (
          <div className={`flex flex-col items-center justify-center h-full w-full bg-yellow-100 rounded-none border-4 ${activeClass === 'flow-active' ? 'border-emerald-500 shadow-[4px_4px_0_0_rgba(16,185,129,1)]' : 'border-black comic-shadow'} p-2 z-10 relative transition-all duration-300`}>
            <span className={`text-sm font-bangers uppercase mb-1 ${activeClass === 'flow-active' ? 'text-emerald-500' : 'text-blue-600'}`}>{currentLevel.sourceNode.geography}</span>
            <div className={`w-10 h-10 border-2 border-black rounded flex items-center justify-center mb-1 ${activeClass === 'flow-active' ? 'bg-emerald-400 text-black' : 'bg-blue-400 text-black'}`}>
              <Database className="w-6 h-6" />
            </div>
            <span className="text-xs font-bangers text-black text-center leading-tight tracking-wider">{cell.label}</span>
          </div>
        );
      case 'Destination':
        return (
          <div className={`flex flex-col items-center justify-center h-full w-full bg-yellow-100 rounded-none border-4 ${activeClass === 'flow-active' ? 'border-emerald-500 shadow-[4px_4px_0_0_rgba(16,185,129,1)]' : 'border-black comic-shadow'} p-2 z-10 relative transition-all duration-300`}>
            <span className={`text-sm font-bangers uppercase mb-1 ${activeClass === 'flow-active' ? 'text-emerald-500' : 'text-slate-600'}`}>{currentLevel.destinationNode.geography}</span>
            <div className={`w-10 h-10 border-2 border-black rounded flex items-center justify-center mb-1 ${activeClass === 'flow-active' ? 'bg-emerald-400 text-black' : 'bg-slate-300 text-black'}`}>
              <Server className="w-6 h-6" />
            </div>
            <span className="text-xs font-bangers text-black text-center leading-tight tracking-wider">{cell.label}</span>
          </div>
        );
      case 'Encryption':
      case 'Anonymization':
      case 'DPA':
      case 'SCC':
      case 'TIA':
      case 'CookieConsent':
      case 'DPIA':
        const iconMap: Record<string, React.ReactNode> = {
          Encryption: <Lock className="w-8 h-8" />,
          Anonymization: <UserX className="w-8 h-8" />,
          DPA: <FileText className="w-8 h-8" />,
          SCC: <Globe className="w-8 h-8" />,
          TIA: <ShieldAlert className="w-8 h-8" />,
          CookieConsent: <CheckCircle className="w-8 h-8" />,
          DPIA: <FileText className="w-8 h-8" />
        };
        content = (
          <div 
            onClick={(e) => removeTool(e, idx)}
            className={`flex flex-col items-center justify-center w-20 h-20 text-white border-4 border-black comic-shadow p-2 z-10 relative cursor-pointer hover:-translate-y-1 transition-all duration-300 ${
              activeClass === 'flow-active' ? 'bg-emerald-500' :
              activeClass === 'flow-leak' ? 'bg-red-500 animate-pulse' :
              'bg-blue-500'
            }`}
          >
            <span className="text-xs font-bangers uppercase mb-0.5 tracking-wider truncate w-full text-center">{cell.type}</span>
            <div>{iconMap[cell.type]}</div>
          </div>
        );
        break;
    }

    let pipeSvg = null;
    switch (cell.pipeShape) {
      case 'straight': pipeSvg = <PipeStraight activeClass={activeClass} />; break;
      case 'L': pipeSvg = <PipeL activeClass={activeClass} />; break;
      case 'T': pipeSvg = <PipeT activeClass={activeClass} />; break;
      case 'cross': pipeSvg = <PipeCross activeClass={activeClass} />; break;
    }

    return (
      <div className="w-full h-full flex flex-col items-center justify-center relative">
        {pipeSvg && (
          <div 
            className="absolute inset-0 transition-transform duration-300 ease-in-out" 
            style={{ transform: `rotate(${cell.rotation}deg)` }}
          >
            {pipeSvg}
          </div>
        )}
        {content}
      </div>
    );
  };

  const tools: { type: ToolType; label: string; icon: React.ReactNode }[] = [
    { type: 'Encryption', label: 'Encryption', icon: <Lock className="w-5 h-5" /> },
    { type: 'Anonymization', label: 'Anonymization', icon: <UserX className="w-5 h-5" /> },
    { type: 'DPA', label: 'Data Processing Agreement', icon: <FileText className="w-5 h-5" /> },
    { type: 'SCC', label: 'Standard Contractual Clauses', icon: <Globe className="w-5 h-5" /> },
    { type: 'CookieConsent', label: 'Cookie Consent', icon: <CheckCircle className="w-5 h-5" /> },
    { type: 'DPIA', label: 'Data Protection Impact Assessment', icon: <FileText className="w-5 h-5" /> },
  ];

  if (requiredControls.includes('TIA')) {
    tools.push({ type: 'TIA', label: 'Transfer Impact Assessment', icon: <ShieldAlert className="w-5 h-5" /> });
  }
  if (incident.type === 'BREACH') {
    tools.push({ type: 'Patch', label: 'Incident Response Patch', icon: <Wrench className="w-5 h-5" /> });
  }

  return (
    <div className="flex flex-col h-screen w-full halftone-bg text-slate-900 font-comic overflow-hidden">
      <PerformanceMetrics />
      {/* Top Header */}
      <header className="h-16 flex items-center justify-between px-6 bg-red-500 text-white border-b-4 border-black comic-shadow shrink-0 z-10">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-yellow-400 border-2 border-black rounded flex items-center justify-center font-bold text-xs text-black">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bangers tracking-tight text-white">Data Flow Pipeline <span className="text-yellow-200 font-bangers ml-2">GDPR Simulator</span></h1>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bangers uppercase text-white tracking-widest">Time Remaining</span>
            <span className="font-bangers text-2xl text-yellow-300">{formatTime(timeLeft)}</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bangers uppercase text-white tracking-widest">Budget</span>
              <span className="font-bangers text-2xl text-emerald-300">€{budget.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bangers uppercase text-white tracking-widest">Resources</span>
              <span className="font-bangers text-2xl text-emerald-300">{resources}h</span>
            </div>
          </div>
          
          <button 
            onClick={checkCompliance}
            className="bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-2 rounded font-bangers text-xl uppercase tracking-widest transition-colors comic-shadow border-4 border-black flex items-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Test Data Flow</span>
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        
        {/* Left Sidebar: ROPA Briefing */}
        <aside className="w-72 flex flex-col gap-4 shrink-0 overflow-y-auto p-1">
          <div className="bg-white comic-panel p-5 flex-1">
            <h2 className="text-xl font-bangers text-black uppercase tracking-widest mb-4 flex items-center gap-2 border-b-4 border-black pb-2">
              <span className="w-3 h-3 bg-red-500 comic-badge"></span> ROPA Briefing
            </h2>
            
            <div className="space-y-4">
              <div className="p-3 bg-yellow-50 comic-panel-sm">
                <h3 className="text-lg font-bangers text-black uppercase mb-1">Active Request</h3>
                <div className="text-sm leading-relaxed text-black font-bold">
                  {currentLevel.scenarioDescription}
                </div>
              </div>
              
              <div className="p-3 bg-blue-50 comic-panel-sm mt-4">
                <h3 className="text-lg font-bangers text-black uppercase mb-1">Data Classification</h3>
                <div className="inline-flex items-center px-3 py-1 bg-red-500 text-white comic-badge rounded-full font-bangers tracking-wider">
                  {currentLevel.dataType}
                </div>
              </div>
              
              <div className="pt-4 mt-4">
                <h3 className="text-lg font-bangers text-black uppercase mb-2">Transfer Vector</h3>
                <div className="flex items-center justify-between text-sm font-bold bg-white comic-panel-sm p-2">
                  <div className="flex flex-col">
                    <span className="text-black">{currentLevel.sourceNode.label}</span>
                    <span className="text-xs text-red-600 font-bangers uppercase">{currentLevel.sourceNode.geography}</span>
                  </div>
                  <div className="h-1 bg-black w-10 mx-2"></div>
                  <div className="flex flex-col items-end">
                    <span className="text-black">{currentLevel.destinationNode.label}</span>
                    <span className="text-xs text-blue-600 font-bangers uppercase">{currentLevel.destinationNode.geography}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4">
                <h3 className="text-lg font-bangers text-black uppercase mb-3">Required Controls</h3>
                <div className="flex flex-wrap gap-2">
                  {requiredControls.map(ctrl => (
                    <span key={ctrl} className="px-2 py-1 bg-yellow-400 text-black font-bangers rounded uppercase tracking-wider comic-badge">
                      {ctrl}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 comic-panel p-5 text-white">
            <h3 className="text-lg font-bangers text-yellow-400 uppercase mb-2 tracking-widest">Schema Reference</h3>
            <pre className="text-[9px] font-mono leading-tight text-blue-300 overflow-x-auto whitespace-pre-wrap">
{JSON.stringify(currentLevel, null, 2)}
            </pre>
          </div>
        </aside>

        {/* Center: Pipeline Grid */}
        <main className="flex-1 bg-white comic-panel relative overflow-hidden flex flex-col m-1">
          <div className="flex justify-between items-center px-6 py-4 border-b-4 border-black bg-yellow-100 shrink-0">
            <div className="flex gap-4 items-center">
              <span className="px-3 py-1 bg-red-500 text-white font-bangers text-lg rounded uppercase tracking-wider comic-badge">Article 44-50</span>
              <h3 className="text-xl font-bangers text-black uppercase tracking-widest">Data Pipeline Designer</h3>
            </div>
            <div className="text-lg font-bangers text-black uppercase tracking-widest bg-white comic-badge px-2">Grid Size: {currentLevel.gridSize.cols}x{currentLevel.gridSize.rows}</div>
          </div>
          
          <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-auto relative bg-white halftone-bg-light">
            {/* Background grid pattern */}
            
            <div className="relative z-10 w-full max-w-4xl bg-white comic-panel p-6">
              <div 
                className="grid gap-4"
                style={{ 
                  gridTemplateColumns: `repeat(${currentLevel.gridSize.cols}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${currentLevel.gridSize.rows}, minmax(100px, 1fr))`
                }}
              >
                {grid.map((cell, idx) => (
                  <div
                    key={cell.id}
                    data-cell-index={idx}
                    onClick={() => handleCellClick(idx)}
                    className={`relative rounded-xl transition-all ${
                      cell.type === 'Empty' && cell.pipeShape === 'none'
                        ? 'border-4 border-dashed border-black bg-white/50 cursor-default hover:bg-yellow-100' 
                        : 'comic-panel-sm hover:scale-[1.02] cursor-pointer bg-white'
                    } ${incident.type === 'BREACH' && incident.data?.targetPipe === idx ? 'ring-4 ring-orange-500 animate-pulse' : ''}`}
                  >
                    {renderCellContent(cell, idx)}
                    
                    {animationState.active && animationState.path[animationState.currentIndex] === idx && (
                      <motion.div
                        layoutId="packet"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 m-auto w-4 h-4 rounded-full z-50 ${
                          animationState.status === 'leak' && animationState.currentIndex === animationState.path.length - 1
                            ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]'
                            : 'bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)]'
                        }`}
                      />
                    )}
                    
                    {animationState.active && animationState.status === 'leak' && animationState.currentIndex === animationState.path.length - 1 && animationState.path[animationState.path.length - 1] === idx && (
                       <motion.div
                         initial={{ scale: 0, opacity: 1 }}
                         animate={{ scale: 3, opacity: 0 }}
                         transition={{ duration: 1, repeat: Infinity }}
                         className="absolute inset-0 m-auto w-8 h-8 rounded-full border-2 border-red-500 z-40 pointer-events-none"
                       />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-center text-lg font-bangers text-black mt-6 flex items-center justify-center relative z-10 bg-yellow-400 px-4 py-2 rounded-full comic-badge comic-shadow max-w-lg mx-auto">
              <CheckCircle className="w-6 h-6 mr-2 text-black" />
              Build a compliant data flow path. Click a placed control to remove it.
            </p>
          </div>
        </main>

        {/* Right Sidebar: Compliance Toolkit */}
        <aside className="w-72 bg-white comic-panel p-4 flex flex-col gap-4 shrink-0 overflow-y-auto">
          <h2 className="text-xl font-bangers text-black uppercase tracking-widest px-1 flex items-center border-b-4 border-black pb-2">
            <ShieldCheck className="w-6 h-6 mr-2 text-red-500" />
            Compliance Toolkit
          </h2>
          
          <div className="space-y-3">
            {tools.map((tool) => (
              <div
                key={tool.type}
                onPointerDown={(e) => handlePointerDown(e, tool.type)}
                className="group cursor-grab active:cursor-grabbing touch-none"
              >
                <div className="bg-white p-3 border-4 border-black comic-shadow hover:-translate-y-1 transition-transform flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-400 text-black border-2 border-black rounded flex items-center justify-center">
                    {tool.icon}
                  </div>
                  <div>
                    <p className="text-lg font-bangers text-black uppercase tracking-wider">{tool.label}</p>
                    <p className="text-[12px] text-red-600 font-bangers uppercase tracking-wider">{tool.type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto p-4 bg-cyan-200 comic-panel-sm">
            <p className="text-lg font-bangers text-black uppercase mb-1 tracking-wider border-b-2 border-black pb-1">Pro Tip</p>
            <p className="text-sm font-bold text-black pt-1">
              Under the <span className="text-red-600 font-bangers text-lg">Schrems II</span> ruling, you must deploy SCCs and conduct a supplementary TIA for US transfers.
            </p>
          </div>
        </aside>
        
      </div>
      
      {/* Footer */}
      <footer className="h-10 bg-black px-6 flex items-center justify-between text-lg font-bangers text-white uppercase tracking-widest shrink-0 border-t-4 border-black">
        <div className="flex gap-4">
          <span className="text-yellow-400">Session: GRC-EXP-101</span>
          <span className="text-red-400">Risk Level: High</span>
        </div>
        <div className="text-emerald-400">Current Compliance Score: 32%</div>
      </footer>

      {/* Custom Drag Overlay */}
      {dragState.isDragging && dragState.tool && (
        <div 
          className="fixed pointer-events-none z-[100] flex items-center justify-center w-16 h-16 bg-blue-500 border-4 border-black text-white comic-shadow opacity-90"
          style={{ 
            left: dragState.x - 32, 
            top: dragState.y - 32 
          }}
        >
          {tools.find(t => t.type === dragState.tool)?.icon}
        </div>
      )}
      {/* Incident Modals */}
      {incident.type && incident.showModal && (
        <div className="fixed inset-0 bg-black/60 halftone-bg z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white comic-panel max-w-md w-full overflow-hidden"
          >
            {incident.type === 'DSAR' && (
              <div className="p-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 border-4 border-black rounded-full flex items-center justify-center mb-4 comic-shadow">
                  <Search className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bangers text-black mb-2 uppercase">Data Subject Access Request</h2>
                <p className="text-xl font-comic text-slate-800 mb-4 font-bold">
                  Article 15 Alert! A user has requested access to their data. You must find their record in the Database and extract it before the 2-minute deadline.
                </p>
                <div className="bg-yellow-100 p-4 comic-panel-sm mb-6">
                  <p className="text-lg font-bangers text-red-600 uppercase mb-1">Target User ID</p>
                  <p className="text-2xl font-bangers text-black">{incident.data?.targetId}</p>
                </div>
                <button 
                  onClick={() => { setIncident(prev => ({ ...prev, showModal: false })); setDsarOpen(true); }}
                  className="w-full bg-blue-500 hover:bg-blue-400 text-white font-bangers text-2xl tracking-widest py-3 px-4 transition-colors comic-panel-sm"
                >
                  Open Database
                </button>
              </div>
            )}

            {incident.type === 'BREACH' && (
              <div className="p-6 border-t-8 border-orange-500">
                <div className="w-16 h-16 bg-orange-100 text-orange-600 border-4 border-black comic-shadow rounded-full flex items-center justify-center mb-4">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bangers text-black mb-2 uppercase">Data Vulnerability Detected!</h2>
                <p className="text-xl font-comic font-bold text-slate-800 mb-4">
                  A segment of your pipeline is exposed and at risk of a data breach. You have 60 seconds to apply an Incident Response Patch!
                </p>
                <button 
                  onClick={() => setIncident(prev => ({ ...prev, showModal: false }))}
                  className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bangers text-2xl tracking-widest py-3 px-4 transition-colors comic-panel-sm"
                >
                  Action Required
                </button>
              </div>
            )}

            {incident.type === 'SCHREMS' && (
              <div className="p-6 border-t-8 border-red-500">
                <div className="w-16 h-16 bg-red-100 text-red-600 border-4 border-black comic-shadow rounded-full flex items-center justify-center mb-4">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bangers text-black mb-2 uppercase">Schrems II Invalidation</h2>
                <p className="text-xl font-comic font-bold text-slate-800 mb-4">
                  Breaking News: The regulatory framework for US data transfers has changed. Standard DPAs are no longer sufficient.
                </p>
                <p className="text-xl font-bangers text-red-600 mb-6">
                  Requirement: Replace any DPA with a Transfer Impact Assessment (TIA) node.
                </p>
                <button 
                  onClick={acknowledgeSchrems}
                  className="w-full bg-black hover:bg-slate-800 text-yellow-400 font-bangers text-2xl tracking-widest py-3 px-4 transition-colors comic-panel-sm"
                >
                  Acknowledge & Update Toolkit
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Database Modal for DSAR */}
      {dsarOpen && (
        <div className="fixed inset-0 bg-black/60 halftone-bg z-[150] flex items-center justify-center p-8">
          <div className="bg-white comic-panel w-full max-w-3xl flex flex-col h-[600px] overflow-hidden">
            <div className="h-16 bg-red-500 border-b-4 border-black text-white px-6 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <Database className="w-8 h-8 text-yellow-400" />
                <span className="font-bangers text-2xl tracking-widest">Enterprise Identity Database</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-yellow-300 font-bangers text-2xl animate-pulse">{formatTime(incident.timeLeft)}</span>
                <button onClick={() => setDsarOpen(false)} className="text-white hover:text-yellow-200">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 bg-yellow-100 border-b-4 border-black flex gap-4">
              <div className="relative flex-1">
                <Search className="w-6 h-6 absolute left-3 top-1/2 -translate-y-1/2 text-black" />
                <input 
                  type="text" 
                  value={dsarSearch}
                  onChange={(e) => setDsarSearch(e.target.value)}
                  placeholder="Search by User ID (e.g., USR-XXXX)..."
                  className="w-full pl-12 pr-4 py-3 border-4 border-black outline-none font-comic text-xl focus:bg-yellow-50 transition-all comic-shadow"
                />
              </div>
              <button 
                onClick={handleDsarSearch}
                className="bg-blue-500 hover:bg-blue-400 text-white px-8 font-bangers text-2xl tracking-widest transition-colors comic-panel-sm"
              >
                Query
              </button>
            </div>
            
            <div className="flex-1 p-6 overflow-auto bg-white">
              {dsarFound ? (
                <div className="bg-emerald-100 border-4 border-black comic-shadow p-6 mt-4">
                  <h3 className="text-emerald-800 font-bangers text-3xl mb-4 flex items-center gap-2">
                    <CheckCircle className="w-8 h-8 text-black" /> Record Found
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                    <div>
                      <span className="text-red-600 font-bangers uppercase text-lg block mb-1">User ID</span>
                      <span className="font-comic font-bold text-xl text-black">{incident.data?.targetId}</span>
                    </div>
                    <div>
                      <span className="text-red-600 font-bangers uppercase text-lg block mb-1">Status</span>
                      <span className="font-comic font-bold text-xl text-black">Active</span>
                    </div>
                    <div>
                      <span className="text-red-600 font-bangers uppercase text-lg block mb-1">Data Types</span>
                      <span className="font-comic font-bold text-xl text-black">PII, Financial</span>
                    </div>
                    <div>
                      <span className="text-red-600 font-bangers uppercase text-lg block mb-1">Location</span>
                      <span className="font-comic font-bold text-xl text-black">EU-West</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleDsarExtract}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 border-4 border-black text-white font-bangers text-2xl tracking-widest py-3 transition-colors comic-shadow"
                  >
                    Extract & Send (Fulfill DSAR)
                  </button>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <Database className="w-16 h-16 mb-4 opacity-20" />
                  <p>Enter a User ID to query the database.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Executive Summary Modal */}
      {gameComplete && (
        <div className="fixed inset-0 bg-black/80 halftone-bg z-[300] flex items-center justify-center p-8 overflow-y-auto">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-white comic-panel max-w-4xl w-full overflow-hidden flex flex-col"
          >
            <div className="bg-red-500 border-b-4 border-black p-8 flex items-center justify-between text-white shrink-0">
              <div>
                <h2 className="text-4xl font-bangers uppercase tracking-tight mb-2">Executive DPIA Summary</h2>
                <p className="text-yellow-200 font-bangers text-xl">Data Pipeline Compliance Audit Report</p>
              </div>
              <div className="bg-white text-emerald-500 border-4 border-black p-4 flex items-center gap-3 comic-shadow">
                <ShieldCheck className="w-10 h-10 text-emerald-500" />
                <div>
                  <div className="text-lg uppercase font-bangers tracking-wider text-black">Final Score</div>
                  <div className="text-4xl font-bangers text-emerald-600">
                    {Math.max(0, budget - (leaks.length * 1000) + (timeLeft * 10)).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-yellow-50 flex-1 grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bangers text-black uppercase tracking-wider mb-6 border-b-4 border-black pb-2">Audit Findings</h3>
                {leaks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-emerald-600 bg-white comic-panel">
                    <CheckCircle className="w-16 h-16 mb-3 text-emerald-500" />
                    <span className="font-bangers text-3xl">Zero Violations Detected</span>
                    <span className="text-xl mt-1 text-black font-bangers">Perfect GDPR Compliance</span>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {leaks.map((leak, idx) => (
                      <div key={idx} className="bg-white comic-panel-sm p-4">
                        <div className="flex justify-between items-start mb-2 border-b-2 border-black pb-2">
                          <span className="text-lg font-bangers text-red-600 uppercase">Violation #{idx + 1}</span>
                          <span className="text-sm font-comic font-bold bg-yellow-400 text-black px-2 py-0.5 border-2 border-black">{leak.levelId}</span>
                        </div>
                        <ul className="space-y-1 mb-3">
                          {leak.articleViolations.map((v, i) => (
                            <li key={i} className="text-md font-bold text-red-700 flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-black" /> {v}
                            </li>
                          ))}
                        </ul>
                        <div className="text-sm text-black bg-slate-200 p-2 border-2 border-black">
                          <span className="font-bangers text-lg">Missing Controls:</span> {leak.missingControls.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bangers text-black uppercase tracking-wider mb-4 border-b-4 border-black pb-2">Compliance Metrics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white comic-panel-sm p-4 text-center">
                      <div className="text-lg font-bangers uppercase text-blue-600 mb-1">Time Remaining</div>
                      <div className="text-3xl font-bangers text-black">{formatTime(timeLeft)}</div>
                    </div>
                    <div className="bg-white comic-panel-sm p-4 text-center">
                      <div className="text-lg font-bangers uppercase text-red-600 mb-1">Total Leaks</div>
                      <div className="text-3xl font-bangers text-black">{leaks.length}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-100 border-4 border-black comic-shadow p-5 mt-8">
                  <h3 className="text-xl font-bangers text-black uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Lock className="w-6 h-6 text-blue-600" /> Cryptographic Proof
                  </h3>
                  <p className="text-md font-comic font-bold text-blue-800 mb-3">
                    This hash verifies your completion state for LMS integration.
                  </p>
                  <div className="bg-white border-2 border-black p-3 overflow-x-auto">
                    <code className="text-blue-600 font-comic font-bold text-sm break-all">
                      {completionHash || "Generating hash..."}
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}


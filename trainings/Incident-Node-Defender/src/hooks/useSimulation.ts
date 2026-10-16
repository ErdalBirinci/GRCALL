import { useState, useEffect, useCallback, useRef } from 'react';
import { NetworkTopology, GamePhase, ExecutiveDilemma } from '../types';
import { generateNetwork } from '../data/schema';

export interface Alert {
  id: string;
  type: 'INFO' | 'WARNING' | 'CRITICAL' | 'SYSTEM';
  message: string;
  time: string;
}

export interface UserAction {
  time: string;
  action: string;
  type: 'positive' | 'negative' | 'neutral';
}

export function useSimulation() {
  const [topology, setTopology] = useState<NetworkTopology>(generateNetwork());
  const [elapsedMinutes, setElapsedMinutes] = useState(0);
  const [continuityScore, setContinuityScore] = useState(100.0);
  const [gameState, setGameState] = useState<'intro' | 'running' | 'fired' | 'contained'>('intro');
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [userActions, setUserActions] = useState<UserAction[]>([]);
  
  const [gamePhase, setGamePhase] = useState<GamePhase>('intro');
  const [isPaused, setIsPaused] = useState(false);
  const [activeDilemma, setActiveDilemma] = useState<ExecutiveDilemma | null>(null);
  const [resourcePoints, setResourcePoints] = useState(0);
  const [patientZeroId, setPatientZeroId] = useState<string | null>(null);
  
  const simulationSpeed = 1.066; 
  const infectionInterval = 8000; // Slower deliberate spread

  const elapsedMinutesRef = useRef(elapsedMinutes);
  useEffect(() => {
    elapsedMinutesRef.current = elapsedMinutes;
  }, [elapsedMinutes]);

  const logAction = useCallback((action: string, type: UserAction['type']) => {
    const mins = elapsedMinutesRef.current;
    const hours = Math.floor(mins / 60);
    const minutes = Math.floor(mins % 60);
    const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} HRS`;
    setUserActions(prev => [...prev, { time: timeStr, action, type }]);
  }, []);

  const addAlert = useCallback((type: Alert['type'], message: string) => {
    setAlerts(prev => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      return [{ id: Math.random().toString(36).substring(7), type, message, time: timeStr }, ...prev].slice(0, 50);
    });
  }, []);

  // Initialize Patient Zero
  useEffect(() => {
    setTopology(prev => {
      const edges = prev.nodes.filter(n => n.type === 'edge');
      if (edges.length === 0) return prev;
      const patientZero = edges[Math.floor(Math.random() * edges.length)];
      setPatientZeroId(patientZero.id);
      
      const newNodes = prev.nodes.map(n => 
        n.id === patientZero.id ? { ...n, status: 'infected' } : n
      );
      
      return { ...prev, nodes: newNodes as any };
    });
    
    setTimeout(() => addAlert('INFO', 'Routine telemetry baseline established.'), 1000);
    setTimeout(() => addAlert('WARNING', 'Unusual outbound bandwidth spike detected on external boundary.'), 4000);
    setTimeout(() => addAlert('CRITICAL', 'Encrypted C2 beaconing signatures matched. Identify source via SOC Terminal.'), 8000);
  }, [addAlert]);

  const startGame = useCallback(() => {
    setGameState('running');
    setGamePhase('detection');
    logAction('Incident Response simulation initialized', 'neutral');
  }, [logAction]);

  // Phase Transitions
  useEffect(() => {
    if (gameState !== 'running') return;
    if (gamePhase === 'detection' && elapsedMinutes >= 640) {
      setGamePhase('containment');
      addAlert('SYSTEM', 'Detection window expired. Telemetry visualizer auto-engaged. Infection is spreading.');
      logAction('Failed to identify Patient Zero in time', 'negative');
    } else if (gamePhase === 'containment' && elapsedMinutes >= 1920) {
      setGamePhase('eradication');
      addAlert('SYSTEM', 'Eradication Phase authorized. Resource allocation increased for decryption and patching.');
    }
  }, [elapsedMinutes, gamePhase, gameState, addAlert, logAction]);

  // Dilemma Triggers
  useEffect(() => {
    if (gameState !== 'running') return;
    
    // Dilemma 1: Ransom Demand
    if (gamePhase === 'containment' && elapsedMinutes > 1200 && elapsedMinutes < 1205 && !activeDilemma && !userActions.find(a => a.action.includes('Ransom'))) {
      setIsPaused(true);
      setActiveDilemma({
        id: 'ransom_demand',
        title: 'Executive Interruption: Ransom Demand',
        description: 'The ransomware group has contacted the board demanding $500k in Bitcoin to halt the spread and provide decryption keys. The board is looking to you for a recommendation.',
        options: [
          {
            label: 'Pay the Ransom (Fail Compliance Audit)',
            action: () => {
              setContinuityScore(prev => prev - 15);
              addAlert('CRITICAL', 'Ransom paid. Compliance audit failed. -15% Continuity.');
              logAction('Paid Ransom (Compliance Failure)', 'negative');
              setIsPaused(false);
              setActiveDilemma(null);
            }
          },
          {
            label: 'Rely on 3-day old Backups',
            action: () => {
              setContinuityScore(prev => prev - 25);
              addAlert('WARNING', 'Restoring from old backups. Significant data loss. -25% Continuity.');
              logAction('Refused Ransom, Relied on Backups', 'positive');
              setIsPaused(false);
              setActiveDilemma(null);
            }
          }
        ]
      });
    }

    // Dilemma 2: DPA Reporting
    if (gamePhase === 'containment' && elapsedMinutes > 1600 && elapsedMinutes < 1605 && !activeDilemma && !userActions.find(a => a.action.includes('DPA'))) {
      setIsPaused(true);
      setActiveDilemma({
        id: 'dpa_reporting',
        title: 'Executive Interruption: Regulatory Notification',
        description: 'Legal counsel advises that we are approaching the 72-hour window to report a breach to the Data Protection Authority (DPA) under GDPR (ISO 27001 A.16.1.2).',
        options: [
          {
            label: 'Notify DPA Immediately (PR Hit)',
            action: () => {
              setContinuityScore(prev => prev - 10);
              addAlert('WARNING', 'DPA notified. Negative press coverage observed. -10% Continuity.');
              logAction('Reported breach to DPA within 72 hours (ISO 27001 A.16)', 'positive');
              setIsPaused(false);
              setActiveDilemma(null);
            }
          },
          {
            label: 'Delay Notification to Investigate',
            action: () => {
              addAlert('CRITICAL', 'Notification delayed. Severe regulatory fines risk acquired.');
              logAction('Failed to notify DPA within 72 hours (Compliance Breach)', 'negative');
              setIsPaused(false);
              setActiveDilemma(null);
            }
          }
        ]
      });
    }
  }, [elapsedMinutes, gamePhase, gameState, activeDilemma, addAlert, userActions, logAction]);

  // Score Drain Mechanics
  useEffect(() => {
    if (gameState !== 'running' || isPaused) return;
    const interval = setInterval(() => {
      setContinuityScore(prev => {
        let drain = 0;
        topology.nodes.forEach(n => {
           if (n.status === 'isolated') {
               drain += n.businessValue * 0.0008; 
           } else if (n.status === 'infected') {
               drain += n.businessValue * 0.0005; 
           }
        });
        
        const nextScore = Math.max(0, prev - drain);
        if (nextScore <= 30) {
           setGameState('fired');
           addAlert('SYSTEM', 'Business continuity dropped below 30%. You have been terminated.');
           logAction('Business Continuity dropped below threshold', 'negative');
        }
        return nextScore;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [topology, gameState, isPaused, addAlert, logAction]);

  // Simulation Clock
  useEffect(() => {
    if (gameState !== 'running' || isPaused) return;
    const interval = setInterval(() => {
      setElapsedMinutes(prev => Math.min(prev + simulationSpeed, 2880));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState, isPaused]);

  // Resource Points Generation
  useEffect(() => {
    if (gameState !== 'running' || isPaused || gamePhase === 'detection') return;
    const interval = setInterval(() => {
      setResourcePoints(prev => prev + (gamePhase === 'eradication' ? 2 : 1));
    }, 2000); 
    return () => clearInterval(interval);
  }, [gameState, isPaused, gamePhase]);

  // Infection Spread BFS
  useEffect(() => {
    if (gameState !== 'running' || isPaused || gamePhase === 'detection') return;
    
    const interval = setInterval(() => {
      setTopology(prev => {
        let newInfections = false;
        const nextNodes = [...prev.nodes];
        const nextEdges = [...prev.edges];

        const infectedNodes = nextNodes.filter(n => n.status === 'infected');
        
        infectedNodes.forEach(infectedNode => {
          const connectedEdges = nextEdges.filter(e => 
            (e.source === infectedNode.id || e.target === infectedNode.id) && 
            e.status === 'active'
          );

          connectedEdges.forEach(edge => {
            const targetId = edge.source === infectedNode.id ? edge.target : edge.source;
            const targetNode = nextNodes.find(n => n.id === targetId);
            
            if (targetNode && targetNode.status === 'healthy') {
              targetNode.status = 'infected';
              edge.status = 'compromised';
              newInfections = true;
              addAlert('CRITICAL', `Lateral movement detected: Node ${targetNode.label} compromised.`);
            }
          });
        });

        if (!newInfections && infectedNodes.length === 0 && gamePhase !== 'detection') {
           setGameState('contained');
           addAlert('SYSTEM', 'Infection eradicated. Network secured.');
           logAction('Successfully eradicated all active infections', 'positive');
        }

        return newInfections ? { nodes: nextNodes, edges: nextEdges } : prev;
      });
    }, infectionInterval);

    return () => clearInterval(interval);
  }, [gameState, isPaused, gamePhase, addAlert, logAction]);

  const guessPatientZero = useCallback((nodeId: string) => {
    if (gamePhase !== 'detection' || isPaused) return;
    const node = topology.nodes.find(n => n.id === nodeId);
    if (!node) return;

    if (nodeId === patientZeroId) {
      addAlert('SYSTEM', `Correct deduction! ${node.label} identified as Patient Zero. Telemetry activated.`);
      logAction(`Identified ${node.label} as Patient Zero correctly`, 'positive');
      setGamePhase('containment');
      setElapsedMinutes(640); 
    } else {
      addAlert('WARNING', `Incorrect deduction. Investigating ${node.label} lost valuable time.`);
      logAction(`Investigated wrong node (${node.label}) for Patient Zero`, 'negative');
      setContinuityScore(prev => prev - 5);
      setElapsedMinutes(prev => prev + 60); 
    }
  }, [gamePhase, isPaused, patientZeroId, topology.nodes, addAlert, logAction]);

  const toggleNodeStatus = useCallback((nodeId: string) => {
    if (gameState !== 'running' || isPaused || gamePhase === 'detection') return;
    setTopology(prev => {
      const nextNodes = prev.nodes.map(n => {
        if (n.id === nodeId) {
          const newStatus = n.status === 'isolated' ? 'healthy' : 'isolated';
          if (newStatus === 'isolated') {
            addAlert('WARNING', `Node ${n.label} taken offline manually.`);
            logAction(`Isolated Node ${n.label}`, 'neutral');
          } else {
            addAlert('INFO', `Node ${n.label} restored to active status.`);
            logAction(`Restored Node ${n.label} to active`, 'neutral');
          }
          return { ...n, status: newStatus };
        }
        return n;
      });
      return { ...prev, nodes: nextNodes as any };
    });
  }, [gameState, isPaused, gamePhase, addAlert, logAction]);

  const cutEdge = useCallback((source: string, target: string) => {
    if (gameState !== 'running' || isPaused || gamePhase === 'detection') return;
    setTopology(prev => {
      const nextEdges = prev.edges.map(e => {
        if (e.source === source && e.target === target) {
           const newStatus = e.status === 'offline' ? 'active' : 'offline';
           if (newStatus === 'offline') {
             addAlert('WARNING', `Network segment severed between ${source} and ${target}.`);
             logAction(`Severed segment between ${source} and ${target}`, 'neutral');
           } else {
             addAlert('INFO', `Network segment restored between ${source} and ${target}.`);
             logAction(`Restored segment between ${source} and ${target}`, 'neutral');
           }
           return { ...e, status: newStatus };
        }
        return e;
      });
      return { ...prev, edges: nextEdges as any };
    });
  }, [gameState, isPaused, gamePhase, addAlert, logAction]);

  const patchNode = useCallback((nodeId: string) => {
    if (gameState !== 'running' || isPaused || gamePhase !== 'eradication') {
       addAlert('WARNING', 'Patching is only available during the Eradication phase.');
       return;
    }
    if (resourcePoints < 10) {
      addAlert('WARNING', 'Insufficient resource points to patch this node. (Requires 10)');
      return;
    }
    
    setTopology(prev => {
      const target = prev.nodes.find(n => n.id === nodeId);
      if (target && target.status === 'infected') {
        setResourcePoints(rp => rp - 10);
        addAlert('SYSTEM', `Node ${target.label} successfully patched and decrypted.`);
        logAction(`Patched and decrypted ${target.label}`, 'positive');
        const nextNodes = prev.nodes.map(n => n.id === nodeId ? { ...n, status: 'healthy' } : n);
        return { ...prev, nodes: nextNodes as any };
      }
      return prev;
    });
  }, [gameState, isPaused, gamePhase, resourcePoints, addAlert, logAction]);

  const infectedCount = topology.nodes.filter(n => n.status === 'infected').length;
  const infectionRate = (infectedCount / topology.nodes.length) * 100;

  return {
    topology,
    elapsedMinutes,
    continuityScore,
    infectionRate,
    gameState,
    gamePhase,
    isPaused,
    activeDilemma,
    resourcePoints,
    alerts,
    userActions,
    toggleNodeStatus,
    cutEdge,
    guessPatientZero,
    patchNode,
    startGame
  };
}


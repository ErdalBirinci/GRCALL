/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { initGame, getSprintDataset, MAX_SPRINTS, generateObjective, generateInsight } from './game/engine';
import { generateDataSamples } from './game/generator';
import { GameState, Dataset, Difficulty, NewsItem, GamePhase } from './types';
import { Activity, ShieldAlert, Scale, DollarSign, Database, ChevronRight, Terminal as TerminalIcon, Users, ShoppingCart, X, Award, Printer, FlaskConical, Eye, Lightbulb } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AnalyticsTab } from "./components/AnalyticsTab";

export default function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [currentDataset, setCurrentDataset] = useState<Dataset | null>(null);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [isTraining, setIsTraining] = useState(false);

  // Phase 1 State
  const [dataSamples, setDataSamples] = useState<string[]>([]);
  const [anomalyDataSamples, setAnomalyDataSamples] = useState<any[]>([]);
  const [flaggedAnomalies, setFlaggedAnomalies] = useState<Set<number>>(new Set());
  const [redactionRules, setRedactionRules] = useState<{ type: 'regex' | 'pattern', value: string, regex: RegExp }[]>([]);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Phase 2 State
  const [workingDemographics, setWorkingDemographics] = useState<Dataset['demographics'] | null>(null);
  const [workingRows, setWorkingRows] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'RESEARCH' | 'ANALYTICS'>('DASHBOARD');

  // Emergency State
  const [emergencyTimeLeft, setEmergencyTimeLeft] = useState(15);
  const [vulnerabilities, setVulnerabilities] = useState<{id: number, top: number, left: number}[]>([]);
  const [preEmergencyPhase, setPreEmergencyPhase] = useState<GamePhase>('PII_SCRUBBING');

  // Toasts State
  const [toasts, setToasts] = useState<{id: string, message: string, type: 'info' | 'alert'}[]>([]);

  const addToast = (message: string, type: 'info' | 'alert' = 'info') => {
      const id = Math.random().toString(36).substr(2, 9);
      setToasts(prev => [...prev, { id, message, type }]);
      setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== id));
      }, 5000);
  };

  useEffect(() => {
    // Wait for difficulty selection instead of auto-initializing
  }, []);

  const startGame = (difficulty: Difficulty) => {
    const initial = initGame(difficulty);
    setGameState(initial);
    setCurrentDataset(getSprintDataset(initial.currentSprint));
  };

  const checkCorporateNews = async () => {
      // Simulated API Call
      const newsItem = await new Promise<NewsItem>((resolve) => {
          setTimeout(() => {
              const headlines = [
                  { headline: "Public outcry over AI face-recognition bias.", costToAddress: 15000, trustImpact: 5 },
                  { headline: "Competitor sued for illegal PII scraping.", costToAddress: 20000, trustImpact: 8 },
                  { headline: "New 'Right to be Forgotten' law proposed.", costToAddress: 10000, trustImpact: 4 },
                  { headline: "Activist group targets corporate AI ethics.", costToAddress: 25000, trustImpact: 10 },
                  { headline: "Whistleblower claims AI models hide biased outputs.", costToAddress: 12000, trustImpact: 6 }
              ];
              const item = headlines[Math.floor(Math.random() * headlines.length)];
              resolve({
                  id: Math.random().toString(36).substr(2, 9),
                  ...item
              });
          }, 1500); // 1.5 seconds simulation
      });

      setGameState(prev => {
          if (!prev || prev.activeNews) return prev;
          addToast("New Corporate News Available!", "info");
          return { ...prev, activeNews: newsItem };
      });
  };

  const handleAddressNews = () => {
      if (!gameState || !gameState.activeNews) return;
      
      addToast(`News Addressed: Trust +${gameState.activeNews.trustImpact}`, "info");
      setGameState(prev => ({
          ...prev!,
          budget: prev!.budget - prev!.activeNews!.costToAddress,
          globalTrustScore: Math.min(100, prev!.globalTrustScore + prev!.activeNews!.trustImpact),
          activeNews: null
      }));
  };

  const handleIgnoreNews = () => {
      if (!gameState || !gameState.activeNews) return;
      addToast(`News Ignored: Trust -${Math.floor(gameState.activeNews.trustImpact / 2)}`, "alert");
      setGameState(prev => ({
          ...prev!,
          globalTrustScore: Math.max(0, prev!.globalTrustScore - Math.floor(prev!.activeNews!.trustImpact / 2)),
          activeNews: null
      }));
  };

  useEffect(() => {
     if (gameState && !gameState.isGameOver && !gameState.activeNews) {
         const interval = setInterval(() => {
             if (Math.random() > 0.5) {
                 checkCorporateNews();
             }
         }, 15000);
         return () => clearInterval(interval);
     }
  }, [gameState?.isGameOver, gameState?.activeNews]);

  useEffect(() => {
      if (gameState && !gameState.isGameOver && (gameState.currentPhase === 'PII_SCRUBBING' || gameState.currentPhase === 'DEMOGRAPHIC_BALANCING')) {
          const interval = setInterval(() => {
              if (Math.random() < 0.05) { // 5% chance every 10 seconds
                  setPreEmergencyPhase(gameState.currentPhase);
                  setGameState(prev => ({ ...prev!, currentPhase: 'EMERGENCY_PATCH' }));
                  setEmergencyTimeLeft(15);
                  
                  const numPatches = Math.floor(Math.random() * 8) + 8; // 8 to 15 patches
                  setVulnerabilities(Array.from({length: numPatches}).map((_, i) => ({
                      id: i,
                      top: Math.random() * 80 + 10,
                      left: Math.random() * 80 + 10
                  })));
                  
                  addToast("CRITICAL: Data Leakage Breach Detected!", "alert");
                  setTerminalHistory(prev => [...prev, "[CRITICAL] DATA LEAKAGE BREACH DETECTED. INITIATING EMERGENCY PROTOCOL."]);
              }
          }, 10000);
          return () => clearInterval(interval);
      }
  }, [gameState?.currentPhase, gameState?.isGameOver]);

  useEffect(() => {
      if (gameState?.currentPhase === 'EMERGENCY_PATCH') {
          const timer = setInterval(() => {
              setEmergencyTimeLeft(prev => {
                  if (prev <= 1) {
                      clearInterval(timer);
                      setGameState(g => ({
                          ...g!,
                          isGameOver: true,
                          gameOverSuccess: false,
                          gameOverReason: "Failed to contain Data Leakage Breach in time. Regulatory bodies have shut down operations.",
                          currentPhase: 'GAME_OVER'
                      }));
                      return 0;
                  }
                  return prev - 1;
              });
          }, 1000);
          return () => clearInterval(timer);
      }
  }, [gameState?.currentPhase]);

  const handlePatch = (id: number) => {
      setVulnerabilities(prev => {
          const next = prev.filter(v => v.id !== id);
          if (next.length === 0 && gameState?.currentPhase === 'EMERGENCY_PATCH') {
              setGameState(g => ({ ...g!, currentPhase: preEmergencyPhase }));
              setTerminalHistory(h => [...h, "[SYSTEM] Data breach contained. Operations resumed."]);
          }
          return next;
      });
  };

  useEffect(() => {
    if (gameState && gameState.budget <= 0 && gameState.currentPhase !== 'GAME_OVER') {
        setGameState(prev => ({
            ...prev!,
            isGameOver: true,
            gameOverSuccess: false,
            gameOverReason: "Bankrupt. Your corporate budget has been depleted.",
            currentPhase: 'GAME_OVER'
        }));
    } else if (gameState && gameState.globalTrustScore <= 0 && gameState.currentPhase !== 'GAME_OVER') {
        setGameState(prev => ({
            ...prev!,
            isGameOver: true,
            gameOverSuccess: false,
            gameOverReason: "Public Trust has reached zero. The public demands your resignation.",
            currentPhase: 'GAME_OVER'
        }));
    }
  }, [gameState?.budget, gameState?.globalTrustScore, gameState?.currentPhase]);

  useEffect(() => {
    if (gameState && currentDataset && gameState.currentPhase === 'DATA_ANOMALY') {
      const samples = generateDataSamples(gameState.currentSprint, 10, true);
      setAnomalyDataSamples(samples);
      setFlaggedAnomalies(new Set());
    }
  }, [gameState?.currentSprint, gameState?.currentPhase]);

  useEffect(() => {
    if (gameState && currentDataset && gameState.currentPhase === 'PII_SCRUBBING') {
      const samples = generateDataSamples(gameState.currentSprint, 10).map(s => JSON.stringify(s, null, 2));
      setDataSamples(samples);
      
      if (gameState.upgrades.autoRegex) {
          setRedactionRules([
             { type: 'pattern', value: 'email', regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
             { type: 'pattern', value: 'ssn', regex: /\d{3}-\d{2}-\d{4}/g },
             { type: 'pattern', value: 'phone', regex: /\d{3}-\d{4}/g },
             { type: 'pattern', value: 'credit_card', regex: /\d{4}-\d{4}-\d{4}-\d{4}/g }
          ]);
          setTerminalHistory([
            `Dataset #${gameState.currentSprint} loaded.`,
            `Auto-Regex Scanner deployed... PII patterns identified.`,
            `Sample of 10 rows extracted for manual PII scrubbing.`,
            `Type 'help' for available commands.`
          ]);
      } else {
          setRedactionRules([]);
          setTerminalHistory([
            `Dataset #${gameState.currentSprint} loaded.`,
            `Analyzing ${currentDataset.totalRows.toLocaleString()} rows...`,
            `Sample of 10 rows extracted for manual PII scrubbing.`,
            `Type 'help' for available commands.`
          ]);
      }
    }
  }, [gameState?.currentSprint, gameState?.currentPhase, gameState?.upgrades?.autoRegex]);

  useEffect(() => {
    if (gameState?.currentPhase === 'DEMOGRAPHIC_BALANCING' && currentDataset) {
      setWorkingDemographics(JSON.parse(JSON.stringify(currentDataset.demographics)));
      setWorkingRows(currentDataset.totalRows);
    }
  }, [gameState?.currentPhase, currentDataset]);

  useEffect(() => {
    if (terminalEndRef.current) {
        terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  const applyBalancingTool = (category: keyof Dataset['demographics'], tool: 'undersample' | 'oversample' | 'synthetic') => {
    if (!workingDemographics) return;

    let cost = 0;
    if (tool === 'undersample') cost = 5000;
    if (tool === 'oversample') cost = 15000;
    if (tool === 'synthetic') {
      cost = gameState!.upgrades.synthDiscount ? 20000 : 35000;
      if (gameState!.activeInsight?.effectType === 'SYNTHETIC_DISCOUNT') {
        cost = Math.floor(cost * gameState!.activeInsight.effectValue);
      }
    }

    if (gameState!.budget < cost) {
       setTerminalHistory(prev => [...prev, `[WARNING] Insufficient budget for ${tool}. Needs $${cost.toLocaleString()}.`]);
       return;
    }

    setGameState(prev => {
       const newFlags = tool === 'synthetic' ? { ...prev!.sprintFlags, usedSynthetic: true } : prev!.sprintFlags;
       return { ...prev!, budget: prev!.budget - cost, sprintFlags: newFlags };
    });

    setWorkingDemographics(prev => {
       const next = { ...prev! };
       const catData = { ...next[category] } as Record<string, number>;
       const keys = Object.keys(catData);
       
       if (tool === 'synthetic') {
           const equalShare = 100 / keys.length;
           keys.forEach(k => catData[k] = equalShare);
           setWorkingRows(r => Math.floor(r * 1.2));
       } else {
           let maxK = keys[0], minK = keys[0];
           keys.forEach(k => {
               if (catData[k] > catData[maxK]) maxK = k;
               if (catData[k] < catData[minK]) minK = k;
           });

           if (maxK !== minK) {
               const diff = catData[maxK] - catData[minK];
               let shift = Math.min(10, diff / 2);
               if (gameState!.upgrades.balanceTraining) {
                   shift = Math.min(20, diff / 1.5);
               }
               if (gameState!.staffSpecialization.biasAnalysts > 0) {
                   shift += gameState!.staffSpecialization.biasAnalysts * 2;
                   shift = Math.min(shift, diff);
               }

               if (shift > 0) {
                   catData[maxK] -= shift;
                   catData[minK] += shift;
               }
           }
           
           if (tool === 'undersample') {
               setWorkingRows(r => Math.floor(r * 0.9));
           } else {
               setWorkingRows(r => Math.floor(r * 1.05));
           }
       }
       next[category] = catData as any;
       return next;
    });
  };

  const handleTrainModel = () => {
    setIsTraining(true);
    setTimeout(() => {
      let totalPenalty = 0;
      let categories = Object.keys(workingDemographics!) as Array<keyof Dataset['demographics']>;
      
      categories.forEach(cat => {
          const data = workingDemographics![cat] as Record<string, number>;
          const keys = Object.keys(data);
          const ideal = 100 / keys.length;
          
          let catPenalty = 0;
          keys.forEach(k => {
              catPenalty += Math.abs(data[k] - ideal);
          });
          totalPenalty += catPenalty;
      });

      const sprintFairness = Math.max(0, 100 - Math.floor(totalPenalty / 2.5));
      const newGlobalFairness = Math.floor((gameState!.globalFairnessScore * gameState!.sprintsCompleted + sprintFairness) / (gameState!.sprintsCompleted + 1));
      const newGlobalDataQuality = Math.floor((gameState!.globalDataQualityScore * gameState!.sprintsCompleted + gameState!.lastSprintDataQualityScore) / (gameState!.sprintsCompleted + 1));
      
      const staffSalary = gameState!.staffCount * 5000;
      let processingCost = currentDataset!.baseCostToProcess;
      if (gameState!.upgrades.efficiencyResearch) {
          processingCost = Math.floor(processingCost * 0.7);
      }
      let budgetAfterSalary = gameState!.budget - staffSalary - processingCost;
      let newGlobalTrust = gameState!.globalTrustScore;

      let objectiveMet = false;
      if (gameState!.activeObjective) {
          const obj = gameState!.activeObjective;
          if (obj.type === 'NO_SYNTHETIC' && !gameState!.sprintFlags.usedSynthetic) objectiveMet = true;
          if (obj.type === 'HIGH_PRIVACY' && gameState!.lastSprintPrivacyScore >= 90) objectiveMet = true;
          if (obj.type === 'HIGH_FAIRNESS' && sprintFairness >= 90) objectiveMet = true;

          if (objectiveMet) {
              if (obj.rewardType === 'BUDGET') {
                  budgetAfterSalary += obj.rewardAmount;
                  addToast(`Objective Completed: +$${obj.rewardAmount.toLocaleString()}`, "info");
              } else {
                  newGlobalTrust = Math.min(100, newGlobalTrust + obj.rewardAmount);
                  addToast(`Objective Completed: Trust +${obj.rewardAmount}`, "info");
              }
          } else {
              addToast(`Objective Failed: ${obj.description}`, "alert");
          }
      }

      let newMorale = gameState!.staffMorale;
      const requiredStaff = Math.max(1, Math.ceil(currentDataset!.totalRows / 500000));
      if (gameState!.staffCount < requiredStaff) {
          newMorale -= 20;
          addToast("Understaffed! Staff Morale plummeted.", "alert");
      } else {
          newMorale = Math.min(100, newMorale + 10);
      }
      
      if (sprintFairness < 80 || gameState!.lastSprintPrivacyScore < 80) {
          newMorale -= 10;
          addToast("Poor audit results caused team stress.", "alert");
      }
      
      let finalStaffCount = gameState!.staffCount;
      if (newMorale < 30 && finalStaffCount > 0) {
          if (Math.random() < 0.5) {
              finalStaffCount--;
              addToast("Low Morale: An auditor quit!", "alert");
          }
      }

      setGameState(prev => ({
          ...prev!,
          budget: budgetAfterSalary,
          globalTrustScore: newGlobalTrust,
          globalFairnessScore: newGlobalFairness,
          globalDataQualityScore: newGlobalDataQuality,
          lastSprintFairnessScore: sprintFairness,
          staffMorale: newMorale,
          staffCount: finalStaffCount,
          history: [...prev!.history, {
              sprintId: prev!.currentSprint,
              datasetName: currentDataset!.name,
              privacyScore: prev!.lastSprintPrivacyScore,
              dataQualityScore: prev!.lastSprintDataQualityScore,
              fairnessScore: sprintFairness,
              budgetAfter: budgetAfterSalary,
              staffCount: finalStaffCount,
              staffMorale: newMorale
          }],
          currentPhase: 'SPRINT_SUMMARY'
      }));
      setIsTraining(false);
    }, 1500);
  };

  const handleFlagAnomaly = (idx: number) => {
    setFlaggedAnomalies(prev => {
      const next = new Set(prev);
      if (next.has(idx)) {
         next.delete(idx);
      } else {
         next.add(idx);
      }
      return next;
    });
  };

  const handleFinishAnomaly = () => {
    let correct = 0;
    let falsePositives = 0;
    anomalyDataSamples.forEach((sample, idx) => {
      if (sample.isCorrupted && flaggedAnomalies.has(idx)) correct++;
      if (!sample.isCorrupted && flaggedAnomalies.has(idx)) falsePositives++;
    });
    
    const reward = (correct * 5000) - (falsePositives * 2000);
    const dataQualityGain = Math.max(0, 100 - (falsePositives * 10) - (anomalyDataSamples.filter(s => s.isCorrupted).length - correct) * 10);
    
    if (reward > 0) {
      setGameState(prev => ({...prev!, budget: prev!.budget + reward}));
      addToast(`Data Hygiene Bonus: +$${reward.toLocaleString()}`, "info");
    } else if (reward < 0) {
      addToast(`Data Hygiene Penalty (False Positives)`, "alert");
    }

    setGameState(prev => ({ 
      ...prev!, 
      lastSprintDataQualityScore: dataQualityGain,
      currentPhase: (prev!.currentSprint % 3 === 0) ? 'DATA_ANOMALY' : 'PII_SCRUBBING' 
    }));
  };

  const handleCrisisChoice = (choice: 'DENY' | 'APOLOGIZE' | 'DISTRACT') => {
      let trustChange = 0;
      let budgetChange = 0;
      let message = "";

      if (choice === 'DENY') {
          if (Math.random() < 0.3) {
              trustChange = 5;
              message = "The public bought the denial! Trust slightly increased.";
          } else {
              trustChange = -25;
              budgetChange = -10000;
              message = "The denial backfired. The evidence was too strong. Huge trust hit and legal fees incurred.";
          }
      } else if (choice === 'APOLOGIZE') {
          trustChange = 10;
          budgetChange = -40000;
          message = "You apologized and paid out compensation. It hurt the wallet, but the public respected the honesty.";
      } else if (choice === 'DISTRACT') {
          budgetChange = -20000;
          if (Math.random() < 0.5) {
              trustChange = 15;
              message = "The distraction worked perfectly! People are talking about your new shiny feature instead.";
          } else {
              trustChange = -10;
              message = "The distraction failed and seemed tone-deaf. Trust took a minor hit on top of the campaign costs.";
          }
      }

      setGameState(prev => {
          let newTrust = Math.min(100, Math.max(0, prev!.globalTrustScore + trustChange));
          return {
              ...prev!,
              budget: prev!.budget + budgetChange,
              globalTrustScore: newTrust,
              currentPhase: (prev!.currentSprint % 3 === 0) ? 'DATA_ANOMALY' : 'PII_SCRUBBING'
          };
      });
      
      addToast(message, trustChange >= 0 ? "info" : "alert");
  };

  const proceedToNextSprint = () => {
     const nextSprintId = gameState!.currentSprint + 1;
     let auditFreq = 0.3;
     if (gameState!.difficulty === 'EASY') auditFreq = 0.15;
     if (gameState!.difficulty === 'HARD') auditFreq = 0.5;
     
     let rivalChange = Math.floor(Math.random() * 10) - 3;
     let newRivalDominance = Math.min(100, Math.max(0, gameState!.rivalDominance + rivalChange));
     let rivalPenalty = 0;
     if (gameState!.globalTrustScore < newRivalDominance) {
         rivalPenalty = -15000;
         addToast("Nexus AI is stealing market share due to low trust!", "alert");
     }

     let whistleblowerPhase = false;
     if (gameState!.staffMorale < 40 && Math.random() < 0.25) {
         addToast("WHISTLEBLOWER LEAK! Staff morale was too low.", "alert");
         whistleblowerPhase = true;
     }

     let newBoardApproval = Math.min(100, Math.max(0, gameState!.boardApproval + (gameState!.budget > 200000 ? 5 : -10)));
     let newRegulatorScrutiny = Math.min(100, Math.max(0, gameState!.regulatorScrutiny + (gameState!.lastSprintPrivacyScore < 90 ? 15 : -5)));

     const newInsight = generateInsight();
     let newMorale = gameState!.staffMorale;
     if (newInsight.effectType === "MORALE_BOOST") {
         newMorale = Math.min(100, newMorale + newInsight.effectValue);
     }

     setGameState(prev => ({
        ...prev!,
        currentSprint: nextSprintId,
        sprintsCompleted: prev!.sprintsCompleted + 1,
        lastSprintDataQualityScore: 100, // Reset unless anomaly modifies it
        activeEvent: undefined,
        upcomingAuditNextSprint: Math.random() < auditFreq,
        activeObjective: generateObjective(),
        activeInsight: newInsight,
        staffMorale: newMorale,
        sprintFlags: { usedSynthetic: false },
        rivalDominance: newRivalDominance,
        boardApproval: newBoardApproval,
        regulatorScrutiny: newRegulatorScrutiny,
        budget: prev!.budget + rivalPenalty,
        currentPhase: whistleblowerPhase ? 'PR_CRISIS' : (nextSprintId > 1 && Math.random() < 0.15) ? 'PR_CRISIS' : (nextSprintId % 3 === 0) ? 'DATA_ANOMALY' : 'PII_SCRUBBING'
     }));
     setCurrentDataset(getSprintDataset(nextSprintId));
  };

  const handleNextSprint = () => {
     if (gameState!.currentSprint >= MAX_SPRINTS) {
        setGameState(prev => ({ ...prev!, isGameOver: true, gameOverSuccess: prev!.budget > 0, gameOverReason: "All audits completed. Project Equitas finalized.", currentPhase: 'GAME_OVER' }));
        return;
     }

     if (gameState!.upcomingAuditNextSprint) {
         const pScore = gameState!.lastSprintPrivacyScore;
         const fScore = gameState!.lastSprintFairnessScore;
         let event: any;
         
         if (pScore < 90) {
             event = {
                 title: "EU Regulator Inspection",
                 description: `The DPA audited your last deployed model. It failed privacy standards (Score: ${pScore}). You have been fined under GDPR and public trust dropped.`,
                 budgetImpact: -50000,
                 trustImpact: -15,
                 type: 'AUDIT'
             };
         } else if (fScore < 80) {
             event = {
                 title: "PR Scandal",
                 description: `Investigative journalists found significant demographic bias in your recent deployment (Fairness: ${fScore}). Stock and budget drop, trust plummeted.`,
                 budgetImpact: -40000,
                 trustImpact: -25,
                 type: 'AUDIT'
             };
         } else {
             event = {
                 title: "EU Regulator Inspection",
                 description: `The DPA audited your last model. Flawless compliance! You received a government tech grant and a public trust boost.`,
                 budgetImpact: 25000,
                 trustImpact: 10,
                 type: 'AUDIT'
             };
         }
         
         setGameState(prev => ({ ...prev!, currentPhase: 'EVENT', activeEvent: event }));
     } else if (Math.random() < 0.2) {
         const r = Math.random();
         let event: any;
         if (r < 0.5) {
             event = {
                 title: "Budget Cut",
                 description: "Macroeconomic conditions force a corporate budget cut. You lose $20,000 for upcoming operations.",
                 budgetImpact: -20000,
                 type: 'EVENT'
             };
         } else {
             event = {
                 title: "New Law Passed",
                 description: "Age discrimination penalties have increased. Extra compliance funding granted.",
                 budgetImpact: 15000,
                 type: 'EVENT'
             };
         }
         setGameState(prev => ({ ...prev!, currentPhase: 'EVENT', activeEvent: event }));
     } else {
         proceedToNextSprint();
     }
  };

  const handleAcknowledgeEvent = () => {
      const impact = gameState!.activeEvent?.budgetImpact || 0;
      const tImpact = gameState!.activeEvent?.trustImpact || 0;
      
      const newBudget = gameState!.budget + impact;
      const newTrust = Math.max(0, Math.min(100, gameState!.globalTrustScore + tImpact));
      
      if (newBudget <= 0 || newTrust <= 0) {
          setGameState(prev => ({
              ...prev!,
              budget: newBudget,
              globalTrustScore: newTrust,
              isGameOver: true,
              gameOverSuccess: false,
              gameOverReason: newBudget <= 0 ? "Bankrupt due to fines and mismanagement." : "Public Trust fell to zero. Your company was forced to shut down.",
              currentPhase: 'GAME_OVER'
          }));
      } else {
          setGameState(prev => ({ ...prev!, budget: newBudget, globalTrustScore: newTrust }));
          proceedToNextSprint();
      }
  };

  const handleBuyUpgrade = (upgradeId: string) => {
      let cost = 0;
      let newTrust = gameState!.globalTrustScore;
      let upgrades = { ...gameState!.upgrades };

      if (upgradeId === 'autoRegex' && !upgrades.autoRegex) {
          cost = 20000;
          upgrades.autoRegex = true;
      } else if (upgradeId === 'synthDiscount' && !upgrades.synthDiscount) {
          cost = 30000;
          upgrades.synthDiscount = true;
      } else if (upgradeId === 'piiTraining' && !upgrades.piiTraining) {
          cost = 25000;
          upgrades.piiTraining = true;
      } else if (upgradeId === 'balanceTraining' && !upgrades.balanceTraining) {
          cost = 25000;
          upgrades.balanceTraining = true;
      } else if (upgradeId === 'efficiencyResearch' && !upgrades.efficiencyResearch) {
          cost = 40000;
          upgrades.efficiencyResearch = true;
      } else if (upgradeId === 'regulatoryForesight' && !upgrades.regulatoryForesight) {
          cost = 50000;
          upgrades.regulatoryForesight = true;
      } else if (upgradeId === 'prCampaign') {
          cost = 15000;
          newTrust = Math.min(100, newTrust + 20);
      }

      if (gameState!.budget >= cost) {
          setGameState(prev => ({
              ...prev!,
              budget: prev!.budget - cost,
              globalTrustScore: newTrust,
              upgrades
          }));
      }
  };

  const applyRedactions = (text: string) => {
    let result = text;
    redactionRules.forEach(rule => {
      try {
        result = result.replace(rule.regex, '[REDACTED]');
      } catch (e) {}
    });
    return result;
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim();
    setTerminalHistory(prev => [...prev, `> ${cmd}`]);
    const parts = cmd.split(' ');
    const command = parts[0];
    const arg = parts.slice(1).join(' ');

    if (command === 'redact_pattern') {
      let regex: RegExp | null = null;
      if (arg === 'email') regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
      else if (arg === 'ssn') regex = /\d{3}-\d{2}-\d{4}/g;
      else if (arg === 'phone') regex = /\d{3}-\d{4}/g;
      else if (arg === 'credit_card') regex = /\d{4}-\d{4}-\d{4}-\d{4}/g;
      
      if (regex) {
        setRedactionRules(prev => [...prev, { type: 'pattern', value: arg, regex: regex! }]);
        setTerminalHistory(prev => [...prev, `Pattern '${arg}' applied.`]);
      } else {
        setTerminalHistory(prev => [...prev, `Unknown pattern '${arg}'. Available: email, ssn, phone, credit_card`]);
      }
    } else if (command === 'redact_regex') {
      try {
        const regex = new RegExp(arg, 'g');
        setRedactionRules(prev => [...prev, { type: 'regex', value: arg, regex }]);
        setTerminalHistory(prev => [...prev, `Regex /${arg}/g applied.`]);
      } catch (e) {
        setTerminalHistory(prev => [...prev, `Invalid regex: ${arg}`]);
      }
    } else if (command === 'clear') {
      setRedactionRules([]);
      setTerminalHistory(prev => [...prev, `Redaction rules cleared.`]);
    } else if (command === 'help') {
      setTerminalHistory(prev => [...prev, 
        `Available commands:`, 
        `  redact_pattern <email|ssn|phone|credit_card>`, 
        `  redact_regex <regex>`, 
        `  clear`
      ]);
    } else {
      setTerminalHistory(prev => [...prev, `Command not found: ${command}. Type 'help'.`]);
    }
    setTerminalInput("");
  };

  const handleProcessPII = () => {
    let piiMissed = 0;
    let falsePositives = 0;

    dataSamples.forEach((original) => {
      const redactedText = applyRedactions(original);
      
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
      const ssnRegex = /\d{3}-\d{2}-\d{4}/g;
      const phoneRegex = /\d{3}-\d{4}/g;
      const creditCardRegex = /\d{4}-\d{4}-\d{4}-\d{4}/g;
      
      const missedEmails = (redactedText.match(emailRegex) || []).length;
      const missedSsns = (redactedText.match(ssnRegex) || []).length;
      const missedPhones = (redactedText.match(phoneRegex) || []).length;
      const missedCards = (redactedText.match(creditCardRegex) || []).length;
      
      piiMissed += missedEmails + missedSsns + missedPhones + missedCards;

      const originalPiiCount = (original.match(emailRegex) || []).length + 
                               (original.match(ssnRegex) || []).length + 
                               (original.match(phoneRegex) || []).length + 
                               (original.match(creditCardRegex) || []).length;
      
      const redactedCount = (redactedText.match(/\[REDACTED\]/g) || []).length;
      
      if (redactedCount > originalPiiCount) {
          falsePositives += (redactedCount - originalPiiCount);
      }
    });

    const requiredStaff = Math.max(1, Math.ceil(currentDataset!.totalRows / 500000));
    const staffShortage = Math.max(0, requiredStaff - gameState!.staffCount);

    if (staffShortage > 0) {
        piiMissed += staffShortage * 2; 
    }
    if (gameState!.staffSpecialization.privacyExperts > 0) {
        const reduction = gameState!.staffSpecialization.privacyExperts * 2;
        piiMissed = Math.max(0, piiMissed - reduction);
    }


    if (gameState!.upgrades.piiTraining) {
        piiMissed = Math.floor(piiMissed / 2);
        falsePositives = Math.floor(falsePositives / 2);
    }
    if (gameState!.activeInsight?.effectType === "PII_BONUS") {
        piiMissed = Math.floor(piiMissed * gameState!.activeInsight.effectValue);

        falsePositives = Math.floor(falsePositives / 2);
    }

    let newPrivacyScore = gameState!.globalPrivacyScore;
    let newBudget = gameState!.budget;
    let messages = [];

    if (staffShortage > 0) {
        messages.push(`[WARNING] Understaffed by ${staffShortage} auditor(s). Increased risk of PII leakage.`);
    }


    if (piiMissed > 0) {
        const penaltyMultiplier = gameState!.difficulty === 'HARD' ? 10 : gameState!.difficulty === 'EASY' ? 2 : 5;
        const penalty = piiMissed * penaltyMultiplier;
        newPrivacyScore = Math.max(0, newPrivacyScore - penalty);
        messages.push(`[ALERT] ${piiMissed} PII leaks detected! Privacy Score dropped by ${penalty}.`);
    } else {
        messages.push(`[SUCCESS] All targeted PII successfully scrubbed in sample.`);
    }

    if (falsePositives > 0) {
        const cost = falsePositives * 5000;
        newBudget -= cost;
        messages.push(`[WARNING] Model utility degraded by over-redaction (${falsePositives} false positives). Budget penalty: -$${cost.toLocaleString()}.`);
    }

    setGameState(prev => ({
        ...prev!,
        globalPrivacyScore: newPrivacyScore,
        lastSprintPrivacyScore: Math.max(0, 100 - (piiMissed * (gameState!.difficulty === 'HARD' ? 10 : gameState!.difficulty === 'EASY' ? 2 : 5))),
        budget: newBudget,
        currentPhase: 'DEMOGRAPHIC_BALANCING'
    }));

    setTerminalHistory(prev => [...prev, '--- AUDIT RESULTS ---', ...messages, 'Transitioning to Demographic Parity Audit...']);
  };

  if (!gameState || !currentDataset) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center font-comic p-6 selection:bg-yellow-300 selection:text-black relative">
        {/* Floating Toasts */}
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
          {toasts.map(toast => (
            <div key={toast.id} className={`pointer-events-auto p-4 rounded-lg comic-panel shadow-[4px_4px_0px_0px_#000] text-sm w-80 animate-in slide-in-from-right-5 duration-300 ${toast.type === 'alert' ? 'bg-rose-400 text-black' : 'bg-yellow-300 text-black'}`}>
              <div className="flex items-start gap-3">
                {toast.type === 'alert' ? <ShieldAlert className="w-6 h-6 text-black shrink-0" /> : <Activity className="w-6 h-6 text-black shrink-0" />}
                <div>
                  <span className="font-bangers text-base block uppercase tracking-wide">{toast.type === 'alert' ? '💥 ALERT!' : '⚡ INTEL!'}</span>
                  <p className="font-bold leading-snug">{toast.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showHowToPlay ? (
          <div className="max-w-3xl w-full comic-panel-lg bg-yellow-100 p-6 md:p-8 max-h-[90vh] flex flex-col relative">
            <div className="flex items-center justify-between mb-6 border-b-4 border-black pb-4 shrink-0 bg-yellow-300 -mx-6 -mt-6 md:-mx-8 md:-mt-8 p-6 rounded-t-lg">
              <div className="flex items-center gap-3">
                <span className="comic-badge bg-black text-yellow-300 px-3 py-1 text-sm font-bangers rotate-[-2deg]">ISSUE #0</span>
                <h1 className="text-3xl font-bangers text-black uppercase tracking-wider drop-shadow-[2px_2px_0px_#fff]">
                  AUDITOR'S HANDBOOK & FIELD GUIDE!
                </h1>
              </div>
              <button onClick={() => setShowHowToPlay(false)} className="comic-btn comic-btn-red p-2 text-black hover:scale-105">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto pr-3 space-y-6 text-black text-sm leading-relaxed custom-scrollbar font-bold">
              <section className="comic-panel p-4 bg-white">
                <h2 className="text-xl font-bangers text-red-600 uppercase tracking-wide mb-1 flex items-center gap-2">
                  <span>💥</span> 1. THE MISSION OVERVIEW
                </h2>
                <p className="text-stone-800">You are the Chief Data Auditor at Equitas! Your goal is to prepare sensitive datasets for AI model training over <strong>12 Sprints</strong>. Balance <strong>Privacy</strong>, <strong>Fairness</strong>, and <strong>Data Quality</strong> while defending your budget against corporate collapse!</p>
              </section>

              <section className="comic-panel p-4 bg-white">
                <h2 className="text-xl font-bangers text-teal-700 uppercase tracking-wide mb-1 flex items-center gap-2">
                  <span>🔎</span> 2. PII SCRUBBING PHASE
                </h2>
                <p className="text-stone-800">Your audit squad inspects raw datasets. Choose your tactic wisely:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-stone-900">
                  <li><strong>Auto-Regex:</strong> Cheap and fast, but risks high false positives and missing complex PII!</li>
                  <li><strong>Manual Review:</strong> Highly accurate, but burns capacity and auditor budget.</li>
                  <li><strong>Synthetic Data:</strong> Obliterates PII completely, but incurs costs.</li>
                </ul>
              </section>

              <section className="comic-panel p-4 bg-white">
                <h2 className="text-xl font-bangers text-indigo-700 uppercase tracking-wide mb-1 flex items-center gap-2">
                  <span>⚖️</span> 3. DEMOGRAPHIC BALANCING PHASE
                </h2>
                <p className="text-stone-800">Ensure representation across demographic distributions to eliminate AI bias!</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-stone-900">
                  <li><strong>Oversampling:</strong> Boosts underrepresented groups without losing data.</li>
                  <li><strong>Undersampling:</strong> Trims overrepresented majorities, but reduces row count.</li>
                  <li><strong>Synthetic Augmentation:</strong> Generates synthetic samples for peak fairness.</li>
                </ul>
              </section>

              <section className="comic-panel p-4 bg-white">
                <h2 className="text-xl font-bangers text-amber-600 uppercase tracking-wide mb-1 flex items-center gap-2">
                  <span>👔</span> 4. SQUAD MANAGEMENT & SPECIALIZATIONS
                </h2>
                <p className="text-stone-800">Hire auditors to handle heavy datasets. Train unspecialized staff into <strong>Privacy Experts</strong> or <strong>Bias Analysts</strong> for permanent sprint bonuses! Keep morale high or face sudden resignations!</p>
              </section>

              <div className="comic-panel bg-yellow-300 p-4 font-bangers text-lg text-black text-center rotate-1">
                🏆 WIN CONDITION: SURVIVE 12 SPRINTS WITH POSITIVE BUDGET AND HIGH PUBLIC TRUST!
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-4 border-black shrink-0">
              <button onClick={() => setShowHowToPlay(false)} className="comic-btn comic-btn-yellow w-full text-xl py-3 text-black">
                UNDERSTOOD! LET'S PLAY THE COMIC! 🚀
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-2xl w-full comic-panel-lg bg-yellow-300 p-8 relative overflow-hidden shadow-[10px_10px_0px_0px_#000]">
            {/* Comic Cover Header Badges */}
            <div className="flex justify-between items-center mb-4">
              <span className="comic-badge bg-red-500 text-white px-3 py-1 text-sm font-bangers rotate-[-2deg]">
                ISSUE #1 • SPECIAL EDITION
              </span>
              <span className="comic-badge bg-black text-yellow-300 px-3 py-1 text-sm font-bangers rotate-[2deg]">
                APPROVAL CODE: EQ-2026
              </span>
            </div>

            <div className="text-center my-6 border-y-4 border-black py-6 bg-white comic-panel">
              <div className="inline-block comic-badge bg-yellow-400 text-black px-4 py-1 text-xs font-bangers mb-2">
                THE AI GOVERNANCE GRAPHIC NOVEL
              </div>
              <h1 className="text-5xl md:text-6xl font-bangers tracking-wide text-black uppercase drop-shadow-[3px_3px_0px_#facc15]">
                EQUITAS!
              </h1>
              <p className="font-marker text-lg text-red-600 mt-1">THE DATA AUDITOR SAGA</p>
              <p className="font-comic font-bold text-stone-700 text-sm mt-2">
                Can you guide your audit squad to balance AI innovation, public trust, and strict privacy laws?
              </p>
            </div>

            <div className="mb-6">
              <button onClick={() => setShowHowToPlay(true)} className="comic-btn comic-btn-teal w-full py-3.5 text-lg flex items-center justify-center gap-2">
                <TerminalIcon className="w-6 h-6 text-black" />
                <span>READ AUDITOR'S FIELD GUIDE (RECOMMENDED)</span>
              </button>
            </div>

            <div className="comic-panel p-4 bg-amber-100 mb-6">
              <h2 className="text-base font-bangers text-black uppercase tracking-wider mb-3 text-center">
                SELECT YOUR CAMPAIGN DIFFICULTY LEVEL:
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button onClick={() => startGame('EASY')} className="comic-btn comic-btn-teal p-4 text-left flex flex-col justify-between h-32 group">
                  <span className="text-xl font-bangers text-black group-hover:underline">EASY / LENIENT</span>
                  <div className="text-xs font-comic font-bold text-stone-900 leading-tight">
                    • Budget: $350k<br/>
                    • PII Penalty: Low (2x)<br/>
                    • Audit Risk: 15%
                  </div>
                </button>
                <button onClick={() => startGame('MEDIUM')} className="comic-btn comic-btn-yellow p-4 text-left flex flex-col justify-between h-32 group">
                  <span className="text-xl font-bangers text-black group-hover:underline">MEDIUM / STANDARD</span>
                  <div className="text-xs font-comic font-bold text-stone-900 leading-tight">
                    • Budget: $250k<br/>
                    • PII Penalty: Medium (5x)<br/>
                    • Audit Risk: 30%
                  </div>
                </button>
                <button onClick={() => startGame('HARD')} className="comic-btn comic-btn-red p-4 text-left flex flex-col justify-between h-32 group">
                  <span className="text-xl font-bangers text-black group-hover:underline">HARD / STRICT</span>
                  <div className="text-xs font-comic font-bold text-stone-900 leading-tight">
                    • Budget: $150k<br/>
                    • PII Penalty: High (10x)<br/>
                    • Audit Risk: 50%
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 text-black font-comic selection:bg-yellow-300 selection:text-black">
      {/* Floating Toasts */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`pointer-events-auto p-4 rounded-lg comic-panel shadow-[4px_4px_0px_0px_#000] text-sm w-80 animate-in slide-in-from-right-5 duration-300 ${toast.type === 'alert' ? 'bg-rose-400 text-black' : 'bg-yellow-300 text-black'}`}>
            <div className="flex items-start gap-3">
              {toast.type === 'alert' ? <ShieldAlert className="w-6 h-6 text-black shrink-0" /> : <Activity className="w-6 h-6 text-black shrink-0" />}
              <div>
                <span className="font-bangers text-base block uppercase tracking-wide">{toast.type === 'alert' ? '💥 ALERT!' : '⚡ INTEL!'}</span>
                <p className="font-bold leading-snug">{toast.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Comic Header */}
      <header className="bg-yellow-300 border-b-4 border-black px-6 flex flex-wrap items-center justify-between sticky top-0 z-40 shrink-0 min-h-16 py-2 shadow-[0_4px_0_0_#000]">
        <div className="flex items-center gap-6 h-full flex-wrap">
          <div className="flex items-center gap-3 pr-6 border-r-4 border-black">
            <span className="comic-badge bg-black text-yellow-300 px-2 py-0.5 text-xs font-bangers rotate-[-2deg]">EPISODE {gameState.currentSprint}</span>
            <h1 className="text-2xl font-bangers tracking-wider text-black uppercase drop-shadow-[1px_1px_0px_#fff]">
              EQUITAS <span className="text-red-600 font-marker text-lg lowercase">the auditor</span>
            </h1>
          </div>
          <nav className="flex items-center gap-3">
             <button 
                onClick={() => setActiveTab('DASHBOARD')} 
                className={`comic-btn px-3 py-1 text-sm ${activeTab === 'DASHBOARD' ? 'comic-btn-yellow bg-yellow-400 font-bold' : 'bg-white text-black'}`}
             >
                🎯 DASHBOARD
             </button>
             <button 
                onClick={() => setActiveTab('RESEARCH')} 
                className={`comic-btn px-3 py-1 text-sm ${activeTab === 'RESEARCH' ? 'comic-btn-teal bg-teal-300 font-bold' : 'bg-white text-black'}`}
             >
                🧪 RESEARCH LAB
             </button>
             <button 
                onClick={() => setActiveTab('ANALYTICS')} 
                className={`comic-btn px-3 py-1 text-sm ${activeTab === 'ANALYTICS' ? 'comic-btn-blue bg-blue-300 font-bold' : 'bg-white text-black'}`}
             >
                📊 ANALYTICS
             </button>
          </nav>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold my-1">
          <div className="flex items-center gap-3 border-r-3 border-black pr-4">
             <div className="flex flex-col items-end">
                 <span className="font-bangers text-[10px] text-black uppercase tracking-wider">NEXUS AI</span>
                 <span className="comic-badge bg-indigo-200 text-black px-1.5 py-0.2">{gameState.rivalDominance}%</span>
             </div>
             <div className="flex flex-col items-end">
                 <span className="font-bangers text-[10px] text-black uppercase tracking-wider">BOARD</span>
                 <span className={`comic-badge px-1.5 py-0.2 ${gameState.boardApproval >= 50 ? 'bg-emerald-300' : 'bg-rose-400'}`}>{gameState.boardApproval}%</span>
             </div>
             <div className="flex flex-col items-end">
                 <span className="font-bangers text-[10px] text-black uppercase tracking-wider">REGULATORS</span>
                 <span className={`comic-badge px-1.5 py-0.2 ${gameState.regulatorScrutiny >= 80 ? 'bg-rose-400 animate-pulse' : 'bg-amber-200'}`}>{gameState.regulatorScrutiny}%</span>
             </div>
          </div>
          <div className="comic-badge bg-black text-yellow-300 px-3 py-1.5 text-sm font-bangers">
            CHAPTER {gameState.currentSprint} / {MAX_SPRINTS}
          </div>
        </div>
      </header>

      <main className={`max-w-7xl mx-auto p-4 md:p-6 mt-2 ${activeTab === 'DASHBOARD' ? 'grid grid-cols-1 lg:grid-cols-3 gap-6' : ''}`}>
        
        {activeTab === 'DASHBOARD' && (
          <>
        {/* Left Column: Global Metrics */}
        <div className="lg:col-span-1 space-y-6">
          {gameState.activeObjective && (
              <div className="comic-panel-yellow p-5 relative overflow-hidden bg-yellow-200 rotate-[-0.5deg]">
                 <div className="absolute top-2 right-2 opacity-20">
                    <Award className="w-16 h-16 text-black" />
                 </div>
                 <span className="comic-header-banner text-xs mb-2">CHAPTER OBJECTIVE</span>
                 <p className="text-base font-bangers leading-tight text-black mt-1 mb-3">
                   "{gameState.activeObjective.description}"
                 </p>
                 <div className="comic-badge bg-white p-2 text-xs border-2 border-black inline-block">
                    <span className="font-bangers text-red-600 block text-[10px]">REWARD ON COMPLETION:</span>
                    {gameState.activeObjective.rewardType === 'BUDGET' 
                      ? <span className="font-bold text-black">${gameState.activeObjective.rewardAmount.toLocaleString()} CASH</span>
                      : <span className="font-bold text-black">+{gameState.activeObjective.rewardAmount} PUBLIC TRUST</span>}
                 </div>
              </div>
          )}

          {gameState.activeInsight && (
              <div className="comic-panel p-5 bg-cyan-100 rotate-[0.5deg]">
                 <span className="comic-badge bg-cyan-400 text-black px-2 py-0.5 text-xs mb-2 inline-block">💡 AUDITOR INSIGHT</span>
                 <p className="text-sm font-comic font-bold text-black leading-snug">
                   "{gameState.activeInsight.text}"
                 </p>
              </div>
          )}

          <div className="comic-panel p-5 bg-white">
            <div className="flex items-center justify-between border-b-3 border-black pb-2 mb-4">
              <h2 className="text-2xl font-bangers tracking-wide text-black uppercase">CORPORATE STATS</h2>
              <span className="comic-badge bg-yellow-300 text-black text-xs px-2 py-0.5">PANEL 1</span>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 text-black font-bangers text-base">
                    <DollarSign className="w-5 h-5 text-emerald-600" />
                    <span>BUDGET</span>
                  </div>
                  <span className="font-bangers text-xl text-emerald-700">
                    ${gameState.budget.toLocaleString()}
                  </span>
                </div>
                <div className="h-3 bg-stone-200 border-2 border-black overflow-hidden rounded-none">
                  <div className="h-full bg-emerald-400 transition-all duration-500 ease-out border-r-2 border-black" style={{ width: '100%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 text-black font-bangers text-base">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span>PUBLIC TRUST</span>
                  </div>
                  <span className="font-bangers text-base text-black">
                    {gameState.globalTrustScore} / 100
                  </span>
                </div>
                <div className="h-3 bg-stone-200 border-2 border-black overflow-hidden rounded-none">
                  <div className={`h-full transition-all duration-500 ease-out border-r-2 border-black ${gameState.globalTrustScore > 50 ? 'bg-yellow-400' : 'bg-red-500'}`} style={{ width: `${gameState.globalTrustScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 text-black font-bangers text-base">
                    <Scale className="w-5 h-5 text-indigo-600" />
                    <span>GLOBAL FAIRNESS</span>
                  </div>
                  <span className="font-bangers text-base text-black">
                    {gameState.globalFairnessScore} / 100
                  </span>
                </div>
                <div className="h-3 bg-stone-200 border-2 border-black overflow-hidden rounded-none">
                  <div className="h-full bg-indigo-400 border-r-2 border-black transition-all duration-500 ease-out" style={{ width: `${gameState.globalFairnessScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 text-black font-bangers text-base">
                    <Database className="w-5 h-5 text-teal-600" />
                    <span>DATA QUALITY</span>
                  </div>
                  <span className="font-bangers text-base text-black">
                    {gameState.globalDataQualityScore} / 100
                  </span>
                </div>
                <div className="h-3 bg-stone-200 border-2 border-black overflow-hidden rounded-none">
                  <div className="h-full bg-teal-400 border-r-2 border-black transition-all duration-500 ease-out" style={{ width: `${gameState.globalDataQualityScore}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 text-black font-bangers text-base">
                    <ShieldAlert className="w-5 h-5 text-red-600" />
                    <span>PRIVACY PROTECTION</span>
                  </div>
                  <span className="font-bangers text-base text-black">
                    {gameState.globalPrivacyScore} / 100
                  </span>
                </div>
                <div className="h-3 bg-stone-200 border-2 border-black overflow-hidden rounded-none">
                  <div className="h-full bg-red-400 border-r-2 border-black transition-all duration-500 ease-out" style={{ width: `${gameState.globalPrivacyScore}%` }}></div>
                </div>
              </div>
            </div>
          </div>


          <div className="comic-panel p-5 bg-amber-100">
             <div className="flex items-center justify-between border-b-3 border-black pb-2 mb-3">
               <h2 className="text-xl font-bangers tracking-wide text-black uppercase">AUDIT SQUAD DOSSIER</h2>
               <span className="comic-badge bg-yellow-300 text-black text-xs px-2 py-0.5">PANEL 2</span>
             </div>

             <div className="flex items-center justify-between mb-2 bg-white p-2 border-2 border-black">
                <div className="text-xs font-bangers text-black uppercase tracking-wider flex items-center gap-2">
                  AUDITORS
                  {(gameState.staffSpecialization.privacyExperts > 0 || gameState.staffSpecialization.biasAnalysts > 0) && (
                    <div className="flex gap-1 ml-1">
                      {[...Array(gameState.staffSpecialization.privacyExperts)].map((_, i) => (<ShieldAlert key={`pe-${i}`} className="w-4 h-4 text-red-600" title="Privacy Expert" />))}
                      {[...Array(gameState.staffSpecialization.biasAnalysts)].map((_, i) => (<Scale key={`ba-${i}`} className="w-4 h-4 text-indigo-600" title="Bias Analyst" />))}
                    </div>
                  )}
                </div>
                <div className="text-2xl font-bangers text-black">{gameState.staffCount} SQUAD MEMBERS</div>
             </div>

             <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bangers text-black uppercase tracking-wider">SQUAD MORALE</div>
                <div className={`comic-badge text-xs px-2 py-0.5 ${gameState.staffMorale < 40 ? 'bg-red-400 text-black' : 'bg-emerald-300 text-black'}`}>{gameState.staffMorale}%</div>
             </div>
             <div className="h-3 bg-white border-2 border-black overflow-hidden mb-3">
                <div className={`h-full border-r-2 border-black transition-all duration-500 ease-out ${gameState.staffMorale < 40 ? 'bg-red-500' : 'bg-emerald-400'}`} style={{ width: `${Math.max(0, gameState.staffMorale)}%` }}></div>
             </div>

             <div className="text-xs font-comic font-bold text-black mb-3 bg-yellow-200 border border-black p-1.5 text-center">
               REQUIRED THIS SPRINT: {Math.max(1, Math.ceil(currentDataset.totalRows / 500000))} AUDITORS
             </div>

             <div className="flex gap-2 mb-2">
                <button 
                  onClick={() => setGameState(prev => { let newCount = Math.max(0, prev!.staffCount - 1); let newPrivacy = prev!.staffSpecialization.privacyExperts; let newBias = prev!.staffSpecialization.biasAnalysts; if (newCount < newPrivacy + newBias) { if (newBias > 0) newBias--; else if (newPrivacy > 0) newPrivacy--; } return { ...prev!, staffCount: newCount, staffSpecialization: { privacyExperts: newPrivacy, biasAnalysts: newBias } }; })} 
                  className="comic-btn comic-btn-red flex-1 py-1.5 text-xs"
                >
                  - FIRE AUDITOR
                </button>
                <button 
                  onClick={() => {
                      const cost = gameState.staffMorale < 40 ? 5000 : 2000;
                      setGameState(prev => ({...prev!, staffCount: prev!.staffCount + 1, budget: prev!.budget - cost}));
                  }} 
                  disabled={gameState.budget < (gameState.staffMorale < 40 ? 5000 : 2000)}
                  className="comic-btn comic-btn-teal flex-1 py-1.5 text-xs disabled:opacity-50"
                >
                  + HIRE (${gameState.staffMorale < 40 ? '5k' : '2k'})
                </button>
             </div>

             <div className="flex gap-2">
                <button 
                  onClick={() => setGameState(prev => ({...prev!, budget: prev!.budget - 4000, staffSpecialization: {...prev!.staffSpecialization, privacyExperts: prev!.staffSpecialization.privacyExperts + 1}}))} 
                  disabled={gameState.budget < 4000 || gameState.staffCount <= (gameState.staffSpecialization.privacyExperts + gameState.staffSpecialization.biasAnalysts)}
                  className="comic-btn comic-btn-yellow flex-1 py-1.5 text-[11px] disabled:opacity-50 flex items-center justify-center gap-1"
                  title="Improves PII detection."
                >
                  <ShieldAlert className="w-3.5 h-3.5" /> PRIVACY SPECIALIST ($4k)
                </button>
                <button 
                  onClick={() => setGameState(prev => ({...prev!, budget: prev!.budget - 4000, staffSpecialization: {...prev!.staffSpecialization, biasAnalysts: prev!.staffSpecialization.biasAnalysts + 1}}))} 
                  disabled={gameState.budget < 4000 || gameState.staffCount <= (gameState.staffSpecialization.privacyExperts + gameState.staffSpecialization.biasAnalysts)}
                  className="comic-btn comic-btn-blue flex-1 py-1.5 text-[11px] disabled:opacity-50 flex items-center justify-center gap-1"
                  title="Improves fairness balancing."
                >
                  <Scale className="w-3.5 h-3.5" /> BIAS SPECIALIST ($4k)
                </button>
             </div>
          </div>

          {gameState.upgrades.regulatoryForesight && (
             <div className="comic-panel p-5 bg-amber-50">
                <h2 className="text-lg font-bangers text-black uppercase mb-2 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-teal-700" /> REGULATORY FORESIGHT RADAR
                </h2>
                {gameState.upcomingAuditNextSprint ? (
                   <div className="comic-panel bg-red-400 p-3 text-black">
                     <p className="font-bangers text-base flex items-center gap-2 mb-1">
                       <ShieldAlert className="w-5 h-5" /> ⚡ AUDIT IMMINENT NEXT CHAPTER!
                     </p>
                     <p className="text-xs font-bold">Government regulators will inspect your work at the end of this sprint!</p>
                   </div>
                ) : (
                   <div className="comic-panel bg-emerald-200 p-3 text-black">
                     <p className="font-bangers text-base flex items-center gap-2 mb-1">
                       <Activity className="w-5 h-5" /> CLEAR SKY! NO AUDIT DETECTED.
                     </p>
                     <p className="text-xs font-bold">No unexpected regulatory raids scheduled for next chapter.</p>
                   </div>
                )}
             </div>
          )}


          <div className="comic-panel p-5 bg-white">
             <div className="flex items-center justify-between border-b-3 border-black pb-2 mb-3">
               <h2 className="text-lg font-bangers text-black uppercase flex items-center gap-2">
                 <span>📰</span> DAILY BUGLE NEWS FEEDS
                 {gameState.activeNews && <span className="animate-ping inline-flex h-3 w-3 rounded-full bg-red-600"></span>}
               </h2>
             </div>
             {gameState.activeNews ? (
                <div className="comic-panel p-3 bg-yellow-200">
                  <p className="font-bangers text-base text-black leading-tight mb-2">"{gameState.activeNews.headline}"</p>
                  <p className="text-xs font-comic font-bold text-stone-800 mb-3">
                    Cost to address: <span className="font-bangers text-sm text-black">${gameState.activeNews.costToAddress.toLocaleString()}</span> (Trust: <span className="text-emerald-700 font-bold">+{gameState.activeNews.trustImpact}</span>)
                  </p>
                  <div className="flex gap-2">
                    <button 
                      onClick={handleAddressNews}
                      disabled={gameState.budget < gameState.activeNews.costToAddress}
                      className="comic-btn comic-btn-teal flex-1 py-1.5 text-xs disabled:opacity-50"
                    >
                      ADDRESS CRISIS
                    </button>
                    <button 
                      onClick={handleIgnoreNews}
                      className="comic-btn comic-btn-red flex-1 py-1.5 text-xs"
                    >
                      IGNORE
                    </button>
                  </div>
                </div>
             ) : (
                <div className="text-xs font-comic font-bold text-stone-600 italic flex items-center justify-center h-20 border-2 border-dashed border-black bg-amber-50">
                  Scanning news feeds for corporate drama...
                </div>
             )}
          </div>
          
          <div className="comic-panel p-5 bg-amber-200">
             <div className="flex justify-between items-center mb-3 border-b-2 border-black pb-2">
               <h2 className="text-lg font-bangers text-black uppercase">AUDITOR LOGS & TOOLS</h2>
               <div className="flex items-center gap-2">
                 <button onClick={() => setIsHistoryOpen(true)} className="comic-btn comic-btn-yellow px-2 py-1 text-[11px]">
                   HISTORIC ISSUES
                 </button>
                 <button onClick={() => setIsShopOpen(true)} className="comic-btn comic-btn-teal px-2 py-1 text-[11px]">
                   🛒 UPGRADES
                 </button>
               </div>
             </div>
             <div className="font-mono text-xs space-y-1.5 text-black bg-white p-3 border-2 border-black h-32 overflow-y-auto">
               <p><span className="text-teal-700 font-bold">[LOG]</span> Audit Engine operational.</p>
               <p><span className="text-teal-700 font-bold">[LOG]</span> Chapter {gameState.currentSprint} active.</p>
               <p><span className="text-red-600 font-bold">[ALERT]</span> Dataset PII Risk: {currentDataset.piiRiskLevel}.</p>
               <p className="animate-pulse text-stone-500">Awaiting squad decision...</p>
             </div>
          </div>
        </div>

        {/* Right Column: Sprint Workspace */}
        <div className="lg:col-span-2 space-y-6">
          <div className="comic-panel-yellow p-6 bg-yellow-200 relative overflow-hidden">
            <div className="flex items-start justify-between mb-4 border-b-3 border-black pb-4">
              <div>
                <span className="comic-badge bg-black text-yellow-300 px-2 py-0.5 text-xs font-bangers">
                  ACTIVE DATASET #00{gameState.currentSprint}
                </span>
                <h3 className="text-4xl font-bangers tracking-wide text-black uppercase mt-1">{currentDataset.name}</h3>
                <p className="text-black font-bold text-sm mt-1">"{currentDataset.description}"</p>
              </div>
              <div className="text-right">
                <span className={`comic-badge text-xs px-3 py-1 font-bangers uppercase ${
                  currentDataset.piiRiskLevel === 'Critical' ? 'bg-red-500 text-white animate-bounce' :
                  currentDataset.piiRiskLevel === 'High' ? 'bg-red-400 text-black' :
                  currentDataset.piiRiskLevel === 'Medium' ? 'bg-amber-300 text-black' :
                  'bg-emerald-300 text-black'
                }`}>
                  PII RISK: {currentDataset.piiRiskLevel}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="comic-panel p-3 bg-white">
                <p className="font-bangers text-xs text-stone-600 uppercase">TOTAL ROWS</p>
                <p className="font-bangers text-xl text-black">{currentDataset.totalRows.toLocaleString()}</p>
              </div>
              <div className="comic-panel p-3 bg-white">
                <p className="font-bangers text-xs text-stone-600 uppercase">PROCESSING COST</p>
                <p className="font-bangers text-xl text-emerald-700">
                  ${gameState.upgrades.efficiencyResearch ? Math.floor(currentDataset.baseCostToProcess * 0.7).toLocaleString() : currentDataset.baseCostToProcess.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {isShopOpen && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6 backdrop-blur-sm">
               <div className="comic-panel-lg bg-yellow-300 max-w-2xl w-full p-6 text-black relative">
                 <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4 bg-white p-3 border-2">
                    <h3 className="text-2xl font-bangers text-black uppercase flex items-center gap-2">
                       <ShoppingCart className="w-6 h-6 text-black" /> CORPORATE BLACK MARKET SHOP
                    </h3>
                    <button onClick={() => setIsShopOpen(false)} className="comic-btn comic-btn-red p-1 text-black">
                      <X className="w-6 h-6"/>
                    </button>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="comic-panel bg-white p-4 flex flex-col justify-between">
                       <div>
                         <h4 className="font-bangers text-lg text-black mb-1">AUTO-REGEX SCANNER</h4>
                         <p className="text-xs font-bold text-stone-800 mb-3">Scans emails & SSNs automatically in Phase 1.</p>
                       </div>
                       <button 
                          onClick={() => handleBuyUpgrade('autoRegex')}
                          disabled={gameState.upgrades.autoRegex || gameState.budget < 20000}
                          className="comic-btn comic-btn-teal w-full py-2 text-xs font-bangers disabled:opacity-50"
                       >
                         {gameState.upgrades.autoRegex ? 'PURCHASED' : 'BUY FOR $20,000'}
                       </button>
                    </div>

                    <div className="comic-panel bg-white p-4 flex flex-col justify-between">
                       <div>
                         <h4 className="font-bangers text-lg text-black mb-1">SYNTHETIC PROVIDER DEAL</h4>
                         <p className="text-xs font-bold text-stone-800 mb-3">Lowers synthetic balancing cost in Phase 2 to $20k.</p>
                       </div>
                       <button 
                          onClick={() => handleBuyUpgrade('synthDiscount')}
                          disabled={gameState.upgrades.synthDiscount || gameState.budget < 30000}
                          className="comic-btn comic-btn-teal w-full py-2 text-xs font-bangers disabled:opacity-50"
                       >
                         {gameState.upgrades.synthDiscount ? 'PURCHASED' : 'BUY FOR $30,000'}
                       </button>
                    </div>

                    <div className="comic-panel bg-white p-4 flex flex-col justify-between">
                       <div>
                         <h4 className="font-bangers text-lg text-black mb-1">REDACTION TRAINING</h4>
                         <p className="text-xs font-bold text-stone-800 mb-3">Halves PII leak penalties permanently!</p>
                       </div>
                       <button 
                          onClick={() => handleBuyUpgrade('piiTraining')}
                          disabled={gameState.upgrades.piiTraining || gameState.budget < 25000}
                          className="comic-btn comic-btn-teal w-full py-2 text-xs font-bangers disabled:opacity-50"
                       >
                         {gameState.upgrades.piiTraining ? 'PURCHASED' : 'BUY FOR $25,000'}
                       </button>
                    </div>

                    <div className="comic-panel bg-white p-4 flex flex-col justify-between">
                       <div>
                         <h4 className="font-bangers text-lg text-black mb-1">BALANCING TRAINING</h4>
                         <p className="text-xs font-bold text-stone-800 mb-3">Boosts demographic balancing effectiveness!</p>
                       </div>
                       <button 
                          onClick={() => handleBuyUpgrade('balanceTraining')}
                          disabled={gameState.upgrades.balanceTraining || gameState.budget < 25000}
                          className="comic-btn comic-btn-teal w-full py-2 text-xs font-bangers disabled:opacity-50"
                       >
                         {gameState.upgrades.balanceTraining ? 'PURCHASED' : 'BUY FOR $25,000'}
                       </button>
                    </div>

                    <div className="comic-panel bg-white p-4 flex flex-col justify-between md:col-span-2">
                       <div className="flex justify-between items-center">
                         <div>
                           <h4 className="font-bangers text-lg text-black mb-1">PR MARKETING BLITZ</h4>
                           <p className="text-xs font-bold text-stone-800">Boost Public Trust by +20 points instantly!</p>
                         </div>
                         <button 
                            onClick={() => handleBuyUpgrade('prCampaign')}
                            disabled={gameState.budget < 15000 || gameState.globalTrustScore >= 100}
                            className="comic-btn comic-btn-yellow px-6 py-2 text-xs font-bangers disabled:opacity-50"
                         >
                           LAUNCH ($15,000)
                         </button>
                       </div>
                    </div>
                 </div>
                 
                 <div className="flex justify-between items-center bg-white p-3 border-2 border-black">
                    <span className="font-bangers text-lg text-black">BUDGET: <span className="text-emerald-700">${gameState.budget.toLocaleString()}</span></span>
                    <button onClick={() => setIsShopOpen(false)} className="comic-btn comic-btn-red px-4 py-2 text-xs">CLOSE SHOP</button>
                 </div>
               </div>
            </div>
          )}

          {isHistoryOpen && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6 backdrop-blur-sm">
               <div className="comic-panel-lg bg-yellow-100 max-w-2xl w-full p-6 max-h-[85vh] flex flex-col text-black">
                 <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4 bg-yellow-300 p-3 rounded-t-lg -mx-6 -mt-6">
                    <h3 className="text-2xl font-bangers text-black uppercase flex items-center gap-2">
                       <Activity className="w-6 h-6 text-black" /> AUDIT HISTORY ARCHIVES
                    </h3>
                    <button onClick={() => setIsHistoryOpen(false)} className="comic-btn comic-btn-red p-1"><X className="w-6 h-6"/></button>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2">
                    {gameState.history.length === 0 ? (
                       <div className="comic-panel bg-white p-8 text-center font-bangers text-lg text-stone-600">NO CHAPTER HISTORY LOGGED YET!</div>
                    ) : (
                       <>
                         <div className="bg-stone-200 border border-stone-300 p-4 rounded h-64 mb-4">
                           <ResponsiveContainer width="100%" height="100%">
                             <LineChart data={gameState.history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                               <CartesianGrid strokeDasharray="3 3" stroke="#d6d3d1" />
                               <XAxis dataKey="sprintId" tick={{fontSize: 10, fill: '#78716c'}} tickFormatter={(value) => `Sprint ${value}`} />
                               <YAxis domain={[0, 100]} tick={{fontSize: 10, fill: '#78716c'}} />
                               <Tooltip 
                                  content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                      const data = payload[0].payload;
                                      return (
                                        <div className="bg-stone-50 border border-stone-300 p-3 rounded shadow-md text-xs">
                                          <p className="font-bold text-stone-800 uppercase tracking-widest mb-1">Sprint {label}</p>
                                          <p className="text-stone-600 font-mono mb-2">{data.datasetName}</p>
                                          <div className="space-y-1">
                                             <p className="text-teal-600 font-mono"><span className="text-stone-500 mr-2 uppercase text-[10px] tracking-wider">Privacy:</span>{data.privacyScore}</p>
                                             <p className="text-blue-600 font-mono"><span className="text-stone-500 mr-2 uppercase text-[10px] tracking-wider">Fairness:</span>{data.fairnessScore}</p>
                                             <p className="text-stone-800 font-mono"><span className="text-stone-500 mr-2 uppercase text-[10px] tracking-wider">Budget:</span>${data.budgetAfter.toLocaleString()}</p>
                                          </div>
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                               />
                               <Legend wrapperStyle={{ fontSize: '10px' }} />
                               <Line type="monotone" dataKey="privacyScore" name="Privacy" stroke="#0d9488" strokeWidth={2} activeDot={{ r: 6 }} />
                               <Line type="monotone" dataKey="fairnessScore" name="Fairness" stroke="#2563eb" strokeWidth={2} activeDot={{ r: 6 }} />
                             </LineChart>
                           </ResponsiveContainer>
                         </div>
                         <div className="space-y-3">
                           {gameState.history.map(entry => (
                              <div key={entry.sprintId} className="bg-stone-200 border border-stone-300 p-4 rounded flex flex-col gap-2 relative">
                                 <div className="flex justify-between items-center border-b border-stone-300 pb-2 mb-2">
                                    <div className="flex items-center gap-2">
                                       <span className="text-xs font-bold text-stone-800 uppercase tracking-widest">Sprint {entry.sprintId}</span>
                                       {entry.privacyScore === 100 && (
                                         <span className="bg-teal-500/20 text-teal-700 px-1.5 py-0.5 rounded flex items-center gap-1 text-[8px] uppercase font-bold tracking-widest" title="Perfect Privacy">
                                           <ShieldAlert className="w-3 h-3" />
                                         </span>
                                       )}
                                       {entry.fairnessScore === 100 && (
                                         <span className="bg-teal-500/20 text-teal-700 px-1.5 py-0.5 rounded flex items-center gap-1 text-[8px] uppercase font-bold tracking-widest" title="Perfect Fairness">
                                           <Scale className="w-3 h-3" />
                                         </span>
                                       )}
                                    </div>
                                    <span className="text-xs text-stone-600 font-mono">{entry.datasetName}</span>
                                 </div>
                                 <div className="grid grid-cols-3 gap-2">
                                    <div>
                                       <div className="text-[10px] text-stone-500 uppercase">Privacy</div>
                                       <div className={`font-mono text-sm ${entry.privacyScore >= 80 ? 'text-teal-600' : 'text-rose-600'}`}>{entry.privacyScore}</div>
                                    </div>
                                    <div>
                                       <div className="text-[10px] text-stone-500 uppercase">Fairness</div>
                                       <div className={`font-mono text-sm ${entry.fairnessScore >= 80 ? 'text-teal-600' : 'text-rose-600'}`}>{entry.fairnessScore}</div>
                                    </div>
                                    <div>
                                       <div className="text-[10px] text-stone-500 uppercase">Budget</div>
                                       <div className="font-mono text-sm text-stone-800">${entry.budgetAfter.toLocaleString()}</div>
                                    </div>
                                 </div>
                              </div>
                           ))}
                         </div>
                       </>
                    )}
                 </div>
                 
                 <div className="text-right shrink-0">
                    <button onClick={() => setIsHistoryOpen(false)} className="px-4 py-2 bg-stone-800 text-white rounded text-xs uppercase font-bold hover:bg-stone-700">Close History</button>
                 </div>
               </div>
            </div>
          )}

          {gameState.currentPhase === 'EMERGENCY_PATCH' ? (
              <div className="bg-rose-900 border border-rose-700 p-8 rounded shadow-xl flex flex-col items-center justify-center text-center h-[700px] relative overflow-hidden">
                 <ShieldAlert className="w-20 h-20 text-rose-500 mb-6 animate-pulse" />
                 <h2 className="text-3xl font-bold text-white tracking-widest uppercase mb-2">Data Breach Detected</h2>
                 <p className="text-rose-200 mb-8 max-w-lg">
                   A critical vulnerability is leaking PII! You have <span className="font-mono text-white text-xl">{emergencyTimeLeft}</span> seconds to patch the system. Click all active nodes to contain the breach!
                 </p>
                 
                 <div className="w-full max-w-2xl h-80 bg-stone-900 border border-rose-700 rounded relative">
                   {vulnerabilities.map(v => (
                       <div 
                           key={v.id}
                           className="absolute"
                           style={{ top: `${v.top}%`, left: `${v.left}%`, transform: 'translate(-50%, -50%)' }}
                       >
                           <button
                               onClick={() => handlePatch(v.id)}
                               className="w-8 h-8 bg-rose-500 rounded-full animate-pulse flex items-center justify-center hover:bg-rose-400 focus:outline-none"
                           >
                               <div className="w-3 h-3 bg-white rounded-full"></div>
                           </button>
                       </div>
                   ))}
                   {vulnerabilities.length === 0 && (
                       <div className="absolute inset-0 flex items-center justify-center text-teal-400 font-mono font-bold text-xl">
                          ALL SYSTEMS SECURED
                       </div>
                   )}
                 </div>
              </div>
          ) : gameState.currentPhase === 'PR_CRISIS' ? (
              <div className="bg-stone-50 border border-stone-300 rounded p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-6 text-rose-600">
                   <ShieldAlert className="w-10 h-10" />
                   <div>
                     <h2 className="text-2xl font-bold tracking-tight uppercase">PR Crisis</h2>
                     <p className="text-stone-600">A major investigative journalism report is about to drop regarding our data practices. We need to respond.</p>
                   </div>
                </div>
                
                <div className="space-y-4">
                   <button 
                      onClick={() => handleCrisisChoice('DENY')}
                      className="w-full text-left bg-white border border-stone-300 p-4 rounded hover:border-rose-400 hover:bg-rose-50 transition-colors"
                   >
                      <h3 className="font-bold text-stone-800 uppercase text-sm mb-1">Deny All Allegations</h3>
                      <p className="text-xs text-stone-600">Fight back aggressively. Risk further trust damage but save money if the story blows over.</p>
                   </button>
                   <button 
                      onClick={() => handleCrisisChoice('APOLOGIZE')}
                      className="w-full text-left bg-white border border-stone-300 p-4 rounded hover:border-teal-400 hover:bg-teal-50 transition-colors"
                   >
                      <h3 className="font-bold text-stone-800 uppercase text-sm mb-1">Public Apology & Compensation</h3>
                      <p className="text-xs text-stone-600">Pay out immediately. Guaranteed budget hit, but protects long-term trust.</p>
                   </button>
                   <button 
                      onClick={() => handleCrisisChoice('DISTRACT')}
                      className="w-full text-left bg-white border border-stone-300 p-4 rounded hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
                   >
                      <h3 className="font-bold text-stone-800 uppercase text-sm mb-1">Launch Diversion Campaign</h3>
                      <p className="text-xs text-stone-600">Spend moderate budget to bury the story. Unpredictable results.</p>
                   </button>
                </div>
              </div>
          ) : gameState.currentPhase === 'DATA_ANOMALY' ? (
              <div className="flex flex-col gap-6 h-[700px]">
                <div className="bg-stone-50 border border-stone-300 p-6 flex flex-col flex-1 rounded shadow-sm overflow-hidden">
                  <div className="flex justify-between items-center mb-4 shrink-0">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-600 flex items-center gap-2">
                      <Database className="w-4 h-4" /> Data Anomaly Report
                    </h3>
                    <button 
                       onClick={handleFinishAnomaly}
                       className="bg-teal-600 text-teal-50 px-4 py-2 rounded text-xs font-bold uppercase tracking-widest transition-colors hover:bg-teal-700"
                    >
                      Complete Review
                    </button>
                  </div>
                  
                  <div className="bg-rose-900/10 border border-rose-300 p-4 rounded mb-4 text-sm text-rose-900">
                    <p className="font-bold mb-1 flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Data Hygiene Review Required</p>
                    <p>Intel suggests corrupted records in the latest batch. Flag all corrupted rows before proceeding.</p>
                  </div>

                  <div className="flex-1 bg-stone-200 border border-stone-300 rounded overflow-auto p-4 font-mono text-xs text-stone-800 space-y-4">
                    {anomalyDataSamples.map((sample, idx) => {
                       const isFlagged = flaggedAnomalies.has(idx);
                       const displaySample = { ...sample };
                       delete displaySample.isCorrupted;
                       return (
                          <div key={idx} className={`pb-4 border-b border-stone-300 last:border-0 last:pb-0 ${isFlagged ? 'opacity-50' : ''}`}>
                             <div className="flex items-center justify-between mb-2">
                                <div className="text-stone-500">Row {idx + 1}:</div>
                                <button 
                                   onClick={() => handleFlagAnomaly(idx)}
                                   className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider border transition-colors ${isFlagged ? 'bg-rose-500 text-white border-rose-600' : 'bg-stone-100 text-stone-600 border-stone-400 hover:bg-stone-300'}`}
                                >
                                  {isFlagged ? 'Flagged Corrupt' : 'Flag as Corrupt'}
                                </button>
                             </div>
                             <pre className="whitespace-pre-wrap break-all">
                                {JSON.stringify(displaySample, null, 2)}
                             </pre>
                          </div>
                       );
                    })}
                  </div>
                </div>
              </div>
          ) : gameState.currentPhase === 'PII_SCRUBBING' ? (
              <div className="flex flex-col gap-6 h-[700px]">
                {/* Data Sample Viewer */}
                <div className="bg-stone-50 border border-stone-300 p-6 flex flex-col flex-1 rounded shadow-sm overflow-hidden">
                  <div className="flex justify-between items-center mb-4 shrink-0">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-600 flex items-center gap-2">
                      <Database className="w-4 h-4" /> Data Sample Viewer
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 bg-stone-200 text-stone-600 border border-stone-400 rounded uppercase">Sample Size: 10 Rows</span>
                  </div>
                  
                  <div className="flex-1 bg-stone-200 border border-stone-300 rounded overflow-auto p-4 font-mono text-xs text-stone-800 space-y-4">
                    {dataSamples.map((sample, idx) => (
                      <div key={idx} className="pb-4 border-b border-stone-300 last:border-0 last:pb-0">
                         <div className="text-stone-500 mb-1">Row {idx + 1}:</div>
                         <pre className="whitespace-pre-wrap break-all">
                            {applyRedactions(sample)}
                         </pre>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Redaction Engine Terminal */}
                <div className="bg-stone-50 border border-stone-300 p-6 flex flex-col h-64 rounded shadow-sm shrink-0">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-stone-600 mb-4 flex items-center gap-2 shrink-0">
                    <TerminalIcon className="w-4 h-4" /> Redaction Engine Terminal
                  </h3>
                  
                  <div className="flex-1 bg-stone-200 border border-stone-300 p-3 rounded overflow-y-auto mb-4 font-mono text-xs space-y-1">
                    {terminalHistory.map((line, i) => (
                      <div key={i} className={`${line.startsWith('>') ? 'text-stone-800' : line.includes('[ALERT]') || line.includes('[WARNING]') ? 'text-rose-600' : line.includes('[SUCCESS]') ? 'text-teal-600' : 'text-stone-600'}`}>
                        {line}
                      </div>
                    ))}
                    <div ref={terminalEndRef} />
                  </div>

                  <form onSubmit={handleTerminalSubmit} className="flex gap-3 shrink-0">
                    <span className="text-teal-600 font-mono mt-2">{'>'}</span>
                    <input 
                      type="text" 
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      className="flex-1 bg-transparent border-b border-stone-300 focus:border-teal-400 outline-none text-stone-800 font-mono text-sm pb-1"
                      placeholder="Enter command (e.g. redact_pattern email)"
                    />
                    <button type="submit" className="hidden">Submit</button>
                  </form>
                  
                  <div className="mt-4 flex justify-end shrink-0">
                    <button 
                       onClick={handleProcessPII}
                       className="bg-teal-500/10 text-teal-600 border border-teal-300 hover:bg-teal-500/20 px-6 py-2 rounded text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                    >
                      Process PII & Continue <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : gameState.currentPhase === 'DEMOGRAPHIC_BALANCING' && workingDemographics ? (
              <div className="flex flex-col gap-6 h-[700px] overflow-y-auto">
                <div className="bg-stone-50 border border-stone-300 p-6 rounded shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-stone-600 flex items-center gap-2">
                        <Scale className="w-4 h-4" /> Demographic Parity Audit
                      </h3>
                      <p className="text-stone-500 text-[10px] mt-1">Adjust dataset composition to mitigate historical biases.</p>
                    </div>
                    <div className="text-right">
                        <div className="text-stone-600 text-[10px] uppercase">Working Rows</div>
                        <div className="font-mono text-stone-800 font-bold">{workingRows.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {(Object.keys(workingDemographics) as Array<keyof Dataset['demographics']>).map(category => (
                      <div key={category} className="bg-stone-200 border border-stone-300 p-4 rounded">
                         <div className="flex justify-between items-center mb-4">
                             <h4 className="text-[10px] font-bold text-stone-800 uppercase tracking-widest">{category}</h4>
                             <div className="flex gap-2">
                                <button onClick={() => applyBalancingTool(category, 'undersample')} className="text-[9px] bg-white hover:bg-stone-200 border border-stone-300 text-stone-600 px-2 py-1 rounded transition-colors" title="Cost: $5k. Reduces majority, reduces total rows.">Undersample ($5k)</button>
                                <button onClick={() => applyBalancingTool(category, 'oversample')} className="text-[9px] bg-white hover:bg-stone-200 border border-stone-300 text-stone-600 px-2 py-1 rounded transition-colors" title="Cost: $15k. Increases minority, slight row increase.">Oversample ($15k)</button>
                                <button onClick={() => applyBalancingTool(category, 'synthetic')} className="text-[9px] bg-teal-500/10 hover:bg-teal-500/20 border border-teal-300 text-teal-600 px-2 py-1 rounded transition-colors" title="Cost: $35k. Perfect balance, increases total rows.">Synthetic Data ($35k)</button>
                             </div>
                         </div>
                         
                         <div className="space-y-3">
                           {Object.entries(workingDemographics[category]).map(([key, val]) => (
                              <div key={key} className="flex items-center text-xs">
                                <span className="w-24 text-stone-600 uppercase truncate">{key}</span>
                                <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden mx-3">
                                   <div className="h-full bg-teal-500 transition-all duration-500 ease-out" style={{ width: `${val}%` }}></div>
                                </div>
                                <span className="w-12 text-right font-mono text-[10px] text-stone-800">{Number(val).toFixed(1)}%</span>
                              </div>
                           ))}
                         </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button 
                       onClick={handleTrainModel}
                       disabled={isTraining}
                       className="bg-teal-500/10 text-teal-600 border border-teal-300 hover:bg-teal-500/20 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 min-w-[200px]"
                    >
                      {isTraining ? (
                         <>
                           <Activity className="w-4 h-4 animate-spin" />
                           Training Model...
                         </>
                      ) : (
                         <>
                           Train AI Model <ChevronRight className="w-4 h-4" />
                         </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ) : gameState.currentPhase === 'EVENT' && gameState.activeEvent ? (
              <div className="bg-stone-50 rounded border border-stone-300 p-8 text-center shadow-sm h-[700px] flex flex-col justify-center items-center">
                 <div className="max-w-md mx-auto w-full">
                   <ShieldAlert className={`w-12 h-12 mx-auto mb-4 ${gameState.activeEvent.budgetImpact < 0 ? 'text-rose-600' : 'text-teal-600'}`} />
                   <h3 className="text-2xl font-light text-stone-900 mb-2">{gameState.activeEvent.title}</h3>
                   <p className="text-stone-600 mb-8">{gameState.activeEvent.description}</p>
            
                   <div className="bg-stone-200 p-4 border border-stone-300 rounded mb-8 text-left">
                       <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-1">Financial Impact</div>
                       <div className={`text-2xl font-mono ${gameState.activeEvent.budgetImpact < 0 ? 'text-rose-600' : 'text-teal-600'}`}>
                         {gameState.activeEvent.budgetImpact < 0 ? '-' : '+'}${Math.abs(gameState.activeEvent.budgetImpact).toLocaleString()}
                       </div>
                   </div>
                   
                   <button 
                      onClick={handleAcknowledgeEvent}
                      className="bg-stone-200 text-stone-900 hover:bg-white px-6 py-3 rounded text-xs font-bold uppercase tracking-widest transition-colors w-full"
                   >
                     Acknowledge & Continue
                   </button>
                 </div>
              </div>
            ) : gameState.currentPhase === 'GAME_OVER' ? (() => {
              const avgPrivacy = gameState.history.length ? Math.round(gameState.history.reduce((acc, curr) => acc + curr.privacyScore, 0) / gameState.history.length) : 0;
              const avgFairness = gameState.history.length ? Math.round(gameState.history.reduce((acc, curr) => acc + curr.fairnessScore, 0) / gameState.history.length) : 0;
              const combinedScore = Math.round((avgPrivacy + avgFairness) / 2);
              let gradeTitle = "Compliance Liability";
              if (combinedScore >= 90) gradeTitle = "Data Ethics Master";
              else if (combinedScore >= 75) gradeTitle = "Competent Auditor";
              else if (combinedScore >= 50) gradeTitle = "Risky Deployer";
              
              let dynamicText = "";
              if (gameState.upgrades.synthDiscount) dynamicText = "You invested in synthetic data infrastructure, proving a commitment to modern balancing techniques.";
              else if (avgPrivacy >= 95) dynamicText = "Your PII redaction record was nearly flawless, securing user data above all else.";
              else if (avgFairness < avgPrivacy - 10) dynamicText = "You prioritized privacy over demographic fairness, leaving some models biased.";
              else dynamicText = "Your audit trail shows mixed priorities across sprints.";

              return (
                <div className="bg-white rounded border border-stone-300 p-8 shadow-sm print:shadow-none print:border-none print:p-0 h-[700px] overflow-y-auto w-full transition-all duration-700 ease-in-out opacity-100">
                  <div className="max-w-3xl mx-auto">
                    <div className="flex justify-between items-start mb-8 border-b border-stone-300 pb-6 print:mb-4 print:pb-4">
                       <div>
                         <h2 className="text-3xl font-light text-stone-900 tracking-tight mb-2">Corporate AI Governance Report</h2>
                         <p className="text-stone-500 font-mono text-sm uppercase tracking-widest">Project Equitas • Final Audit</p>
                       </div>
                       <div className="flex flex-col items-end gap-3 print:hidden">
                          <button onClick={() => window.print()} className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors text-sm font-bold uppercase tracking-widest bg-stone-100 px-4 py-2 rounded">
                            <Printer className="w-4 h-4" /> Print Report
                          </button>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                       <div className="bg-stone-50 border border-stone-200 p-6 rounded flex flex-col items-center text-center">
                          <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-2">Player Grade</div>
                          <div className={`text-xl font-bold mb-1 ${combinedScore >= 75 ? 'text-teal-600' : 'text-rose-600'}`}>{gradeTitle}</div>
                          <p className="text-xs text-stone-600 italic">"{dynamicText}"</p>
                       </div>
                       <div className="bg-stone-50 border border-stone-200 p-6 rounded flex flex-col justify-center text-center">
                          <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-2">Average Privacy & Fairness</div>
                          <div className="text-3xl font-mono text-stone-800">{avgPrivacy} / {avgFairness}</div>
                       </div>
                       <div className="bg-stone-50 border border-stone-200 p-6 rounded flex flex-col justify-center text-center">
                          <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-2">Remaining Budget</div>
                          <div className="text-3xl font-mono text-stone-800">${gameState.budget.toLocaleString()}</div>
                       </div>
                    </div>

                    <div className="mb-10">
                       <h3 className="text-sm font-bold text-stone-800 uppercase tracking-widest mb-4">Sprint Ledger</h3>
                       <div className="overflow-x-auto">
                          <table className="w-full text-left text-sm text-stone-600">
                             <thead className="text-[10px] uppercase tracking-widest bg-stone-100 text-stone-500">
                                <tr>
                                   <th className="px-4 py-3 rounded-tl">Sprint</th>
                                   <th className="px-4 py-3">Dataset</th>
                                   <th className="px-4 py-3">Privacy</th>
                                   <th className="px-4 py-3">Fairness</th>
                                   <th className="px-4 py-3 text-right rounded-tr">Ending Budget</th>
                                </tr>
                             </thead>
                             <tbody className="divide-y divide-stone-200 font-mono">
                                {gameState.history.map((entry) => (
                                   <tr key={entry.sprintId} className="hover:bg-stone-50">
                                      <td className="px-4 py-3 font-bold text-stone-800">{entry.sprintId}</td>
                                      <td className="px-4 py-3">{entry.datasetName}</td>
                                      <td className={`px-4 py-3 ${entry.privacyScore >= 80 ? 'text-teal-600' : 'text-rose-600'}`}>{entry.privacyScore}</td>
                                      <td className={`px-4 py-3 ${entry.fairnessScore >= 80 ? 'text-teal-600' : 'text-rose-600'}`}>{entry.fairnessScore}</td>
                                      <td className="px-4 py-3 text-right text-stone-800">${entry.budgetAfter.toLocaleString()}</td>
                                   </tr>
                                ))}
                             </tbody>
                          </table>
                       </div>
                    </div>

                    <div className="text-center print:hidden border-t border-stone-300 pt-8 mt-8">
                       <button 
                          onClick={() => {
                             setGameState(null);
                             setCurrentDataset(null);
                          }}
                          className="bg-stone-900 text-white hover:bg-stone-800 px-8 py-4 rounded text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center"
                       >
                         Start New Audit
                       </button>
                    </div>
                  </div>
                </div>
              );
            })() : (
              <div className="bg-stone-50 rounded border border-stone-300 p-8 text-center shadow-sm h-[700px] flex flex-col justify-center items-center">
                 <div className="max-w-md mx-auto w-full">
                   <Activity className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                   <h3 className="text-2xl font-light text-stone-900 mb-2">Sprint {gameState.currentSprint} Completed</h3>
                   <p className="text-stone-600 mb-8">The {currentDataset.name} model has been trained and deployed.</p>
            
                   <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8 text-left">
                      <div className="bg-stone-200 p-4 border border-stone-300 rounded">
                         <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-1">Privacy Score</div>
                         <div className="text-2xl font-mono text-rose-600">{gameState.lastSprintPrivacyScore}/100</div>
                      </div>
                      <div className="bg-stone-200 p-4 border border-stone-300 rounded">
                         <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-1">Data Quality Score</div>
                         <div className="text-2xl font-mono text-teal-600">{gameState.lastSprintDataQualityScore}/100</div>
                      </div>
                      <div className="bg-stone-200 p-4 border border-stone-300 rounded">
                         <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-1">Fairness Score</div>
                         <div className="text-2xl font-mono text-teal-600">{gameState.lastSprintFairnessScore}/100</div>
                      </div>
                      <div className="bg-stone-200 p-4 border border-stone-300 rounded">
                         <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-1">Public Trust</div>
                         <div className="text-2xl font-mono text-stone-800">{gameState.globalTrustScore}/100</div>
                      </div>
                      <div className="bg-stone-200 p-4 border border-stone-300 rounded lg:col-span-2">
                         <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-1">Remaining Budget</div>
                         <div className="text-2xl font-mono text-stone-800">${gameState.budget.toLocaleString()}</div>
                      </div>
                   </div>
                   
                   <button 
                      onClick={handleNextSprint}
                      className="bg-stone-200 text-stone-900 hover:bg-white px-6 py-3 rounded text-xs font-bold uppercase tracking-widest transition-colors w-full"
                   >
                     {gameState.currentSprint >= MAX_SPRINTS ? 'View Final Audit Report' : 'Proceed to Next Sprint'}
                   </button>
                 </div>
              </div>
            )}
          </div>
          </>
        )}

        {activeTab === 'RESEARCH' && (
          <div className="max-w-4xl mx-auto space-y-6">
             <div className="bg-stone-50 border border-stone-300 rounded p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                   <FlaskConical className="w-10 h-10 text-teal-600" />
                   <div>
                     <h2 className="text-2xl font-bold tracking-tight text-stone-900 uppercase">Research Lab</h2>
                     <p className="text-stone-600">Invest corporate budget into long-term strategic advantages.</p>
                   </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {/* Efficiency Research */}
                   <div className="border border-stone-300 bg-stone-200 p-6 rounded flex flex-col justify-between h-full">
                      <div>
                        <div className="flex justify-between items-start mb-4">
                           <h4 className="font-bold text-stone-900 uppercase tracking-widest flex items-center gap-2">
                             <Database className="w-5 h-5 text-teal-600" />
                             Efficiency Research
                           </h4>
                           {gameState.upgrades.efficiencyResearch && (
                             <span className="bg-teal-500/10 text-teal-600 border border-teal-300 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest">Active</span>
                           )}
                        </div>
                        <p className="text-sm text-stone-600 mb-6">Reduces the base data processing costs for all future sprints by 30%. Highly recommended for late-stage large datasets.</p>
                      </div>
                      <button 
                         onClick={() => handleBuyUpgrade('efficiencyResearch')}
                         disabled={gameState.upgrades.efficiencyResearch || gameState.budget < 40000}
                         className="w-full py-3 bg-stone-900 text-white rounded text-xs font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-800 transition-colors"
                      >
                        {gameState.upgrades.efficiencyResearch ? 'Research Completed' : 'Invest - $40,000'}
                      </button>
                   </div>

                   {/* Regulatory Foresight */}
                   <div className="border border-stone-300 bg-stone-200 p-6 rounded flex flex-col justify-between h-full">
                      <div>
                        <div className="flex justify-between items-start mb-4">
                           <h4 className="font-bold text-stone-900 uppercase tracking-widest flex items-center gap-2">
                             <Eye className="w-5 h-5 text-teal-600" />
                             Regulatory Foresight
                           </h4>
                           {gameState.upgrades.regulatoryForesight && (
                             <span className="bg-teal-500/10 text-teal-600 border border-teal-300 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest">Active</span>
                           )}
                        </div>
                        <p className="text-sm text-stone-600 mb-6">Provides early warning intel on upcoming audits 1 sprint in advance, allowing you to prepare and allocate budget accordingly.</p>
                      </div>
                      <button 
                         onClick={() => handleBuyUpgrade('regulatoryForesight')}
                         disabled={gameState.upgrades.regulatoryForesight || gameState.budget < 50000}
                         className="w-full py-3 bg-stone-900 text-white rounded text-xs font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-800 transition-colors"
                      >
                        {gameState.upgrades.regulatoryForesight ? 'Research Completed' : 'Invest - $50,000'}
                      </button>
                   </div>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'ANALYTICS' && (
          <AnalyticsTab gameState={gameState} />
        )}

      </main>
    </div>
  );
}

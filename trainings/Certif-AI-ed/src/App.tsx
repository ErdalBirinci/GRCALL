/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { RiskManagement } from './pages/RiskManagement';
import { Controls } from './pages/Controls';
import { StandardModule } from './pages/StandardModule';
import { ExternalAudit } from './pages/ExternalAudit';
import { Encyclopedia } from './pages/Encyclopedia';
import { EthicsPolicy } from './pages/EthicsPolicy';
import { Training } from './pages/Training';
import { Quizzes } from './pages/Quizzes';
import { DocumentRepository } from './pages/DocumentRepository';
import { StakeholderManagement } from './pages/StakeholderManagement';
import { AuditCalendar } from './pages/AuditCalendar';
import { User, TaskStatus, GameState, GameEvent } from './types';
import { gameEvents } from './data/gameEvents';
import { GameEventModal } from './components/GameEventModal';
import { TutorialTour } from './components/TutorialTour';
import { SettingsModal } from './components/SettingsModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { isoModules } from './data/isoModulesData';
import { Toaster, toast } from 'sonner';
import confetti from 'canvas-confetti';

export default function App() {
  const [user, setUser] = useState<User>({ firstName: 'AIMS', lastName: 'Manager', role: 'AIMS Manager' });
  const [showTutorial, setShowTutorial] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [activeTab, setActiveTab] = useState('context');
  const [auditCompleted, setAuditCompleted] = useState(false);
  const [taskState, setTaskState] = useState<Record<string, TaskStatus>>({});
  const [gameState, setGameState] = useState<GameState>({
    xp: 0,
    level: 1,
    budget: 150000,
    morale: 100,
    day: 1,
    achievements: [],
    eventHistory: [],
  });
  const [activeEvent, setActiveEvent] = useState<GameEvent | null>(null);

  const prevLevelRef = useRef(gameState.level);

  useEffect(() => {
    if (gameState.level > prevLevelRef.current) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0f766e', '#14b8a6', '#f59e0b']
      });
      toast.success(`Level Up! You are now Level ${gameState.level}`);
    }
    prevLevelRef.current = gameState.level;
  }, [gameState.level]);

  useEffect(() => {
    if (showTutorial) return; // Pause time during tutorial
    const interval = setInterval(() => {
      setGameState(prev => {
        const nextDay = prev.day + 1;
        // Random event logic every 10 days
        if (nextDay % 5 === 0 && Math.random() > 0.4 && !activeEvent) {
            const randomEv = gameEvents[Math.floor(Math.random() * gameEvents.length)];
            setActiveEvent(randomEv);
        }
        
        // Achievement checker
        const newAchievements = [...prev.achievements];
        if (prev.level >= 5 && !newAchievements.includes("Level 5 Reached")) {
          newAchievements.push("Level 5 Reached");
          toast("Achievement Unlocked: Level 5 Reached", { icon: "🏆" });
        }
        if (prev.budget >= 200000 && !newAchievements.includes("Budget Surplus")) {
          newAchievements.push("Budget Surplus");
          toast("Achievement Unlocked: Budget Surplus", { icon: "💰" });
        }
        if (prev.morale === 100 && prev.day > 10 && !newAchievements.includes("Perfect Morale")) {
          newAchievements.push("Perfect Morale");
          toast("Achievement Unlocked: Perfect Morale", { icon: "🌟" });
        }
        
        return { ...prev, day: nextDay, achievements: newAchievements };

      });
    }, 10000); // 10 seconds per day
    return () => clearInterval(interval);
  }, [user, activeEvent, showTutorial]);

  const handleEventChoice = (option: { label: string, xpEffect: number, budgetEffect: number, moraleEffect: number }) => {
    setGameState(prev => {
      let newXp = prev.xp + option.xpEffect;
      let newLevel = prev.level;
      if (newXp >= newLevel * 100) {
        newXp -= (newLevel * 100);
        newLevel += 1;
      }
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        budget: prev.budget + option.budgetEffect,
        morale: Math.max(0, Math.min(100, prev.morale + option.moraleEffect)),
        eventHistory: [
          {
            day: prev.day,
            eventTitle: activeEvent?.title || 'Unknown Event',
            chosenOption: option.label,
            xpEffect: option.xpEffect,
            budgetEffect: option.budgetEffect,
            moraleEffect: option.moraleEffect,
          },
          ...prev.eventHistory
        ]
      };
    });
    setActiveEvent(null);
  };


  const handleTaskStatusChange = (id: string, status: TaskStatus) => {
    // XP Gain on task completion
    if (status === 'implemented') {
      setGameState(prev => {
        let newXp = prev.xp + 15;
        let newLevel = prev.level;
        if (newXp >= newLevel * 100) {
          newXp -= (newLevel * 100);
          newLevel += 1;
        }
        toast.success(`Task implemented! +15 XP`);
        return {
          ...prev,
          xp: newXp,
          level: newLevel,
          budget: prev.budget - 2000, // Costs some budget to implement
        };
      });
    } else if (status === 'in-progress') {
       toast.info(`Task in progress.`);
    }

    setTaskState(prev => ({ ...prev, [id]: status }));
  };

  
  const handleGameAction = (actionType: 'request_budget' | 'team_event') => {
    setGameState(prev => {
      if (actionType === 'request_budget') {
        toast.success("Budget increased by $50,000");
        return { ...prev, budget: prev.budget + 50000 };
      }
      if (actionType === 'team_event') {
        if (prev.budget >= 5000) {
          toast.success("Team event organized! Morale increased.");
          return { ...prev, budget: prev.budget - 5000, morale: Math.min(100, prev.morale + 20) };
        } else {
          toast.error("Not enough budget for team event.");
        }
      }
      return prev;
    });
  };

  const handleAuditComplete = () => {
    setAuditCompleted(true);
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#0f766e', '#14b8a6', '#f59e0b', '#3b82f6', '#8b5cf6']
    });
    toast.success("Audit Completed Successfully!", { duration: 5000 });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard taskState={taskState} gameState={gameState} onGameAction={handleGameAction} />;
      case 'planning':
        return <RiskManagement />;
      case 'annexa':
        return <Controls />;
      case 'encyclopedia':
        return <Encyclopedia />;
      case 'ethics':
        return <EthicsPolicy />;
      case 'documents':
        return <DocumentRepository />;
      case 'stakeholders':
        return <StakeholderManagement />;
      case 'calendar':
        return <AuditCalendar />;
      case 'training':
        return <Training />;
      case 'quizzes':
        return <Quizzes />;
      case 'context':
        return <StandardModule data={isoModules.context} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
      case 'leadership':
        return <StandardModule data={isoModules.leadership} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
      case 'support':
        return <StandardModule data={isoModules.support} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
      case 'operation':
        return <StandardModule data={isoModules.operation} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
      case 'performance':
        return <StandardModule data={isoModules.performance} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
      case 'improvement':
        return <StandardModule data={isoModules.improvement} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
      case 'audit':
        return <ExternalAudit onComplete={handleAuditComplete} onGoToDashboard={() => setActiveTab('dashboard')} />;
      default:
        return <StandardModule data={isoModules.context} taskState={taskState} onTaskStatusChange={handleTaskStatusChange} />;
    }
  };

  const handleResetGame = () => {
    setGameState({
      xp: 0,
      level: 1,
      budget: 150000,
      morale: 100,
      day: 1,
      achievements: [],
      eventHistory: [],
    });
    setTaskState({});
    setActiveEvent(null);
    setShowTutorial(true);
    setAuditCompleted(false);
    setActiveTab('context');
    toast.success("Game reset successfully.");
  };

  return (
    <Layout 
      user={user} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      auditCompleted={auditCompleted} 
      gameState={gameState}
      onOpenSettings={() => setShowSettings(true)}
      onOpenHowToPlay={() => setShowHowToPlay(true)}
    >
      <Toaster position="top-right" richColors />
      {showTutorial && <TutorialTour onComplete={() => setShowTutorial(false)} />}
      {showSettings && (
        <SettingsModal 
          isOpen={showSettings} 
          onClose={() => setShowSettings(false)} 
          user={user} 
          onSaveUser={setUser} 
          onResetGame={handleResetGame} 
        />
      )}
      {showHowToPlay && (
        <HowToPlayModal 
          isOpen={showHowToPlay}
          onClose={() => setShowHowToPlay(false)}
        />
      )}
      {activeEvent && <GameEventModal event={activeEvent} onChoice={handleEventChoice} />}
      {renderContent()}
    </Layout>
  );
}

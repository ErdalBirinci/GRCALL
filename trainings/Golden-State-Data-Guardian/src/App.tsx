import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Inbox } from './components/Inbox';
import { MainArea } from './components/MainArea';
import { CheatSheet } from './components/CheatSheet';
import { TutorialTour } from './components/TutorialTour';
import { HowToPlayModal } from './components/HowToPlayModal';
import { initialEvents } from './data';
import { GameState, Choice } from './types';

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    day: 1,
    complianceScore: 50,
    consumerTrust: 50,
    budget: 100000,
    gameOver: false,
    victory: false,
  });

  const [events, setEvents] = useState(initialEvents);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [showTutorial, setShowTutorial] = useState(true);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const selectedEvent = events.find(e => e.id === selectedEventId);

  const handleSelectEvent = (id: string) => {
    setSelectedEventId(id);
    setEvents(prev => prev.map(e => e.id === id ? { ...e, read: true } : e));
  };

  const handleChoiceSelect = (eventId: string, choice: Choice) => {
    // Mark event as handled
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, handled: true } : e));

    // Update game state
    setGameState(prev => {
      const newCompliance = prev.complianceScore + choice.impact.complianceScore;
      const newTrust = prev.consumerTrust + choice.impact.consumerTrust;
      const newBudget = prev.budget + choice.impact.budget;
      const newDay = prev.day + choice.impact.days;

      let gameOver = false;
      let victory = false;
      let gameOverReason = '';

      if (newCompliance <= 0) {
        gameOver = true;
        gameOverReason = 'Compliance Score reached 0. The Attorney General shut down your operations due to CCPA violations.';
      } else if (newBudget <= 0) {
        gameOver = true;
        gameOverReason = 'Budget reached $0. The company went bankrupt trying to manage privacy operations.';
      } else if (newTrust <= 0) {
        gameOver = true;
        gameOverReason = 'Consumer Trust reached 0. A massive boycott destroyed the company\'s reputation.';
      } else if (newDay >= 30) {
        victory = true;
      }

      return {
        ...prev,
        complianceScore: Math.min(100, Math.max(0, newCompliance)),
        consumerTrust: Math.min(100, Math.max(0, newTrust)),
        budget: Math.max(0, newBudget),
        day: newDay,
        gameOver,
        victory,
        gameOverReason,
      };
    });
  };

  return (
    <div className="flex flex-col h-screen bg-comic-dots text-slate-900 font-sans select-none overflow-hidden">
      {showTutorial && <TutorialTour onComplete={() => setShowTutorial(false)} />}
      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
      <Header gameState={gameState} onOpenHowToPlay={() => setShowHowToPlay(true)} />
      <div className="flex flex-1 overflow-hidden flex-col md:flex-row relative">
        <Inbox 
          events={events} 
          selectedEventId={selectedEventId} 
          onSelectEvent={handleSelectEvent} 
        />
        <MainArea 
          selectedEvent={selectedEvent} 
          onChoiceSelect={handleChoiceSelect} 
          gameState={gameState}
        />
        <CheatSheet />
      </div>
    </div>
  );
}

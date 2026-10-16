import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Server, Users, Wifi, Search, AlertTriangle, Code, Play, Trophy, ArrowRight, CheckCircle2, XCircle, Flame, Clock, BookOpen, Layers, Network, Zap } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ComicButton } from './components/ComicButton';
import { SpeechBubble } from './components/SpeechBubble';
import { BadgeCabinet } from './components/BadgeCabinet';
import { Mindmap } from './components/Mindmap';
import { QuickTermQuiz } from './components/QuickTermQuiz';
import { DigitalNotebook } from './components/DigitalNotebook';
import { DomainMasteryQuiz } from './components/DomainMasteryQuiz';
import { ActiveRecallPrompt } from './components/ActiveRecallPrompt';
import { CharacterGuide } from './components/CharacterGuide';
import { BadgeUnlockedOverlay } from './components/BadgeUnlockedOverlay';
import { cisspDomains } from './data/cisspData';
import { GameState } from './types';

const ICONS = [Shield, Lock, Server, Wifi, Users, Search, AlertTriangle, Code];
const TOTAL_QUESTIONS = cisspDomains.reduce((acc, domain) => acc + domain.questions.length + 5, 0);

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentView: 'INTRO',
    currentDomainIndex: 0,
    currentQuestionIndex: 0,
    isBossBattle: false,
    flashcardIndex: 0,
    score: 0,
    comboStreak: 0,
    completedDomains: [],
    domainScores: {},
    domainStartTimes: {},
    achievements: [],
    showAchievement: null,
    showBadgeUnlocked: null,
    lastAnswerCorrect: null,
    missedQuestions: [],
    timeRemaining: 2700 // 45 minutes
  });

  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState.currentView !== 'INTRO' && gameState.currentView !== 'OUTRO' && gameState.currentView !== 'REVIEW_MISTAKES') {
      timer = setInterval(() => {
        setGameState(prev => {
          if (prev.timeRemaining <= 0) {
            clearInterval(timer);
            return { ...prev, currentView: 'OUTRO' };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameState.currentView]);

  useEffect(() => {
    if (gameState.showAchievement) {
      const timer = setTimeout(() => {
        setGameState(prev => ({ ...prev, showAchievement: null }));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [gameState.showAchievement]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentDomain = cisspDomains[gameState.currentDomainIndex];
  const currentQuestion = gameState.isBossBattle 
    ? currentDomain?.bossBattle 
    : currentDomain?.questions[gameState.currentQuestionIndex];


  const startGame = () => {
    setGameState(prev => ({ ...prev, currentView: 'DOMAIN_SELECT' }));
  };

  const selectDomain = (index: number) => {
    setGameState(prev => ({
      ...prev,
      currentDomainIndex: index,
      currentQuestionIndex: 0,
      isBossBattle: false,
      currentView: 'BRIEFING'
    }));
  };

  const startQuestions = () => {
    setGameState(prev => ({
      ...prev,
      currentView: 'QUESTION',
      domainStartTimes: {
        ...prev.domainStartTimes,
        [currentDomain.id]: Date.now()
      }
    }));
  };

  const handleAnswer = (optionId: string) => {
    const isCorrect = optionId === currentQuestion.correctOptionId;
    setGameState(prev => {
      const currentDomainId = currentDomain.id;
      return {
        ...prev,
        score: isCorrect ? prev.score + (prev.isBossBattle ? 5 : 1) : prev.score,
        comboStreak: isCorrect ? prev.comboStreak + 1 : 0,
        domainScores: {
          ...prev.domainScores,
          [currentDomainId]: (prev.domainScores[currentDomainId] || 0) + (isCorrect ? (prev.isBossBattle ? 5 : 1) : 0)
        },
        lastAnswerCorrect: isCorrect,
        missedQuestions: isCorrect ? prev.missedQuestions : [...prev.missedQuestions, currentQuestion],
        currentView: 'FEEDBACK'
      };
    });
  };

  const nextQuestionOrDomain = () => {
    if (!gameState.isBossBattle) {
      if (gameState.currentQuestionIndex < currentDomain.questions.length - 1) {
        const shouldRecall = Math.random() < 0.3 && currentDomain.concepts.length > 0;
        setGameState(prev => ({
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex + 1,
          currentView: shouldRecall ? 'ACTIVE_RECALL' : 'QUESTION',
          lastAnswerCorrect: null
        }));
      } else {
        const shouldRecall = Math.random() < 0.3 && currentDomain.concepts.length > 0;
        setGameState(prev => ({
          ...prev,
          isBossBattle: true,
          currentView: shouldRecall ? 'ACTIVE_RECALL' : 'QUESTION',
          lastAnswerCorrect: null
        }));
      }
    } else {
      setGameState(prev => ({
        ...prev,
        currentView: 'MASTERY_QUIZ'
      }));
    }
  };

  const handleMasteryComplete = (passed: boolean) => {
    if (!passed) {
      // If failed, return to briefing to review and retry, resetting their score for this domain
      setGameState(prev => {
        const currentDomainScore = prev.domainScores[currentDomain.id] || 0;
        return {
          ...prev,
          score: prev.score - currentDomainScore, // Remove domain points from total
          domainScores: {
            ...prev.domainScores,
            [currentDomain.id]: 0
          },
          currentView: 'BRIEFING',
          isBossBattle: false,
          currentQuestionIndex: 0,
          lastAnswerCorrect: null
        };
      });
      return;
    }

    const newCompleted = [...gameState.completedDomains, currentDomain.id];
    
    const endTime = Date.now();
    const startTime = gameState.domainStartTimes[currentDomain.id] || endTime;
    const duration = endTime - startTime;
    const maxScore = currentDomain.questions.length + 5;
    
    const newAchievements = [];
    let newShowAchievement = null;

    if (gameState.domainScores[currentDomain.id] === maxScore && !gameState.achievements.includes(`perfect_${currentDomain.id}`)) {
      newAchievements.push(`perfect_${currentDomain.id}`);
      newShowAchievement = { id: `perfect_${currentDomain.id}`, name: 'Perfect Session', desc: `Scored 100% on ${currentDomain.title}` };
    }
    
    if (duration < 600000 && !gameState.achievements.includes(`speedster_${currentDomain.id}`)) { // 10 minutes
      newAchievements.push(`speedster_${currentDomain.id}`);
      if (!newShowAchievement) {
        newShowAchievement = { id: `speedster_${currentDomain.id}`, name: 'Speedster', desc: `Completed ${currentDomain.title} in under 10 minutes` };
      }
    }

    const updatedAchievements = [...gameState.achievements, ...newAchievements];

    if (newCompleted.length === cisspDomains.length) {
      setGameState(prev => ({ 
        ...prev, 
        currentView: 'OUTRO', 
        completedDomains: newCompleted, 
        isBossBattle: false,
        achievements: updatedAchievements,
        showAchievement: newShowAchievement || prev.showAchievement,
        showBadgeUnlocked: currentDomain.id
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        completedDomains: newCompleted,
        currentView: 'DOMAIN_SELECT',
        lastAnswerCorrect: null,
        isBossBattle: false,
        achievements: updatedAchievements,
        showAchievement: newShowAchievement || prev.showAchievement,
        showBadgeUnlocked: currentDomain.id
      }));
    }
  };

  return (
    <div className="min-h-screen bg-comic-dots text-slate-900 overflow-hidden flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b-4 border-black p-4 flex justify-between items-center z-50 comic-shadow relative">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-yellow-400 fill-yellow-400 stroke-black stroke-[3px]" />
          <h1 className="font-bangers text-3xl tracking-widest uppercase hidden md:block">CISSP Chronicles</h1>
        </div>
        <div className="flex items-center gap-4">
          {gameState.currentView !== 'INTRO' && (
            <div className={`flex items-center gap-2 font-bangers text-2xl px-4 py-1 border-2 border-black rounded-full comic-shadow-sm ${gameState.timeRemaining < 300 ? 'bg-red-400 animate-pulse text-white' : 'bg-white'}`}>
              <Clock className="w-6 h-6" />
              {formatTime(gameState.timeRemaining)}
            </div>
          )}
          <div className="font-bangers text-2xl bg-cyan-400 px-4 py-1 border-2 border-black rounded-full comic-shadow-sm">
            SCORE: {gameState.score} / {TOTAL_QUESTIONS}
          </div>
          {gameState.currentView !== 'INTRO' && (
            <button 
              onClick={() => setIsNotebookOpen(true)}
              className="font-bangers text-2xl bg-yellow-400 px-4 py-1 border-2 border-black rounded-full comic-shadow-sm hover:bg-yellow-300 hover:scale-105 transition-transform flex items-center gap-2"
            >
              <BookOpen className="w-5 h-5 hidden md:block" />
              <span className="hidden md:block">NOTES</span>
              <span className="md:hidden">📓</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 relative w-full max-w-4xl mx-auto p-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* INTRO SCREEN */}
          {gameState.currentView === 'INTRO' && (
            <motion.div 
              key="intro"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border-8 border-black rounded-3xl p-8 md:p-16 text-center comic-shadow"
            >
              <h2 className="text-6xl md:text-8xl font-bangers text-yellow-400 action-text mb-6 transform -rotate-2">
                MISSION BRIEFING!
              </h2>
              <p className="text-2xl font-bold mb-8 max-w-2xl mx-auto">
                Welcome, Rookie! To earn your CISSP badge, you must master all 8 domains of Information Security. Prepare for an intensive 45-minute tactical simulation. 
              </p>
              <ComicButton onClick={startGame} className="text-3xl px-12 py-4">
                <span className="flex items-center gap-2">
                  <Play fill="currentColor" /> START SIMULATION
                </span>
              </ComicButton>
            </motion.div>
          )}

          {/* DOMAIN SELECT SCREEN */}
          {gameState.currentView === 'DOMAIN_SELECT' && (
            <motion.div 
              key="domain-select"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="w-full"
            >
              <h2 className="text-4xl font-bangers text-center mb-8 uppercase action-text text-white">Select Your Mission</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cisspDomains.map((domain, idx) => {
                  const Icon = ICONS[idx];
                  const isCompleted = gameState.completedDomains.includes(domain.id);
                  return (
                    <button
                      key={domain.id}
                      onClick={() => !isCompleted && selectDomain(idx)}
                      disabled={isCompleted}
                      className={`flex flex-col items-center p-6 border-4 border-black rounded-xl text-center transition-all relative
                        ${isCompleted ? 'bg-gray-300 opacity-60 cursor-not-allowed' : 'bg-white hover:-translate-y-2 comic-shadow hover:bg-yellow-100'}`}
                    >
                      <div className={`absolute top-2 right-2 border-2 border-black px-2 py-1 rounded font-bangers text-sm ${
                        domain.difficulty === 'Easy' ? 'bg-green-400' :
                        domain.difficulty === 'Medium' ? 'bg-yellow-400' :
                        'bg-red-400 text-white'
                      }`}>
                        {domain.difficulty}
                      </div>
                      <Icon className={`w-12 h-12 mb-4 mt-2 stroke-[2px] ${isCompleted ? 'text-gray-500' : 'text-cyan-500'}`} />
                      <h3 className="font-bold text-xl mb-2">Domain {idx + 1}</h3>
                      <p className="font-medium text-sm text-gray-700">{domain.title}</p>
                      {isCompleted && (
                        <span className="mt-4 bg-black text-white font-bangers px-3 py-1 rounded">CLEARED!</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <BadgeCabinet completedDomains={gameState.completedDomains} achievements={gameState.achievements} />
            </motion.div>
          )}

          {/* BRIEFING SCREEN */}
          {gameState.currentView === 'BRIEFING' && currentDomain && (
            <motion.div 
              key="briefing"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="bg-white border-8 border-black rounded-3xl p-8 comic-shadow relative"
            >
              <div className="absolute -top-6 -left-6 bg-pink-500 text-white font-bangers text-3xl px-6 py-2 border-4 border-black rounded-xl rotate-[-5deg]">
                DOMAIN {gameState.currentDomainIndex + 1}
              </div>
              <h2 className="text-4xl font-bangers mb-6 text-center mt-6 uppercase">{currentDomain.briefing.title}</h2>
              <SpeechBubble text={currentDomain.briefing.description} />
              
              <div className="bg-yellow-100 border-4 border-black p-6 rounded-xl mb-8">
                <h3 className="font-bangers text-2xl mb-4">CRITICAL INTEL:</h3>
                <ul className="list-disc list-inside space-y-2 font-bold text-lg">
                  {currentDomain.briefing.keyTopics.map((topic, idx) => (
                    <li key={idx}>{topic}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center gap-4 flex-col md:flex-row flex-wrap mt-4">
                <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'GLOSSARY'}))} variant="primary">
                  <BookOpen className="inline mr-2" /> REVIEW INTEL
                </ComicButton>
                <ComicButton onClick={() => {
                  setGameState(prev => ({...prev, currentView: 'FLASHCARDS', flashcardIndex: 0}));
                  setIsFlashcardFlipped(false);
                }} variant="primary">
                  <Layers className="inline mr-2" /> FLASHCARDS
                </ComicButton>
                <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'MINDMAP'}))} variant="primary">
                  <Network className="inline mr-2" /> MINDMAP
                </ComicButton>
                <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'TERM_QUIZ'}))} variant="primary">
                  <Zap className="inline mr-2 text-yellow-400" fill="currentColor" /> TERM QUIZ
                </ComicButton>
                <ComicButton onClick={startQuestions} variant="secondary">
                  ENTER SIMULATION <Play className="inline ml-2" />
                </ComicButton>
              </div>
            </motion.div>
          )}

          {/* MINDMAP SCREEN */}
          {gameState.currentView === 'MINDMAP' && currentDomain && (
             <motion.div 
              key="mindmap"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="w-full max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-bangers mb-6 text-center uppercase action-text text-white">{currentDomain.title} - ARCHITECTURE MAP</h2>
              
              <Mindmap domain={currentDomain} />

              <div className="flex justify-center mt-6">
                <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'BRIEFING'}))} variant="secondary">
                  RETURN TO BRIEFING
                </ComicButton>
              </div>
            </motion.div>
          )}

          {/* FLASHCARDS SCREEN */}
          {gameState.currentView === 'FLASHCARDS' && currentDomain && (
            <motion.div 
              key="flashcards"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="w-full max-w-2xl mx-auto"
            >
              <h2 className="text-4xl font-bangers mb-6 text-center uppercase action-text text-white">{currentDomain.title} - FLASHCARDS</h2>
              <div className="flex justify-between items-center mb-4 text-white font-bangers text-xl">
                <span>Card {gameState.flashcardIndex + 1} of {currentDomain.concepts.length}</span>
              </div>
              
              <div 
                className="relative w-full aspect-[4/3] perspective-1000 mb-8 cursor-pointer"
                onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
              >
                <motion.div 
                  className="w-full h-full relative preserve-3d"
                  animate={{ rotateY: isFlashcardFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                >
                  {/* Front */}
                  <div className="absolute w-full h-full backface-hidden bg-white border-8 border-black rounded-3xl p-8 flex items-center justify-center text-center comic-shadow">
                    <h3 className="font-bangers text-4xl text-cyan-500">{currentDomain.concepts[gameState.flashcardIndex].term}</h3>
                    <div className="absolute bottom-4 right-4 text-gray-400 font-bold">Tap to flip</div>
                  </div>
                  {/* Back */}
                  <div className="absolute w-full h-full backface-hidden bg-yellow-100 border-8 border-black rounded-3xl p-8 flex items-center justify-center text-center comic-shadow" style={{ transform: 'rotateY(180deg)' }}>
                    <p className="font-bold text-2xl">{currentDomain.concepts[gameState.flashcardIndex].def}</p>
                  </div>
                </motion.div>
              </div>

              <div className="flex justify-between items-center gap-4 flex-wrap">
                <ComicButton 
                  onClick={() => {
                    setIsFlashcardFlipped(false);
                    setTimeout(() => {
                      setGameState(prev => ({...prev, flashcardIndex: Math.max(0, prev.flashcardIndex - 1)}));
                    }, 150);
                  }} 
                  variant="primary"
                  disabled={gameState.flashcardIndex === 0}
                  className={gameState.flashcardIndex === 0 ? "opacity-50" : ""}
                >
                  PREVIOUS
                </ComicButton>
                
                <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'BRIEFING'}))} variant="secondary">
                  RETURN
                </ComicButton>

                <ComicButton 
                  onClick={() => {
                    setIsFlashcardFlipped(false);
                    setTimeout(() => {
                      setGameState(prev => ({...prev, flashcardIndex: Math.min(currentDomain.concepts.length - 1, prev.flashcardIndex + 1)}));
                    }, 150);
                  }} 
                  variant="primary"
                  disabled={gameState.flashcardIndex === currentDomain.concepts.length - 1}
                  className={gameState.flashcardIndex === currentDomain.concepts.length - 1 ? "opacity-50" : ""}
                >
                  NEXT
                </ComicButton>
              </div>
            </motion.div>
          )}

          {/* TERM QUIZ SCREEN */}
          {gameState.currentView === 'TERM_QUIZ' && currentDomain && (
            <motion.div 
              key="term_quiz"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="w-full"
            >
              <QuickTermQuiz 
                domain={currentDomain} 
                onReturn={() => setGameState(prev => ({...prev, currentView: 'BRIEFING'}))} 
              />
            </motion.div>
          )}

          {/* GLOSSARY SCREEN */}
          {gameState.currentView === 'GLOSSARY' && currentDomain && (
             <motion.div 
               key="glossary"
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 1.1, opacity: 0 }}
               className="bg-white border-8 border-black rounded-3xl p-8 comic-shadow relative max-h-[80vh] overflow-y-auto w-full max-w-4xl"
             >
                <h2 className="text-4xl font-bangers mb-6 text-center uppercase action-text">{currentDomain.title} - GLOSSARY</h2>
                <div className="space-y-4 mb-8">
                  {currentDomain.concepts.map((concept, idx) => (
                    <div key={idx} className="bg-slate-100 border-4 border-black p-4 rounded-xl">
                      <h4 className="font-bangers text-2xl text-cyan-500 mb-2">{concept.term}</h4>
                      <p className="font-bold text-lg">{concept.def}</p>
                    </div>
                  ))}
                </div>
                <div className="text-center sticky bottom-0 pt-4 pb-2 bg-gradient-to-t from-white via-white to-transparent">
                  <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'BRIEFING'}))} variant="primary">
                     RETURN TO BRIEFING
                  </ComicButton>
                </div>
             </motion.div>
          )}

          {/* QUESTION SCREEN */}
          {gameState.currentView === 'QUESTION' && currentQuestion && (
            <motion.div 
              key="question"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              className="w-full"
            >
              <div className="flex justify-between items-center mb-4">
                <div className={`border-4 border-black p-2 rounded-xl font-bangers text-xl ${gameState.isBossBattle ? 'bg-red-500 text-white animate-pulse' : 'bg-white'}`}>
                  {gameState.isBossBattle 
                    ? `⚠️ FINAL BOSS BATTLE ⚠️` 
                    : `Scenario ${gameState.currentQuestionIndex + 1} / ${currentDomain.questions.length}`}
                </div>
                {gameState.comboStreak > 0 && !gameState.isBossBattle && (
                  <div className={`flex items-center gap-2 border-4 border-black px-3 py-1 rounded-xl font-bangers text-xl comic-shadow-sm transition-all ${gameState.comboStreak >= 3 ? 'bg-orange-400 text-white animate-bounce' : 'bg-white text-black'}`}>
                    {gameState.comboStreak >= 3 && <Flame className="w-6 h-6 fill-yellow-300 text-red-500" />}
                    COMBO: {gameState.comboStreak}
                  </div>
                )}
              </div>
              
              {!gameState.isBossBattle && (
                <div className="w-full bg-slate-200 border-4 border-black rounded-full h-6 mb-6 overflow-hidden relative comic-shadow-sm">
                  <div 
                    className="h-full bg-yellow-400 border-r-4 border-black transition-all duration-500 ease-out"
                    style={{ width: `${(gameState.currentQuestionIndex / currentDomain.questions.length) * 100}%` }}
                  />
                </div>
              )}

              <SpeechBubble text={currentQuestion.scenarioText} />

              <div className="space-y-4 mt-12">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(option.id)}
                    className="w-full text-left bg-white border-4 border-black p-4 rounded-xl font-bold text-lg hover:bg-cyan-100 comic-shadow-sm transition-transform hover:-translate-y-1 active:translate-y-1"
                  >
                    <span className="font-bangers text-cyan-500 mr-4 text-2xl">{option.id.toUpperCase()}.</span>
                    {option.text}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* FEEDBACK SCREEN */}
          {gameState.currentView === 'FEEDBACK' && currentQuestion && (
            <motion.div 
              key="feedback"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { type: "spring", bounce: 0.5 } }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`bg-white border-8 border-black rounded-3xl p-8 comic-shadow text-center relative overflow-hidden`}
            >
              {/* Giant background text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-bangers opacity-5 pointer-events-none">
                {gameState.lastAnswerCorrect ? 'BAM!' : 'ZAP!'}
              </div>

              <h2 className={`text-6xl font-bangers action-text mb-6 ${gameState.lastAnswerCorrect ? 'text-green-400' : 'text-pink-500'}`}>
                {gameState.lastAnswerCorrect ? 'CORRECT!' : 'SYSTEM BREACHED!'}
              </h2>
              
              <div className="bg-slate-100 border-4 border-black p-6 rounded-xl mb-8 relative z-10 text-left max-h-[60vh] overflow-y-auto">
                <p className="text-xl font-bold leading-relaxed mb-4">
                  {currentQuestion.explanation}
                </p>
                <div className="mt-6 border-t-4 border-dashed border-slate-300 pt-6">
                  <h3 className="font-bangers text-2xl mb-4 text-slate-800">Why the distractors are wrong:</h3>
                  <div className="space-y-4">
                    {currentQuestion.options
                      .filter(opt => opt.id !== currentQuestion.correctOptionId)
                      .map(opt => {
                        const conceptMatch = currentDomain?.concepts.find(c => c.term === opt.text);
                        return (
                          <div key={opt.id} className="bg-white border-2 border-black p-4 rounded-lg comic-shadow-sm">
                            <span className="font-bold text-lg text-red-500">{opt.text}:</span> 
                            <span className="ml-2 font-medium text-slate-700">
                              {conceptMatch 
                                ? `This is a trap! It actually means: ${conceptMatch.def}.` 
                                : "This is a common distractor designed to test your precision."}
                            </span>
                          </div>
                        );
                      })
                    }
                  </div>
                </div>
              </div>

              <ComicButton onClick={nextQuestionOrDomain} variant={gameState.lastAnswerCorrect ? 'success' : 'primary'}>
                CONTINUE <ArrowRight className="inline ml-2" />
              </ComicButton>
            </motion.div>
          )}

          {/* ACTIVE RECALL SCREEN */}
          {gameState.currentView === 'ACTIVE_RECALL' && currentDomain && (
            <motion.div 
              key="active_recall"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="w-full"
            >
              <ActiveRecallPrompt 
                domain={currentDomain} 
                onComplete={() => setGameState(prev => ({ ...prev, currentView: 'QUESTION' }))} 
              />
            </motion.div>
          )}

          {/* MASTERY QUIZ SCREEN */}
          {gameState.currentView === 'MASTERY_QUIZ' && currentDomain && (
            <motion.div 
              key="mastery_quiz"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="w-full"
            >
              <DomainMasteryQuiz 
                domain={currentDomain} 
                onComplete={handleMasteryComplete} 
              />
            </motion.div>
          )}

          {/* OUTRO SCREEN */}
          {gameState.currentView === 'OUTRO' && (
            <motion.div 
              key="outro"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white border-8 border-black rounded-3xl p-8 md:p-16 text-center comic-shadow w-full max-w-5xl mx-auto"
            >
              <Trophy className="w-24 h-24 mx-auto text-yellow-400 fill-yellow-400 stroke-black stroke-[2px] mb-4" />
              <h2 className="text-5xl md:text-6xl font-bangers text-cyan-400 action-text mb-4">
                SIMULATION COMPLETE!
              </h2>
              <p className="text-2xl font-bold mb-2">
                Final Score: {gameState.score} / {TOTAL_QUESTIONS}
              </p>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                {gameState.score >= (TOTAL_QUESTIONS * 0.8) 
                  ? "Outstanding work, Commander! You possess the deep technical and managerial knowledge required to protect the organization. You are ready for the CISSP." 
                  : "Good effort, Rookie. Review your weak domains and hit the books again. The adversary never sleeps!"}
              </p>

              <div className="bg-slate-100 border-4 border-black p-6 rounded-xl mb-8 text-left">
                <h3 className="font-bangers text-3xl mb-4 uppercase">Mission Performance Report</h3>
                
                <div className="w-full h-[350px] mb-8 bg-white border-4 border-black rounded-xl">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={cisspDomains.map(domain => {
                      const score = gameState.domainScores[domain.id] || 0;
                      const total = domain.questions.length + 5;
                      const percentage = Math.min(100, Math.round((score / total) * 100));
                      return {
                        subject: `D${cisspDomains.indexOf(domain) + 1}`,
                        title: domain.title,
                        A: percentage,
                        fullMark: 100,
                      };
                    })}>
                      <PolarGrid stroke="#000" strokeDasharray="3 3" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#000', fontSize: 14, fontWeight: 'bold' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Performance" dataKey="A" stroke="#0ea5e9" strokeWidth={3} fill="#38bdf8" fillOpacity={0.6} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cisspDomains.map((domain, idx) => {
                    const score = gameState.domainScores[domain.id] || 0;
                    const total = domain.questions.length + 5;
                    const percentage = Math.min(100, Math.round((score / total) * 100));
                    return (
                      <div key={domain.id} className="bg-white border-2 border-black p-3 rounded-lg flex justify-between items-center comic-shadow-sm">
                        <div className="font-bold flex items-center gap-2">
                          <span className="bg-black text-white px-2 py-1 rounded font-bangers text-sm">D{idx + 1}</span>
                          <span className="text-sm truncate max-w-[200px]" title={domain.title}>{domain.title}</span>
                        </div>
                        <div className={`font-bangers text-xl ${percentage >= 80 ? 'text-green-500' : 'text-red-500'}`}>
                          {score}/{total} <span className="text-sm">({percentage}%)</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-yellow-100 border-4 border-black p-6 rounded-xl mb-8 text-left">
                <h3 className="font-bangers text-3xl mb-4 uppercase flex items-center gap-2">
                  <Clock className="w-8 h-8" /> Recommended Study Path
                </h3>
                {(() => {
                  const domainPerformances = cisspDomains.map(domain => {
                    const score = gameState.domainScores[domain.id] || 0;
                    const total = domain.questions.length + 5;
                    const percentage = Math.min(100, Math.round((score / total) * 100));
                    return { domain, score, total, percentage };
                  });
                  const weakestDomainPerf = [...domainPerformances].sort((a, b) => a.percentage - b.percentage)[0];
                  
                  return (
                    <div className="bg-white border-2 border-black p-5 rounded-lg comic-shadow-sm">
                      <p className="font-bold text-lg mb-2">
                        Priority Target: <span className="text-pink-600">{weakestDomainPerf.domain.title}</span> ({weakestDomainPerf.percentage}%)
                      </p>
                      <p className="mb-4 text-slate-700 font-medium">To prepare for your exam, follow this 45-minute daily structure:</p>
                      <ul className="space-y-3 font-medium">
                        <li className="flex items-start gap-3">
                          <span className="bg-black text-white px-2 py-1 rounded font-bangers text-sm mt-0.5 min-w-[60px] text-center">0-15m</span>
                          <span>Review the <strong className="text-cyan-600">Glossary</strong> terms to build foundational knowledge.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="bg-black text-white px-2 py-1 rounded font-bangers text-sm mt-0.5 min-w-[60px] text-center">15-30m</span>
                          <span>Use <strong className="text-cyan-600">Flashcard Mode</strong> to test active recall of core concepts.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="bg-black text-white px-2 py-1 rounded font-bangers text-sm mt-0.5 min-w-[60px] text-center">30-45m</span>
                          <span>Re-run the <strong className="text-cyan-600">Simulation</strong> specifically focusing on this domain.</span>
                        </li>
                      </ul>
                    </div>
                  );
                })()}
              </div>

              <div className="flex justify-center gap-4 flex-col md:flex-row">
                {gameState.missedQuestions.length > 0 && (
                  <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'REVIEW_MISTAKES'}))} variant="secondary" className="text-2xl">
                    <BookOpen className="inline mr-2"/> REVIEW MISTAKES
                  </ComicButton>
                )}
                <ComicButton onClick={() => window.location.reload()} variant="primary" className="text-2xl">
                  RESTART SIMULATION
                </ComicButton>
              </div>
            </motion.div>
          )}

          {/* REVIEW MISTAKES SCREEN */}
          {gameState.currentView === 'REVIEW_MISTAKES' && (
             <motion.div 
               key="review_mistakes"
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 1.1, opacity: 0 }}
               className="bg-white border-8 border-black rounded-3xl p-8 comic-shadow relative max-h-[80vh] overflow-y-auto w-full max-w-4xl"
             >
                <h2 className="text-4xl font-bangers mb-6 text-center uppercase text-pink-500 action-text">MISTAKES REVIEW</h2>
                <div className="space-y-6 mb-8">
                  {gameState.missedQuestions.map((q, idx) => (
                    <div key={idx} className="bg-slate-100 border-4 border-black p-6 rounded-xl">
                      <p className="font-bold text-lg mb-4">{q.scenarioText}</p>
                      <div className="bg-green-100 border-2 border-green-500 p-3 rounded mb-4 inline-block">
                        <span className="font-bangers text-green-700 mr-2 tracking-wide">CORRECT ANSWER:</span>
                        <span className="font-bold text-green-900">{q.options.find(o => o.id === q.correctOptionId)?.text}</span>
                      </div>
                      <p className="italic text-slate-700">{q.explanation}</p>
                    </div>
                  ))}
                </div>
                <div className="text-center sticky bottom-0 pt-4 pb-2 bg-gradient-to-t from-white via-white to-transparent">
                  <ComicButton onClick={() => setGameState(prev => ({...prev, currentView: 'OUTRO'}))} variant="primary">
                     RETURN TO OUTRO
                  </ComicButton>
                </div>
             </motion.div>
          )}

        </AnimatePresence>
      </main>

      <AnimatePresence>
        {gameState.showAchievement && (
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.8 }}
            className="fixed bottom-8 right-8 z-50 bg-fuchsia-300 border-4 border-black p-4 rounded-xl comic-shadow flex items-center gap-4 max-w-sm"
          >
            <Trophy className="w-12 h-12 text-yellow-500 fill-yellow-300 stroke-[2px]" />
            <div>
              <div className="font-bangers text-xl text-fuchsia-900 leading-none mb-1 uppercase tracking-wide">
                Achievement Unlocked!
              </div>
              <div className="font-bold text-lg leading-tight">{gameState.showAchievement.name}</div>
              <div className="text-sm font-medium text-slate-800">{gameState.showAchievement.desc}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <BadgeUnlockedOverlay 
        domainId={gameState.showBadgeUnlocked}
        onClose={() => setGameState(prev => ({ ...prev, showBadgeUnlocked: null }))}
      />
      <CharacterGuide currentDomain={currentDomain || null} />
      <DigitalNotebook 
        currentDomain={currentDomain || null} 
        isOpen={isNotebookOpen} 
        onClose={() => setIsNotebookOpen(false)} 
      />
    </div>
  );
}

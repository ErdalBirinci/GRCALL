import React, { useState, useEffect } from 'react';
import { pciChapters } from './data/pciChapters';
import { Dashboard } from './components/Dashboard';
import { StoryView } from './components/StoryView';
import { LearningView } from './components/LearningView';
import { QuizView } from './components/QuizView';
import { GameState } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { playSound, ACHIEVEMENTS } from './lib/gameUtils';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'pci_dss_game_state';

const loadState = (): Partial<GameState> => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const loaded = loadState();
    return {
      currentChapterId: null,
      completedChapters: loaded.completedChapters || [],
      score: loaded.score || 0,
      view: 'dashboard',
      quizIndex: 0,
      quizScore: 0,
      achievements: loaded.achievements || [],
      combo: 0,
      maxCombo: 0,
    };
  });

  const [bestScore, setBestScore] = useState<number>(() => {
    return parseInt(localStorage.getItem(STORAGE_KEY + '_best') || '0', 10);
  });

  // Save to local storage whenever important state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      completedChapters: gameState.completedChapters,
      score: gameState.score,
      achievements: gameState.achievements,
    }));

    if (gameState.score > bestScore) {
      setBestScore(gameState.score);
      localStorage.setItem(STORAGE_KEY + '_best', gameState.score.toString());
    }
  }, [gameState.completedChapters, gameState.score, gameState.achievements, bestScore]);

  // Achievement checking logic
  const checkAchievements = (newState: GameState) => {
    const newAchievements = [...newState.achievements];
    let earnedNew = false;

    if (newState.completedChapters.length >= 1 && !newAchievements.includes('first_blood')) {
      newAchievements.push('first_blood');
      earnedNew = true;
    }
    if (newState.completedChapters.length === pciChapters.length && !newAchievements.includes('pci_master')) {
      newAchievements.push('pci_master');
      earnedNew = true;
    }
    // 'perfect_score' can be checked during quiz answer

    if (earnedNew) {
      playSound('achievement');
      return newAchievements;
    }
    return newState.achievements;
  };

  const handleSelectChapter = (id: number) => {
    playSound('click');
    setGameState(prev => ({
      ...prev,
      currentChapterId: id,
      view: 'story',
      quizIndex: 0,
      quizScore: 0
    }));
  };

  const handleNextStory = () => {
    playSound('click');
    setGameState(prev => ({ ...prev, view: 'learning' }));
  };

  const handleNextLearning = () => {
    playSound('click');
    setGameState(prev => ({ ...prev, view: 'quiz' }));
  };

  const handleQuizAnswer = (isCorrect: boolean, timeElapsed: number = 0) => {
    playSound(isCorrect ? 'correct' : 'incorrect');
    
    // Add screen shake class to body temporarily if wrong
    if (!isCorrect) {
      document.body.classList.add('shake-animation');
      setTimeout(() => document.body.classList.remove('shake-animation'), 500);
    }

    setGameState(prev => {
      const currentChapter = pciChapters.find(c => c.id === prev.currentChapterId);
      if (!currentChapter) return prev;

      let achievements = [...prev.achievements];
      if (isCorrect && timeElapsed <= 5 && !achievements.includes('speed_demon')) {
        achievements.push('speed_demon');
        setTimeout(() => playSound('achievement'), 500);
      }

      const newCombo = isCorrect ? prev.combo + 1 : 0;
      const newMaxCombo = Math.max(prev.maxCombo, newCombo);

      if (newCombo >= 3 && !achievements.includes('combo_master')) {
        achievements.push('combo_master');
        setTimeout(() => playSound('achievement'), 500);
      }

      const pointsEarned = isCorrect ? 100 * newCombo : 0;
      const newQuizScore = prev.quizScore + pointsEarned;
      const nextQuizIndex = prev.quizIndex + 1;

      if (nextQuizIndex < currentChapter.quiz.length) {
        return { ...prev, quizScore: newQuizScore, quizIndex: nextQuizIndex, achievements, combo: newCombo, maxCombo: newMaxCombo };
      } else {
        // Finished chapter
        playSound('complete');
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ef4444', '#3b82f6', '#eab308'] // comic colors
        });

        const newCompleted = prev.completedChapters.includes(currentChapter.id) 
          ? prev.completedChapters 
          : [...prev.completedChapters, currentChapter.id];
          
        // Check perfect score
        if (newQuizScore > 0 && isCorrect && newCombo === currentChapter.quiz.length && !achievements.includes('perfect_score')) {
          achievements.push('perfect_score');
          setTimeout(() => playSound('achievement'), 1000); // play after complete sound
        }

        const newState = {
          ...prev,
          score: prev.score + newQuizScore,
          completedChapters: newCompleted,
          view: 'completion' as const,
          quizScore: newQuizScore,
          achievements,
          combo: 0, // Reset combo after chapter? Or keep it? Let's reset.
          maxCombo: newMaxCombo
        };
        
        const finalAchievements = checkAchievements(newState);

        return { ...newState, achievements: finalAchievements };
      }
    });
  };

  const handleBackToDashboard = () => {
    playSound('click');
    setGameState(prev => ({ ...prev, view: 'dashboard', currentChapterId: null }));
  };

  const currentChapter = pciChapters.find(c => c.id === gameState.currentChapterId);

  const handleResetGame = () => {
    if (confirm("Are you sure you want to reset all progress?")) {
      localStorage.removeItem(STORAGE_KEY);
      setGameState({
        currentChapterId: null,
        completedChapters: [],
        score: 0,
        view: 'dashboard',
        quizIndex: 0,
        quizScore: 0,
        achievements: [],
      });
      playSound('incorrect');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <nav className="bg-black text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="font-bangers text-3xl cursor-pointer" onClick={handleBackToDashboard}>
            PCI-DSS ADVENTURE
          </h1>
          <div className="flex items-center gap-6">
            <div className="flex flex-col text-right">
              <motion.span 
                key={gameState.score}
                initial={{ scale: 1.5, color: '#fff' }}
                animate={{ scale: 1, color: '#facc15' }}
                className="font-bangers text-2xl leading-none"
                style={{ originX: 1 }}
              >
                Score: {gameState.score}
              </motion.span>
              <span className="font-bangers text-sm text-gray-400">
                Best: {bestScore}
              </span>
            </div>
            <button 
              onClick={handleResetGame}
              className="text-sm font-bold bg-red-600 text-white px-3 py-1 rounded comic-border hover:bg-red-700 transition-colors"
            >
              RESET
            </button>
          </div>
        </div>
      </nav>

      <main className="py-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {gameState.view === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Dashboard 
                chapters={pciChapters} 
                completedChapters={gameState.completedChapters} 
                score={gameState.score}
                maxCombo={gameState.maxCombo}
                achievements={gameState.achievements}
                onSelectChapter={handleSelectChapter}
              />
            </motion.div>
          )}

          {gameState.view === 'story' && currentChapter && (
            <motion.div key="story" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }}>
              <StoryView chapter={currentChapter} onNext={handleNextStory} />
            </motion.div>
          )}

          {gameState.view === 'learning' && currentChapter && (
            <motion.div key="learning" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }}>
              <LearningView chapter={currentChapter} onNext={handleNextLearning} />
            </motion.div>
          )}

          {gameState.view === 'quiz' && currentChapter && (
            <motion.div key="quiz" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}>
              <QuizView 
                question={currentChapter.quiz[gameState.quizIndex]} 
                questionNumber={gameState.quizIndex + 1}
                totalQuestions={currentChapter.quiz.length}
                combo={gameState.combo}
                onAnswer={handleQuizAnswer} 
              />
            </motion.div>
          )}

          {gameState.view === 'completion' && currentChapter && (
            <motion.div key="completion" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="max-w-2xl mx-auto p-8 text-center">
              <div className="comic-border bg-yellow-400 p-12 transform rotate-1">
                <h2 className="font-bangers text-6xl text-black mb-6">CHAPTER COMPLETED!</h2>
                <p className="text-3xl font-bold mb-8">
                  Earned Score: <span className="text-white bg-black px-4 py-1 rounded">{gameState.quizScore}</span>
                </p>
                <button onClick={handleBackToDashboard} className="comic-btn text-3xl py-4 px-12 bg-white hover:bg-gray-100">
                  Return to Headquarters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

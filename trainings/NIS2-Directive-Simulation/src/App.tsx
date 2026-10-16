/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CoverScreen } from './components/CoverScreen';
import { ProgressMap } from './components/ProgressMap';
import { StoryView } from './components/StoryView';
import { QuizView } from './components/QuizView';
import { Certificate } from './components/Certificate';
import { GlossaryPanel } from './components/GlossaryPanel';
import { chapters } from './data/chapters';
import { ScreenState } from './types';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [screen, setScreen] = useState<ScreenState>('COVER');
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [currentChapterId, setCurrentChapterId] = useState<string | null>(null);
  const [chapterScores, setChapterScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const saved = localStorage.getItem('nis2_sim_progress');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCompletedChapters(data.completedChapters || []);
        setChapterScores(data.chapterScores || {});
        if (data.completedChapters && data.completedChapters.length > 0 && data.completedChapters.length < chapters.length) {
          setScreen('MAP');
        } else if (data.completedChapters && data.completedChapters.length >= chapters.length) {
          setScreen('CERTIFICATE');
        }
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('nis2_sim_progress', JSON.stringify({
        completedChapters,
        chapterScores
      }));
    }
  }, [completedChapters, chapterScores, isLoaded]);

  const handleStart = () => {
    setScreen('MAP');
  };

  const handleSelectChapter = (id: string) => {
    setCurrentChapterId(id);
    setScreen('STORY');
  };

  const handleStoryComplete = () => {
    setScreen('QUIZ');
  };

  const handleQuizComplete = (score: number) => {
    if (currentChapterId) {
      if (!completedChapters.includes(currentChapterId)) {
        setCompletedChapters(prev => [...prev, currentChapterId]);
      }
      setChapterScores(prev => ({
        ...prev,
        [currentChapterId]: Math.max(prev[currentChapterId] || 0, score)
      }));
    }
    
    // Check if all chapters are done
    if (completedChapters.length + 1 >= chapters.length) {
      setScreen('CERTIFICATE');
    } else {
      setScreen('MAP');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to completely reset your training progress?')) {
      setCompletedChapters([]);
      setChapterScores({});
      setScreen('COVER');
      localStorage.removeItem('nis2_sim_progress');
    }
  };

  const currentChapter = chapters.find(c => c.id === currentChapterId);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-gray-100 selection:bg-black selection:text-white font-sans text-black">
      <GlossaryPanel />
      
      {screen === 'COVER' && (
        <CoverScreen onStart={handleStart} />
      )}
      
      {screen === 'MAP' && (
        <ProgressMap 
          completedChapters={completedChapters} 
          chapterScores={chapterScores}
          onSelectChapter={handleSelectChapter} 
          onReset={handleReset}
        />
      )}
      
      {screen === 'STORY' && currentChapter && (
        <StoryView 
          chapter={currentChapter} 
          onComplete={handleStoryComplete} 
        />
      )}
      
      {screen === 'QUIZ' && currentChapter && (
        <QuizView 
          chapter={currentChapter} 
          onComplete={handleQuizComplete} 
        />
      )}
      
      {screen === 'CERTIFICATE' && (
        <Certificate chapterScores={chapterScores} onReset={handleReset} />
      )}
    </div>
  );
}


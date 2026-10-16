import React, { useState, useEffect } from 'react';
import { scenes } from './data';
import { HeroScreen } from './components/HeroScreen';
import { Dossier } from './components/Dossier';
import { StoryPanel } from './components/StoryPanel';
import { Challenge } from './components/Challenge';
import { RiskAssessment } from './components/RiskAssessment';
import { EvidenceRoom } from './components/EvidenceRoom';
import { Target, Clock, FolderOpen } from 'lucide-react';
import { Dossier as DossierType } from './types';
import { playSound } from './utils/audio';

export default function App() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [startTime] = useState<number>(Date.now());
  const [elapsedMinutes, setElapsedMinutes] = useState(0);
  const [complianceRating, setComplianceRating] = useState(100);
  const [inventory, setInventory] = useState<DossierType[]>([]);
  const [isEvidenceRoomOpen, setIsEvidenceRoomOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setElapsedMinutes(Math.floor((now - startTime) / 60000));
    }, 60000); // update every minute
    return () => clearInterval(timer);
  }, [startTime]);

  const currentScene = scenes[currentSceneIndex];

  const handleNext = () => {
    // If it's a dossier with evidence, add the full dossier to inventory before proceeding
    if (currentScene.type === 'dossier' && currentScene.dossier) {
      const isAlreadyInInventory = inventory.some(item => item.title === currentScene.dossier?.title);
      if (!isAlreadyInInventory) {
        setInventory(prev => [...prev, currentScene.dossier!]);
      }
    }

    if (currentSceneIndex < scenes.length - 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentSceneIndex(prev => prev + 1);
    } else {
      // Loop back to start if finished
      setCurrentSceneIndex(0);
      setComplianceRating(100);
      setInventory([]);
    }
  };

  const handleScoreChange = (change: number) => {
    setComplianceRating(prev => Math.max(0, Math.min(100, prev + change)));
  };

  const openEvidenceRoom = () => {
    playSound('click');
    setIsEvidenceRoomOpen(true);
  };

  const progressPercentage = (currentSceneIndex / (scenes.length - 1)) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF2] text-black font-sans relative select-none">
      {/* Halftone Overlay Background (SVG Pattern) */}
      <div className="fixed inset-0 opacity-5 pointer-events-none z-0">
        <svg width="100%" height="100%">
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="3" fill="black" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden border-[12px] border-black relative z-10 p-4 sm:p-8">
        {/* HUD (Heads Up Display) */}
        <header className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-12 gap-4 sm:gap-0">
          <div className="bg-black text-white px-6 py-2 transform -skew-x-12 border-b-4 border-r-4 border-red-600">
            <h1 className="text-xl sm:text-2xl md:text-4xl font-black tracking-tighter uppercase italic flex items-center gap-2">
              <Target className="text-red-500 hidden md:block" size={28} />
              ISO 42001 AIMS
            </h1>
          </div>

          <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <button 
                onClick={openEvidenceRoom}
                className="text-xs font-bold uppercase tracking-widest bg-cyan-400 px-3 py-1 border-2 border-black flex items-center gap-2 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <FolderOpen size={14} />
                Evidence Room ({inventory.length})
              </button>
              <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 border-2 border-black flex items-center gap-1 ${complianceRating >= 80 ? 'bg-green-400' : complianceRating >= 50 ? 'bg-yellow-400' : 'bg-red-500 text-white'}`}>
                Rating: {complianceRating}%
              </span>
              <span className="text-xs font-bold uppercase tracking-widest bg-yellow-400 px-2 py-1 border-2 border-black flex items-center gap-1">
                <Clock size={12} />
                {elapsedMinutes} MINS
              </span>
            </div>

            <div className="flex gap-2 mt-1 items-center w-full sm:w-auto justify-end">
              <div className="w-full sm:w-32 h-4 bg-gray-200 border-2 border-black relative overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-cyan-400 border-r-2 border-black transition-all duration-500 ease-out" 
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <span className="text-[10px] font-black uppercase hidden sm:inline w-20 text-right">Progress: {Math.round(progressPercentage)}%</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center pb-12 w-full max-w-5xl mx-auto">
        {currentScene.type === 'chapter_intro' && (
          <HeroScreen 
            title={currentScene.title} 
            description={currentScene.description} 
            onComplete={handleNext} 
          />
        )}

        {currentScene.type === 'dossier' && currentScene.dossier && (
          <Dossier 
            dossier={currentScene.dossier} 
            onComplete={handleNext} 
          />
        )}

        {currentScene.type === 'story' && currentScene.panels && (
          <StoryPanel 
            panels={currentScene.panels} 
            onComplete={handleNext} 
          />
        )}

        {currentScene.type === 'challenge' && currentScene.challenge && (
          <Challenge 
            challenge={currentScene.challenge} 
            onComplete={handleNext}
            onScoreChange={handleScoreChange}
          />
        )}

        {currentScene.type === 'risk_assessment' && currentScene.riskAssessment && (
          <RiskAssessment 
            scenario={currentScene.riskAssessment} 
            onComplete={handleNext}
            onScoreChange={handleScoreChange}
          />
        )}

        {currentScene.type === 'conclusion' && (
          <HeroScreen 
            title={currentScene.title} 
            description={currentScene.description} 
            isConclusion={true}
            onComplete={handleNext} 
          />
        )}
        </main>
      </div>

      {/* Modals */}
      <EvidenceRoom 
        isOpen={isEvidenceRoomOpen} 
        onClose={() => setIsEvidenceRoomOpen(false)} 
        inventory={inventory} 
      />
    </div>
  );
}

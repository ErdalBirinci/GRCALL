import React, { useState, useEffect, useMemo } from 'react';
import { courseData } from './courseData';
import { Dashboard } from './components/Dashboard';
import { ComicPanel } from './components/ComicPanel';
import { InteractivePanel } from './components/InteractivePanel';
import { GlossaryPopup } from './components/GlossaryPopup';
import { QuickRecap } from './components/QuickRecap';
import { ComicArchive } from './components/ComicArchive';
import { AgentNotebook } from './components/AgentNotebook';
import { MissionPath } from './components/MissionPath';
import { Toast } from './components/Toast';
import { ThreatWarning } from './components/ThreatWarning';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, AlertTriangle, Volume2, VolumeX, BookOpen, Home } from 'lucide-react';
import { audioController } from './audio';
import { SavedMission } from './types';
import { getEncounteredTerms } from './glossary';

export default function App() {
  const [currentModuleId, setCurrentModuleId] = useState<string | null>(null);
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [showRecap, setShowRecap] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [expertMode, setExpertMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [showThreatWarning, setShowThreatWarning] = useState(false);
  const [isDeadEnd, setIsDeadEnd] = useState(false);
  const [unlockedSecrets, setUnlockedSecrets] = useState<Record<string, boolean>>({});
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [audioInitialized, setAudioInitialized] = useState(false);
  const [showGlossaryIndex, setShowGlossaryIndex] = useState(false);
  
  const [activeTerm, setActiveTerm] = useState<string | null>(null);
  const [activeDefinition, setActiveDefinition] = useState<string | null>(null);
  const [missionPath, setMissionPath] = useState<{panelId: string; panelTitle: string; choiceText: string; isCorrect: boolean}[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({ title: '', sub: '' });
  const [moduleStats, setModuleStats] = useState<Record<string, { correct: number, total: number }>>({});
  const [savedMissions, setSavedMissions] = useState<SavedMission[]>([]);
  const [attemptedPanels, setAttemptedPanels] = useState<Record<string, boolean>>({});

  const score = useMemo(() => {
    return Object.values(moduleStats).reduce((acc: number, stats: { correct: number, total: number }) => acc + (stats.correct * 100), 0);
  }, [moduleStats]);

  const handleTermClick = (term: string, definition: string) => {
    setActiveTerm(term);
    setActiveDefinition(definition);
  };

  const handleCloseGlossary = () => {
    setActiveTerm(null);
    setActiveDefinition(null);
  };

  const handleBookmark = () => {
    if (!currentModuleId) return;
    const currentModule = courseData.modules.find(m => m.id === currentModuleId);
    if (!currentModule) return;
    const currentPanel = currentModule.panels[currentPanelIndex];

    const newSaved: SavedMission = {
      id: Date.now().toString(),
      moduleId: currentModuleId,
      moduleTitle: currentModule.title,
      panelIndex: currentPanelIndex,
      panelTitle: currentPanel.title || 'In Progress',
      date: new Date().toISOString()
    };

    setSavedMissions(prev => [newSaved, ...prev]);
    setToastMessage({ title: 'MISSION BOOKMARKED', sub: 'Saved to your dashboard' });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setCurrentModuleId(null);
  };

  const handleUnlockSecret = (id: string, name: string) => {
    if (!unlockedSecrets[id]) {
      setUnlockedSecrets(prev => ({ ...prev, [id]: true }));
      setToastMessage({ title: 'SECRET UNLOCKED', sub: `Case File: ${name}` });
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  useEffect(() => {
    if (audioInitialized) {
       audioController.mute(isAudioMuted);
    }
  }, [isAudioMuted, audioInitialized]);

  useEffect(() => {
    if (audioInitialized) {
      if (currentModuleId) {
        if (currentModuleId === 'module-1') audioController.playTheme('server-room');
        else if (currentModuleId === 'module-2') audioController.playTheme('static');
        else if (currentModuleId === 'module-3') audioController.playTheme('drone');
        else if (currentModuleId === 'module-4') audioController.playTheme('drone');
        else if (currentModuleId === 'module-5') audioController.playTheme('rumble');
        else audioController.playTheme('office');
      } else {
        audioController.playTheme('office');
      }
    }
  }, [currentModuleId, audioInitialized]);

  const handleEnableAudio = () => {
    audioController.init();
    setAudioInitialized(true);
    setIsAudioMuted(false);
  };

  // Calculate max score dynamically based on number of questions
  const maxScore = useMemo(() => {
    let total = 0;
    courseData.modules.forEach(mod => {
      mod.panels.forEach(p => {
        if (p.type === 'scenario' || p.type === 'quiz') {
          total += 100;
        }
      });
    });
    return total;
  }, []);

  const handleStartModule = (moduleId: string) => {
    const mod = courseData.modules.find(m => m.id === moduleId);
    
    // Clear previous stats for this module on fresh start/replay
    setModuleStats(prev => {
      const newStats = { ...prev };
      delete newStats[moduleId];
      return newStats;
    });
    setAttemptedPanels(prev => {
      const newPanels = { ...prev };
      Object.keys(newPanels).forEach(key => {
        if (key.startsWith(`${moduleId}-`)) {
          delete newPanels[key];
        }
      });
      return newPanels;
    });

    if (mod) {
      if (mod.type === 'challenge') {
        setShowThreatWarning(true);
        setTimeout(() => {
          setShowThreatWarning(false);
          setCurrentModuleId(moduleId);
          setCurrentPanelIndex(0);
          setMissionPath([]);
          window.scrollTo(0, 0);
          if (mod.timeLimit) {
            setTimeLeft(mod.timeLimit);
          } else {
            setTimeLeft(null);
          }
        }, 2500);
      } else {
        setCurrentModuleId(moduleId);
        setCurrentPanelIndex(0);
        setMissionPath([]);
        window.scrollTo(0, 0);
        setTimeLeft(null);
      }
    }
  };

  const handleResumeMission = (moduleId: string, panelIndex: number) => {
    setCurrentModuleId(moduleId);
    setCurrentPanelIndex(panelIndex);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentModuleId && timeLeft !== null && timeLeft > 0) {
       const mod = courseData.modules.find(m => m.id === currentModuleId);
       const panel = mod?.panels[currentPanelIndex];
       if (panel && panel.type !== 'conclusion' && !isDeadEnd && !showGlossaryIndex && !showArchive && !showRecap) {
          timer = setInterval(() => {
            setTimeLeft(prev => prev !== null ? prev - 1 : null);
          }, 1000);
       }
    }
    return () => clearInterval(timer);
  }, [currentModuleId, currentPanelIndex, timeLeft, isDeadEnd, showGlossaryIndex, showArchive, showRecap]);

  useEffect(() => {
    if (timeLeft === 0 && currentModuleId) {
       const mod = courseData.modules.find(m => m.id === currentModuleId);
       if (mod && mod.type === 'challenge') {
         const failPanelIndex = mod.panels.findIndex(p => p.id.endsWith('-fail'));
         if (failPanelIndex !== -1 && currentPanelIndex !== failPanelIndex) {
           setCurrentPanelIndex(failPanelIndex);
         }
       }
    }
  }, [timeLeft, currentModuleId, currentPanelIndex]);

  const handleNextPanel = (nextPanelId?: string, choiceText?: string) => {
    if (!currentModuleId) return;
    
    const currentModule = courseData.modules.find(m => m.id === currentModuleId);
    if (!currentModule) return;

    if (choiceText) {
      const currentPanel = currentModule.panels[currentPanelIndex];
      setMissionPath(prev => [...prev, {
        panelId: currentPanel.id,
        panelTitle: currentPanel.title || 'Dialogue Decision',
        choiceText,
        isCorrect: true
      }]);
    }

    if (nextPanelId) {
       const nextIndex = currentModule.panels.findIndex(p => p.id === nextPanelId);
       if (nextIndex !== -1) {
         setCurrentPanelIndex(nextIndex);
         window.scrollTo(0, 0);
         return;
       }
    }

    if (currentPanelIndex < currentModule.panels.length - 1) {
      setCurrentPanelIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      // Finished module
      if (!progress[currentModuleId]) {
        setToastMessage({ title: 'Security Hero Badge Earned!', sub: `Completed ${currentModule.title}` });
        setShowToast(true);
      }
      setProgress(prev => ({ ...prev, [currentModuleId]: true }));
      setCurrentModuleId(null);
      setCurrentPanelIndex(0);
      window.scrollTo(0, 0);
    }
  };

  const handleInteractiveComplete = (isCorrect: boolean, nextPanelId?: string, choiceText?: string) => {
    const panelKey = `${currentModuleId}-${currentPanelIndex}`;
    const isFirstAttempt = !attemptedPanels[panelKey];

    if (isFirstAttempt) {
      if (currentModuleId) {
        setModuleStats(prev => {
          const currentStats = prev[currentModuleId] || { correct: 0, total: 0 };
          return {
            ...prev,
            [currentModuleId]: {
              correct: currentStats.correct + (isCorrect ? 1 : 0),
              total: currentStats.total + 1
            }
          };
        });
      }
      
      setAttemptedPanels(prev => ({ ...prev, [panelKey]: true }));
    }
    
    if (currentModuleId && choiceText) {
      const currentModule = courseData.modules.find(m => m.id === currentModuleId);
      if (currentModule) {
        const currentPanel = currentModule.panels[currentPanelIndex];
        setMissionPath(prev => [...prev, {
          panelId: currentPanel.id,
          panelTitle: currentPanel.title || 'Scenario',
          choiceText,
          isCorrect
        }]);
      }
    }
    
    if (!isCorrect) {
      setIsDeadEnd(true);
      return;
    }
    
    handleNextPanel(nextPanelId);
  };

  const renderCurrentView = () => {
    if (showThreatWarning) {
      return <ThreatWarning key="threat" />;
    }

    if (showArchive) {
      return (
        <ComicArchive
          key="archive"
          data={courseData}
          progress={progress}
          onBack={() => setShowArchive(false)}
        />
      );
    }

    if (showRecap) {
      return (
        <QuickRecap 
          key="recap"
          data={courseData}
          progress={progress}
          score={score}
          maxScore={maxScore}
          onBack={() => setShowRecap(false)}
        />
      );
    }

    if (!currentModuleId) {
      return (
        <motion.div 
          key="dashboard"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <Dashboard 
            data={courseData} 
            progress={progress} 
            score={score} 
            maxScore={maxScore} 
            moduleStats={moduleStats}
            expertMode={expertMode}
            unlockedSecrets={unlockedSecrets}
            savedMissions={savedMissions}
            onToggleExpertMode={() => setExpertMode(!expertMode)}
            onSelectModule={handleStartModule} 
            onResumeMission={handleResumeMission}
            onOpenRecap={() => setShowRecap(true)}
            onOpenArchive={() => setShowArchive(true)}
          />
        </motion.div>
      );
    }

    const currentModule = courseData.modules.find(m => m.id === currentModuleId)!;
    const currentPanel = currentModule.panels[currentPanelIndex];
    const progressPercent = ((currentPanelIndex + 1) / currentModule.panels.length) * 100;

    return (
      <motion.div 
        key={`${currentModuleId}-${currentPanelIndex}`}
        initial={{ opacity: 0, x: 100, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        exit={{ opacity: 0, x: -100, y: -20 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
        className="w-full max-w-5xl mx-auto p-4 md:p-8 flex flex-col items-center justify-center min-h-[80vh]"
      >
        <div className="mb-6 flex flex-col w-full max-w-4xl gap-4">
          <div className="flex justify-between w-full text-sm font-bold uppercase gap-2">
            <button 
              onClick={() => setCurrentModuleId(null)}
              className="border-[3px] border-black bg-white px-4 py-2 hover:bg-gray-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1"
            >
              ← ABORT
            </button>
            {timeLeft !== null && (
              <div className={`flex items-center gap-2 border-[3px] border-black bg-white px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-mono ${timeLeft <= 30 && currentPanel.type !== 'conclusion' ? 'text-red-600 animate-pulse' : ''}`}>
                <Clock size={16} /> 
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
            )}
            <div className="border-[3px] border-black bg-white px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              PHASE {currentPanelIndex + 1} / {currentModule.panels.length}
            </div>
          </div>
          <div className="w-full bg-white border-[3px] border-black h-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex">
            <div 
              className="h-full bg-[#00A4EF] transition-all duration-300 ease-out" 
              style={{ width: `${progressPercent}%`, borderRight: progressPercent < 100 ? '3px solid black' : 'none' }}
            />
          </div>
        </div>

        {isDeadEnd ? (
          <div className="bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-4xl mx-auto p-8 text-center flex flex-col items-center">
             <AlertTriangle size={80} className="text-red-500 mb-4" strokeWidth={1.5} />
             <h2 className="text-3xl font-black uppercase tracking-wider mb-2">Dead End</h2>
             <p className="text-xl font-bold text-gray-700 mb-6">Retraining Required</p>
             <p className="mb-8 font-medium max-w-md">Your choice resulted in a system compromise. You must review the material and try again.</p>
             <button 
                onClick={() => setIsDeadEnd(false)}
                className="bg-black text-white px-8 py-3 font-black uppercase hover:bg-gray-800 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2"
             >
                <Clock size={18} />
                Retry Scenario
             </button>
          </div>
        ) : currentPanel.type === 'story' || currentPanel.type === 'conclusion' ? (
          <ComicPanel 
            data={currentPanel} 
            onNext={handleNextPanel} 
            color={currentModule.color} 
            onTermClick={handleTermClick}
            expertMode={expertMode}
            onUnlockSecret={handleUnlockSecret}
            onBookmark={handleBookmark}
          />
        ) : (
          <InteractivePanel 
            data={currentPanel} 
            onComplete={handleInteractiveComplete} 
            color={currentModule.color} 
            onTermClick={handleTermClick}
            expertMode={expertMode}
            onUnlockSecret={handleUnlockSecret}
          />
        )}
        
        <MissionPath path={missionPath} modulePanels={currentModule.panels} />
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-halftone font-sans text-gray-900 pb-20 selection:bg-yellow-300" onClick={handleCloseGlossary}>
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        {currentModuleId && (
          <button
            onClick={() => {
              setCurrentModuleId(null);
              window.scrollTo(0, 0);
            }}
            className="bg-white border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100"
            title="Back to Dashboard"
          >
            <Home size={16} />
          </button>
        )}
        <button
          onClick={() => setShowGlossaryIndex(true)}
          className="bg-white border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100"
          title="Glossary Index"
        >
          <BookOpen size={16} />
        </button>
        {!audioInitialized ? (
          <button
            onClick={handleEnableAudio}
            className="bg-white border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 flex items-center gap-2 font-black uppercase text-xs"
          >
            <Volume2 size={16} /> Enable Audio
          </button>
        ) : (
          <button
            onClick={() => setIsAudioMuted(!isAudioMuted)}
            className="bg-white border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100"
            title={isAudioMuted ? "Unmute" : "Mute"}
          >
            {isAudioMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        )}
      </div>
      <AnimatePresence mode="wait">
        {renderCurrentView()}
      </AnimatePresence>
      <AgentNotebook />
      <GlossaryPopup 
        term={activeTerm} 
        definition={activeDefinition} 
        onClose={handleCloseGlossary} 
        isOpen={showGlossaryIndex}
        onCloseIndex={() => setShowGlossaryIndex(false)}
        encounteredTerms={getEncounteredTerms(courseData, progress, currentModuleId, currentPanelIndex)}
      />
      <Toast 
        isVisible={showToast} 
        message={toastMessage.title} 
        subMessage={toastMessage.sub} 
        onClose={() => setShowToast(false)} 
      />
    </div>
  );
}

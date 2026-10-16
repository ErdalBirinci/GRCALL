import { useState, useEffect, useRef } from "react";
import { gameModules } from "./data/scenarioData";
import { GameState, DecisionOption, Scene } from "./types";
import { ComicPanel } from "./components/ComicPanel";
import { SpeechBubble } from "./components/SpeechBubble";
import { ProgressBar } from "./components/ProgressBar";
import { ReportCard } from "./components/ReportCard";
import { EvidenceJournal } from "./components/EvidenceJournal";
import { sfx } from "./utils/sound";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Volume2, VolumeX, ShieldAlert, Clock, Play, AlertTriangle, ShieldCheck, Zap } from "lucide-react";

const INITIAL_STATE: GameState = {
  currentModuleIndex: 0,
  currentSceneId: gameModules[0].scenes[0].id,
  complianceScore: 50,
  reputationScore: 50,
  history: [],
  isFinished: false
};

export default function App() {
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isJournalOpen, setIsJournalOpen] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(72 * 3600); // 72 hours countdown in seconds
  
  // Track displayed scenes to show history in the current module
  const [displayedScenes, setDisplayedScenes] = useState<Scene[]>([]);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  const currentModule = gameModules[gameState.currentModuleIndex];
  const currentScene = currentModule?.scenes.find(s => s.id === gameState.currentSceneId);

  // Countdown timer effect
  useEffect(() => {
    if (!gameStarted || gameState.isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1200)); // ticks down fast enough to feel high stakes
    }, 3000);
    return () => clearInterval(timer);
  }, [gameStarted, gameState.isFinished]);

  useEffect(() => {
    if (currentScene && !displayedScenes.find(s => s.id === currentScene.id)) {
      setDisplayedScenes(prev => [...prev, currentScene]);
    }
  }, [currentScene, displayedScenes]);
  
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [displayedScenes, feedback]);

  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    return `T - ${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}h`;
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gray-900 bg-radial from-red-900 via-black to-gray-950 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Decorative background comic burst */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#ffde00_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotate: -1 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          className="max-w-3xl w-full bg-white border-8 border-black p-6 md:p-12 shadow-[16px_16px_0px_0px_rgba(231,35,36,1)] relative overflow-hidden z-10"
        >
          <div className="absolute -top-1 -right-1 bg-comic-red text-white font-bangers text-xl px-8 py-3 border-b-4 border-l-4 border-black uppercase rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            Issue #1 • GDPR Edition
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-comic-yellow text-black border-2 border-black font-bangers px-3 py-1 text-sm uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Interactive GRC Thriller
            </span>
            <span className="bg-comic-blue text-white border-2 border-black font-bangers px-3 py-1 text-sm uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Real-Time Simulation
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bangers text-comic-red uppercase mb-2 tracking-wide drop-shadow-[3px_3px_0px_#000]">
            Incident Response
          </h1>
          <h2 className="text-2xl md:text-3xl font-bangers text-comic-blue uppercase mb-6 border-b-4 border-black pb-4">
            & Regulatory Notification
          </h2>

          <p className="font-sans font-bold text-gray-800 text-lg mb-8 leading-relaxed">
            A catastrophic midnight ransomware attack has crippled European database clusters. 
            As the Lead GRC Manager, you hold the fate of 2.4 million citizens' data, strict GDPR Article 33 deadlines, and executive panic in your hands. 
            Can you survive the 72-hour regulatory countdown?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="border-4 border-black p-4 bg-yellow-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-start gap-3">
              <Zap className="w-8 h-8 text-comic-red shrink-0 mt-1" />
              <div>
                <span className="font-bangers text-xl text-comic-red block uppercase">Directive 1</span>
                <span className="font-sans text-sm font-bold text-gray-700">Balance Legal Safety vs PR Reputation under extreme pressure</span>
              </div>
            </div>
            <div className="border-4 border-black p-4 bg-blue-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-start gap-3">
              <ShieldCheck className="w-8 h-8 text-comic-blue shrink-0 mt-1" />
              <div>
                <span className="font-bangers text-xl text-comic-blue block uppercase">Directive 2</span>
                <span className="font-sans text-sm font-bold text-gray-700">Master GDPR Articles 33 & 34 and forensic chain of custody</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (soundEnabled) sfx.playSuccess();
              setGameStarted(true);
            }}
            className="w-full bg-comic-yellow text-black font-bangers text-3xl py-5 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 uppercase flex items-center justify-center gap-3 cursor-pointer transition-transform"
          >
            <Play className="w-8 h-8 fill-black" />
            Enter Crisis War Room
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (gameState.isFinished) {
    return (
      <div className="min-h-screen p-4 md:p-8 bg-gray-900 bg-radial from-red-900 to-black flex items-center justify-center">
        <ReportCard
          complianceScore={gameState.complianceScore}
          reputationScore={gameState.reputationScore}
          onRestart={() => {
            if (soundEnabled) sfx.playSuccess();
            setGameState(INITIAL_STATE);
            setDisplayedScenes([]);
            setFeedback(null);
            setTimeLeft(72 * 3600);
          }}
        />
      </div>
    );
  }

  if (!currentModule || !currentScene) {
    return <div className="p-8 font-bangers text-2xl uppercase">Loading Simulation...</div>;
  }

  const handleDecision = (option: DecisionOption) => {
    if (soundEnabled) {
      if (option.complianceDelta >= 0 && option.reputationDelta >= 0) {
        sfx.playSuccess();
      } else {
        sfx.playAlert();
      }
    }
    
    setFeedback(option.feedback);
    
    setGameState(prev => ({
      ...prev,
      complianceScore: Math.max(0, Math.min(100, prev.complianceScore + option.complianceDelta)),
      reputationScore: Math.max(0, Math.min(100, prev.reputationScore + option.reputationDelta)),
      history: [...prev.history, option.id]
    }));
    
    setTimeout(() => {
      advanceScene(option.nextSceneId);
      setFeedback(null);
    }, 4500);
  };
  
  const handleNext = () => {
    if (soundEnabled) sfx.playClick();
    advanceScene(currentScene.nextSceneId || null);
  };

  const advanceScene = (nextSceneId: string | null) => {
    if (nextSceneId) {
      setGameState(prev => ({ ...prev, currentSceneId: nextSceneId }));
    } else {
      const nextModuleIndex = gameState.currentModuleIndex + 1;
      if (nextModuleIndex < gameModules.length) {
        setGameState(prev => ({
          ...prev,
          currentModuleIndex: nextModuleIndex,
          currentSceneId: gameModules[nextModuleIndex].scenes[0].id
        }));
        setDisplayedScenes([]);
      } else {
        setGameState(prev => ({ ...prev, isFinished: true }));
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row pb-24 md:pb-0 relative bg-gray-100">
      <EvidenceJournal
        isOpen={isJournalOpen}
        onClose={() => {
          if (soundEnabled) sfx.playClick();
          setIsJournalOpen(false);
        }}
        history={gameState.history}
      />

      {/* Left sidebar - Status & Meters */}
      <div className="w-full md:w-1/3 lg:w-1/4 p-4 md:p-6 border-b-4 md:border-b-0 md:border-r-4 border-black bg-white md:min-h-screen sticky top-0 z-20 shadow-[6px_0px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
            <div>
              <span className="text-xs font-bangers text-comic-red uppercase tracking-wider block">GDPR Crisis Sim</span>
              <h1 className="font-bangers text-2xl md:text-3xl uppercase text-comic-red drop-shadow-[2px_2px_0px_#000]">
                War Room
              </h1>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (soundEnabled) sfx.playClick();
                  setIsJournalOpen(true);
                }}
                className="border-3 border-black p-2.5 bg-comic-yellow shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 cursor-pointer transition-transform hover:-translate-y-0.5"
                title="Evidence & Audit Journal"
              >
                <BookOpen className="w-5 h-5 text-black" />
              </button>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="border-3 border-black p-2.5 bg-comic-lightblue shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-300 cursor-pointer transition-transform hover:-translate-y-0.5"
                title="Toggle SFX"
              >
                {soundEnabled ? <Volume2 className="w-5 h-5 text-black" /> : <VolumeX className="w-5 h-5 text-black" />}
              </button>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="bg-black text-comic-yellow border-4 border-black p-4 mb-6 shadow-[4px_4px_0px_0px_rgba(231,35,36,1)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 animate-pulse text-comic-red" />
              <span className="font-bangers text-lg tracking-wider">Article 33 Deadline</span>
            </div>
            <span className="font-mono font-bold text-xl">{formatTime(timeLeft)}</span>
          </div>
          
          <div className="mb-6 space-y-4">
            <ProgressBar
              label="Compliance & Legal"
              value={gameState.complianceScore}
              colorClass="bg-comic-blue"
            />
            <ProgressBar
              label="Brand Reputation"
              value={gameState.reputationScore}
              colorClass="bg-comic-yellow"
            />
          </div>

          <ComicPanel className="bg-gray-50 mb-6" delay={0.1}>
            <div className="flex justify-between items-center mb-1">
              <h2 className="font-bangers text-lg uppercase flex items-center gap-2 text-comic-red">
                <ShieldAlert className="w-5 h-5" />
                Module {gameState.currentModuleIndex + 1} of {gameModules.length}
              </h2>
              <span className="font-mono text-xs font-bold bg-black text-white px-2 py-0.5 border border-black">
                {Math.round(((gameState.currentModuleIndex + 1) / gameModules.length) * 100)}%
              </span>
            </div>
            <p className="font-sans font-bold text-base text-gray-950 mb-3">{currentModule.title}</p>
            
            {/* Module Step Pips */}
            <div className="grid grid-cols-8 gap-1 pt-2 border-t-2 border-black">
              {gameModules.map((m, idx) => (
                <div 
                  key={m.id}
                  className={`h-2 border border-black ${
                    idx < gameState.currentModuleIndex ? "bg-comic-blue" :
                    idx === gameState.currentModuleIndex ? "bg-comic-yellow animate-pulse" : "bg-gray-200"
                  }`}
                  title={m.title}
                />
              ))}
            </div>
          </ComicPanel>
        </div>
        
        <div className="hidden md:block text-center mt-6 pt-4 border-t-4 border-black">
           <div className="w-20 h-20 mx-auto border-4 border-black rounded-full overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-comic-yellow mb-2">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=grc_manager&backgroundColor=ffde00" alt="Avatar" className="w-full h-full object-cover" />
           </div>
           <p className="font-bangers text-lg">Lead GRC Manager</p>
           <p className="text-xs font-sans font-bold text-gray-600">GDPR Incident Commander</p>
        </div>
      </div>

      {/* Main content - Story & Decisions */}
      <div className="w-full md:w-2/3 lg:w-3/4 p-4 md:p-10 flex flex-col max-w-5xl mx-auto relative">
        
        <div className="flex-grow space-y-6 mb-12">
          <AnimatePresence>
            {displayedScenes.map((scene, idx) => (
              <ComicPanel key={`${scene.id}-${idx}`} delay={0.05} className="shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <SpeechBubble
                  speaker={scene.speaker}
                  role={scene.speakerRole}
                  text={scene.dialogue}
                  isSystem={scene.speakerRole === "System"}
                />
              </ComicPanel>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Floating Action Area */}
        <div className="sticky bottom-4 z-25 mt-auto">
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-black text-white p-6 border-4 border-comic-yellow shadow-[8px_8px_0px_0px_rgba(231,35,36,1)] text-center absolute bottom-full w-full mb-4"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertTriangle className="w-6 h-6 text-comic-yellow animate-bounce" />
                <h3 className="font-bangers text-2xl text-comic-yellow uppercase">Consequence Analysis</h3>
              </div>
              <p className="font-sans font-bold text-xl">{feedback}</p>
            </motion.div>
          )}

          {!feedback && currentScene.options && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentScene.options.map((opt, i) => (
                <motion.button
                  key={opt.id}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDecision(opt)}
                  className={`p-5 border-4 border-black font-sans font-bold text-base md:text-lg text-left shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white hover:bg-yellow-50 transition-all cursor-pointer flex flex-col justify-between
                    ${i % 3 === 0 ? "border-l-[16px] border-l-comic-blue" : i % 3 === 1 ? "border-l-[16px] border-l-comic-red" : "border-l-[16px] border-l-comic-yellow"}`}
                >
                  <span className="mb-2">{opt.text}</span>
                  <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1 mt-2 pt-2 border-t border-gray-200">
                    <span className="inline-block w-2 h-2 rounded-full bg-black"></span>
                    Option #{i + 1} Response Protocol
                  </span>
                </motion.button>
              ))}
            </div>
          )}

          {!feedback && !currentScene.options && (
             <motion.button
               whileHover={{ scale: 1.03, y: -2 }}
               whileTap={{ scale: 0.97 }}
               onClick={handleNext}
               className="w-full md:w-auto md:min-w-[240px] ml-auto block p-5 border-4 border-black bg-comic-yellow font-bangers text-2xl uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 transition-colors cursor-pointer text-center"
             >
               Continue Simulation &rarr;
             </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}


import React, { useState, useEffect } from 'react';
import { Shield, DollarSign, Smile, User, Briefcase, VenetianMask, ClipboardCheck, Users, Info, ChevronRight, CheckCircle, AlertTriangle, Lock, FileText, RefreshCw, Volume2, VolumeX } from 'lucide-react';
import { initialStats, gameScenes } from './gameData';
import { Scene, Choice, GameState } from './types';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'motion/react';
import { playClick, playSuccess, playError, playNotification, toggleMute, getIsMuted } from './audio';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

// Simple Typing Effect Component
const TypewriterText = ({ text, speed = 30 }: { text: string, speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span>{displayedText}</span>;
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('iso27001_save');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      currentSceneId: 'start',
      ...initialStats,
      history: ['start'],
      investigatedItems: []
    };
  });

  const [feedback, setFeedback] = useState<{ text: string, type: 'success' | 'error', ref?: string, nextSceneId?: string } | null>(null);

  useEffect(() => {
    localStorage.setItem('iso27001_save', JSON.stringify(gameState));
  }, [gameState]);

  const [isMutedState, setIsMutedState] = useState(getIsMuted());
  const [certificateName, setCertificateName] = useState("");
  const [showCertificate, setShowCertificate] = useState(false);

  const handleToggleMute = () => {
    setIsMutedState(toggleMute());
    if (!getIsMuted()) playClick();
  };

  const resetGame = (force = false) => {
    if (force || window.confirm("Are you sure you want to restart the simulation? All progress will be lost.")) {
      playClick();
      localStorage.removeItem('iso27001_save');
      setGameState({
        currentSceneId: 'start',
        ...initialStats,
        history: ['start'],
        investigatedItems: []
      });
      setFeedback(null);
      setShowCertificate(false);
      setCertificateName("");
    }
  };

  const scene = gameScenes[gameState.currentSceneId];

  // Estimate progress based on a rough total of unique scenes in a typical path
  const totalEstimatedScenes = 25; 
  const progressPercent = Math.min(100, Math.round((gameState.history.length / totalEstimatedScenes) * 100));

  const handleNext = (nextId?: string) => {
    if (!nextId) return;
    playClick();
    setFeedback(null);
    setGameState(prev => ({
      ...prev,
      currentSceneId: nextId,
      history: [...prev.history, nextId],
      investigatedItems: []
    }));
  };

  const handleChoice = (choice: Choice) => {
    if (choice.statChange) {
      const isNegative = choice.statChange.security < 0 || choice.statChange.budget < 0 || choice.statChange.morale < 0;
      if (isNegative) playError();
      else playSuccess();

      setGameState(prev => ({
        ...prev,
        security: Math.min(100, Math.max(0, prev.security + choice.statChange!.security)),
        budget: Math.min(100, Math.max(0, prev.budget + choice.statChange!.budget)),
        morale: Math.min(100, Math.max(0, prev.morale + choice.statChange!.morale)),
      }));
    } else {
      playClick();
    }
    
    if (choice.feedback) {
      setFeedback({
        text: choice.feedback,
        type: choice.statChange && choice.statChange.security > 0 ? 'success' : 'error',
        ref: choice.isoRef,
        nextSceneId: choice.nextSceneId
      });
    } else {
      handleNext(choice.nextSceneId);
    }
  };

  const getCharacterIcon = (char?: string) => {
    switch (char) {
      case 'Alex': return <User size={48} className="text-white" />;
      case 'Boss': return <Briefcase size={48} className="text-white" />;
      case 'Hacker': return <VenetianMask size={48} className="text-white" />;
      case 'Auditor': return <ClipboardCheck size={48} className="text-white" />;
      case 'Employee': return <Users size={48} className="text-white" />;
      default: return <User size={48} className="text-white" />;
    }
  };

  // Top Bar Component
  const TopBar = () => (
    <div className="bg-white border-b-4 border-black flex flex-col z-10 relative shadow-[0_4px_0_0_rgba(0,0,0,1)]">
      <div className="p-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-black uppercase tracking-wider hidden md:block comic-text">ISO 27001 Chronicles</h1>
          <button onClick={resetGame} className="p-2 bg-gray-100 hover:bg-gray-200 border-2 border-black rounded-full transition-colors group cursor-pointer" title="Restart Game">
            <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
          </button>
          <button onClick={handleToggleMute} className="p-2 bg-gray-100 hover:bg-gray-200 border-2 border-black rounded-full transition-colors cursor-pointer" title={isMutedState ? "Unmute Sound" : "Mute Sound"}>
            {isMutedState ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
        <div className="flex space-x-6 text-xl font-bold">
          <motion.div key={gameState.security} animate={{ scale: [1, 1.2, 1] }} className="flex items-center space-x-2 text-blue-600">
            <Shield size={28} />
            <span>{gameState.security}%</span>
          </motion.div>
          <motion.div key={gameState.budget} animate={{ scale: [1, 1.2, 1] }} className="flex items-center space-x-2 text-green-600">
            <DollarSign size={28} />
            <span>{gameState.budget}</span>
          </motion.div>
          <motion.div key={gameState.morale} animate={{ scale: [1, 1.2, 1] }} className="flex items-center space-x-2 text-yellow-500">
            <Smile size={28} />
            <span>{gameState.morale}%</span>
          </motion.div>
        </div>
      </div>
      {scene.type !== 'title' && scene.type !== 'end' && (
        <div className="h-2 w-full bg-gray-200">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }} 
            className="h-full bg-blue-600 border-r-4 border-black"
          />
        </div>
      )}
    </div>
  );

  const IsoKnowledgeBox = ({ data }: { data: { title: string, content: string } }) => (
    <motion.div 
      initial={{ opacity: 0, x: 50, rotate: 10 }}
      animate={{ opacity: 1, x: 0, rotate: 1 }}
      className="absolute top-4 right-4 w-80 bg-yellow-100 border-4 border-black p-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] z-20"
    >
      <div className="flex items-center space-x-2 mb-2 border-b-2 border-black pb-2">
        <Info className="text-blue-600" />
        <h3 className="font-black uppercase text-lg comic-text">ISO Knowledge</h3>
      </div>
      <h4 className="font-bold mb-2">{data.title}</h4>
      <p className="text-sm font-medium leading-relaxed">{data.content}</p>
    </motion.div>
  );

  const renderFeedback = () => {
    if (!feedback) return null;

    const handleCloseFeedback = () => {
      playClick();
      if (feedback.nextSceneId) {
        handleNext(feedback.nextSceneId);
      } else {
        setFeedback(null);
      }
    };

    return (
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            className={cn(
              "border-4 border-black p-8 max-w-lg w-full text-center shadow-[16px_16px_0_0_rgba(0,0,0,1)] relative",
              feedback.type === 'success' ? "bg-green-300" : "bg-red-300"
            )}
          >
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCloseFeedback}
              className="mx-auto mb-4 cursor-pointer"
            >
              {feedback.type === 'success' ? <CheckCircle size={64} /> : <AlertTriangle size={64} />}
            </motion.button>
            <h2 className="text-3xl font-black uppercase mb-4 comic-text">
              {feedback.type === 'success' ? 'Good Job!' : 'Critical Error!'}
            </h2>
            <p className="text-xl font-bold mb-4">{feedback.text}</p>
            {feedback.ref && <p className="text-lg bg-black text-white inline-block px-3 py-1 font-bold mb-6">Ref: {feedback.ref}</p>}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCloseFeedback}
              className="block w-full bg-white border-4 border-black p-4 font-black uppercase text-xl hover:bg-yellow-300 transition-colors shadow-[8px_8px_0_0_rgba(0,0,0,1)]"
            >
              Continue
            </motion.button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  };

  const renderSceneContent = () => {
    if (scene.type === 'title') {
      return (
        <motion.div 
          key={scene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center justify-center h-full text-center p-8 relative overflow-hidden"
        >
          {/* Animated Background Elements */}
          <motion.div 
            animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-16 left-16 md:top-32 md:left-32 text-blue-500 opacity-20"
          >
            <Shield size={160} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute bottom-16 right-16 md:bottom-32 md:right-32 text-red-500 opacity-20"
          >
            <Lock size={160} />
          </motion.div>
          <motion.div 
            animate={{ x: [0, 20, 0], rotate: [0, 15, 0] }} 
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            className="absolute top-1/4 right-16 md:top-1/4 md:right-48 text-green-500 opacity-20"
          >
            <FileText size={120} />
          </motion.div>
          
          {/* Main Title Card */}
          <motion.div 
            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: -2 }}
            transition={{ type: 'spring', damping: 12, stiffness: 100 }}
            className="bg-white border-8 border-black p-8 md:p-16 shadow-[16px_16px_0_0_rgba(0,0,0,1)] relative z-10 max-w-3xl w-full"
          >
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: -15 }}
              transition={{ delay: 0.5, type: 'spring', bounce: 0.6 }}
              className="absolute -top-8 -right-8 md:-top-12 md:-right-12 bg-red-600 text-white border-4 border-black px-6 py-2 shadow-[8px_8px_0_0_rgba(0,0,0,1)]"
            >
              <span className="text-2xl md:text-3xl font-black uppercase tracking-widest comic-text">Top Secret</span>
            </motion.div>

            <motion.h1 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-black uppercase comic-text mb-6 text-black leading-tight"
            >
              {scene.text}
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl font-bold mb-10 text-gray-700 mx-auto"
            >
              Step into the shoes of the Chief Information Security Officer (CISO). Your mission: Lead CorpNet to ISO 27001 Certification without draining the budget or destroying team morale!
            </motion.p>
            
            <motion.button 
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNext(scene.nextSceneId)}
              className="bg-yellow-400 border-4 border-black px-8 py-6 md:px-12 md:py-6 text-3xl md:text-4xl font-black uppercase shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:bg-yellow-300 transition-colors group flex items-center justify-center gap-4 mx-auto w-full md:w-auto"
            >
              <Shield className="group-hover:animate-bounce" size={40} />
              <span>START SIMULATION</span>
            </motion.button>
          </motion.div>
        </motion.div>
      );
    }

    if (scene.type === 'end') {
      const isCertified = gameState.security > 80 && gameState.morale > 30 && gameState.budget > 10;
      
      if (showCertificate) {
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full p-4 md:p-8 overflow-y-auto"
          >
             <div className="bg-white border-[16px] border-double border-yellow-600 p-12 max-w-4xl w-full text-center shadow-[16px_16px_0_0_rgba(0,0,0,1)] font-serif relative">
                <div className="absolute top-4 left-4 text-gray-300">
                  <Shield size={120} />
                </div>
                <div className="absolute bottom-4 right-4 text-gray-300">
                   <CheckCircle size={120} />
                </div>
                <h1 className="text-5xl font-black uppercase text-yellow-800 tracking-widest mb-4 z-10 relative">Certificate of Completion</h1>
                <h2 className="text-2xl text-gray-600 font-bold mb-12 uppercase tracking-wider z-10 relative">ISO 27001 Master Class Simulation</h2>
                
                <p className="text-xl italic mb-6 z-10 relative">This certifies that</p>
                <h3 className="text-6xl font-black mb-6 text-black border-b-4 border-gray-300 pb-4 inline-block px-12 z-10 relative">{certificateName || 'Anonymous CISO'}</h3>
                
                <p className="text-xl font-medium max-w-2xl mx-auto mb-16 leading-relaxed z-10 relative">
                  Has successfully completed the interactive simulation and demonstrated exceptional capability in establishing, implementing, maintaining, and continually improving an Information Security Management System in accordance with ISO/IEC 27001 requirements.
                </p>

                <div className="flex justify-between items-end mt-12 z-10 relative">
                   <div className="text-center w-64 border-t-2 border-black pt-2">
                     <p className="font-bold text-lg">Alex / CISO</p>
                     <p className="text-sm uppercase tracking-wider text-gray-600">Lead Instructor</p>
                   </div>
                   
                   <div className="w-32 h-32 bg-yellow-500 rounded-full border-4 border-yellow-700 flex items-center justify-center flex-col shadow-lg transform -rotate-12">
                     <Shield className="text-white mb-1" size={32} />
                     <span className="font-black text-white text-xs uppercase tracking-widest text-center leading-none">Certified<br/>Secure</span>
                   </div>

                   <div className="text-center w-64 border-t-2 border-black pt-2">
                     <p className="font-bold text-lg">{new Date().toLocaleDateString()}</p>
                     <p className="text-sm uppercase tracking-wider text-gray-600">Date of Certification</p>
                   </div>
                </div>
             </div>

             <div className="mt-8 flex space-x-4 print:hidden">
               <button onClick={() => window.print()} className="bg-blue-600 text-white font-black uppercase px-8 py-3 border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-blue-700">Print / Save as PDF</button>
               <button onClick={() => resetGame(true)} className="bg-white font-black uppercase px-8 py-3 border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-gray-100">Finish</button>
             </div>
          </motion.div>
        );
      }

      return (
        <motion.div 
          key={scene.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center h-full text-center p-8"
        >
          <div className="bg-white border-8 border-black p-12 shadow-[16px_16px_0_0_rgba(0,0,0,1)] transform rotate-1 max-w-4xl w-full">
            <h1 className="text-5xl font-black uppercase comic-text mb-8">{scene.text}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="border-4 border-black p-6 bg-blue-200 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                <Shield size={64} className="mx-auto mb-4 text-blue-800" />
                <div className="text-4xl font-black mb-2">{gameState.security}%</div>
                <div className="font-bold text-xl uppercase">Security</div>
                <div className="text-sm font-medium mt-2">
                  {gameState.security > 80 ? 'Excellent Defense' : 'Vulnerable'}
                </div>
              </div>
              <div className="border-4 border-black p-6 bg-green-200 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                <DollarSign size={64} className="mx-auto mb-4 text-green-800" />
                <div className="text-4xl font-black mb-2">{gameState.budget}</div>
                <div className="font-bold text-xl uppercase">Budget</div>
                <div className="text-sm font-medium mt-2">
                  {gameState.budget > 20 ? 'Financially Stable' : 'Bankrupt'}
                </div>
              </div>
              <div className="border-4 border-black p-6 bg-yellow-200 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                <Smile size={64} className="mx-auto mb-4 text-yellow-800" />
                <div className="text-4xl font-black mb-2">{gameState.morale}%</div>
                <div className="font-bold text-xl uppercase">Morale</div>
                <div className="text-sm font-medium mt-2">
                  {gameState.morale > 50 ? 'Motivated Team' : 'Mutiny Imminent'}
                </div>
              </div>
            </div>
            
            <div className={cn("border-4 border-black p-6 mb-8 transform -rotate-2", isCertified ? "bg-green-100" : "bg-red-100")}>
              {isCertified ? (
                <div>
                  <h2 className="text-5xl text-green-600 font-black comic-text mb-2">CERTIFICATION ACHIEVED!</h2>
                  <p className="text-xl font-bold mb-6">Outstanding work, CISO! You navigated the complexities of ISO 27001 while balancing the needs of the business.</p>
                  <div className="bg-white border-4 border-black p-6 flex flex-col items-center">
                    <p className="text-lg font-bold mb-4">Enter your name for the official certificate:</p>
                    <input 
                      type="text" 
                      placeholder="Your Name (e.g. Jane Doe)"
                      value={certificateName}
                      onChange={(e) => setCertificateName(e.target.value)}
                      className="border-4 border-black p-3 text-xl font-bold w-full max-w-md text-center focus:outline-none focus:ring-4 focus:ring-blue-400 mb-4"
                    />
                    <button
                       onClick={() => {
                         if (!certificateName.trim()) {
                           alert("Please enter your name first.");
                           return;
                         }
                         playSuccess();
                         setShowCertificate(true);
                       }}
                       className="bg-yellow-400 border-4 border-black font-black uppercase text-lg px-8 py-3 hover:bg-yellow-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none"
                    >
                      Generate Certificate
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="text-5xl text-red-600 font-black comic-text mb-2">AUDIT FAILED!</h2>
                  <p className="text-xl font-bold">Major Non-Conformities found. Your ISMS is not ready for certification. Review the clauses and try again.</p>
                </div>
              )}
            </div>

            {!isCertified && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => resetGame(true)}
                className="mt-4 bg-black text-white border-4 border-black px-12 py-4 text-2xl font-black uppercase shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:bg-gray-800 transition-colors"
              >
                Play Again
              </motion.button>
            )}
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div 
        key={scene.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col h-full relative p-4 md:p-8"
      >
        {scene.isoKnowledge && <IsoKnowledgeBox data={scene.isoKnowledge} />}
        
        <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full mt-24 md:mt-0">
          
          {scene.character && scene.type !== 'investigation' && (
            <div className="flex items-end mb-8 relative">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 md:w-32 md:h-32 bg-black rounded-full flex shrink-0 items-center justify-center border-4 border-white shadow-[8px_8px_0_0_rgba(0,0,0,1)] z-10"
              >
                {getCharacterIcon(scene.character)}
              </motion.div>
              
              <div className="ml-4 md:ml-6 bg-white border-4 border-black p-4 md:p-6 rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative flex-1">
                <div className="absolute -left-4 bottom-8 w-0 h-0 border-t-[10px] border-t-transparent border-r-[20px] border-r-black border-b-[10px] border-b-transparent"></div>
                <div className="absolute -left-2 bottom-[34px] w-0 h-0 border-t-[8px] border-t-transparent border-r-[16px] border-r-white border-b-[8px] border-b-transparent z-10"></div>
                
                <h3 className="font-black text-lg mb-2 text-gray-500 uppercase">{scene.character}</h3>
                <p className="text-xl md:text-2xl font-bold comic-text leading-tight min-h-[4rem]">
                  <TypewriterText text={scene.text} speed={15} />
                </p>
              </div>
            </div>
          )}

          {scene.type === 'dialogue' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 1 }}
              className="flex justify-end mt-8"
            >
              <button 
                onClick={() => handleNext(scene.nextSceneId)}
                className="flex items-center space-x-2 bg-white border-4 border-black px-6 py-3 font-black uppercase text-xl hover:bg-yellow-300 shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                <span>Continue</span>
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}

          {scene.type === 'decision' && scene.choices && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
            >
              {scene.choices.map((choice, idx) => (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (idx * 0.1) }}
                  key={choice.id}
                  onClick={() => handleChoice(choice)}
                  className="bg-white border-4 border-black p-6 text-left font-bold text-lg hover:bg-blue-100 transition-colors shadow-[8px_8px_0_0_rgba(0,0,0,1)]"
                >
                  {choice.text}
                </motion.button>
              ))}
            </motion.div>
          )}

          {scene.type === 'document-review' && scene.choices && (
            <motion.div 
              initial={{ opacity: 0, rotate: -2 }}
              animate={{ opacity: 1, rotate: 0 }}
              className="mt-8 bg-yellow-50 border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] font-serif relative"
            >
               <div className="absolute top-0 right-0 bg-red-600 text-white font-black px-4 py-1 uppercase border-l-4 border-b-4 border-black">TOP SECRET</div>
               <h2 className="text-2xl font-black uppercase mb-6 underline decoration-4 underline-offset-4">Document Review</h2>
               <p className="text-xl mb-8 font-medium">
                 <TypewriterText text="Review the prompt carefully and identify the ISO 27001 nonconformity." speed={20} />
               </p>
               <div className="space-y-4">
                 {scene.choices.map((choice, idx) => (
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + (idx * 0.1) }}
                      key={choice.id}
                      onClick={() => handleChoice(choice)}
                      className="w-full bg-white border-4 border-black p-4 text-left font-bold text-lg hover:bg-red-100 transition-colors shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
                    >
                      {choice.text}
                    </motion.button>
                  ))}
               </div>
            </motion.div>
          )}

          {scene.type === 'investigation' && (
             <div className="mt-8 bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
                <h2 className="text-2xl font-black uppercase mb-6 comic-text">{scene.text}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {scene.investigationItems?.map((item) => {
                     const icons: any = {
                       'StickyNote': <ClipboardCheck size={48} />,
                       'Monitor': <div className="w-12 h-12 bg-black rounded-sm border-2 border-white"></div>,
                       'Trash2': <div className="w-12 h-12 border-4 border-black border-dashed"></div>,
                       'UserX': <User size={48} className="text-red-500" />
                     };
                     
                     const isInvestigated = gameState.investigatedItems.includes(item.id);
                     
                     return (
                        <motion.button
                          whileHover={!isInvestigated ? { scale: 1.05 } : {}}
                          whileTap={!isInvestigated ? { scale: 0.95 } : {}}
                          key={item.id}
                          onClick={() => {
                             if(isInvestigated) return;
                             if (item.isViolation) playError(); else playSuccess();
                             setGameState(prev => ({
                               ...prev,
                               investigatedItems: [...prev.investigatedItems, item.id]
                             }));
                             setFeedback({
                               text: item.feedback,
                               type: item.isViolation ? 'error' : 'success',
                               ref: item.isoRef
                             });
                          }}
                          className={cn(
                            "flex flex-col items-center justify-center p-6 border-4 border-black transition-colors shadow-[4px_4px_0_0_rgba(0,0,0,1)] relative",
                            isInvestigated ? "bg-gray-300 opacity-70 cursor-not-allowed" : "hover:bg-blue-100 bg-white"
                          )}
                        >
                          {isInvestigated && (
                            <div className="absolute top-2 right-2 text-green-600 bg-white rounded-full">
                              <CheckCircle size={24} />
                            </div>
                          )}
                          {icons[item.icon] || <Shield size={48} />}
                          <span className="mt-4 font-bold text-center">{item.label}</span>
                        </motion.button>
                     )
                  })}
                </div>
                <div className="flex justify-end mt-8 border-t-4 border-black pt-4">
                  <button 
                    onClick={() => handleNext(scene.nextSceneId)}
                    className="flex items-center space-x-2 bg-green-400 border-4 border-black px-6 py-3 font-black uppercase text-xl hover:bg-green-300 shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all"
                  >
                    <span>Done Investigating</span>
                    <ChevronRight size={24} />
                  </button>
                </div>
             </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col overflow-hidden font-sans comic-bg-dots select-none">
      <TopBar />
      <main className={cn("flex-1 overflow-y-auto overflow-x-hidden relative transition-colors duration-500", scene.background || 'bg-white')}>
        <AnimatePresence mode="wait">
          {renderSceneContent()}
        </AnimatePresence>
        {renderFeedback()}
      </main>
    </div>
  );
}


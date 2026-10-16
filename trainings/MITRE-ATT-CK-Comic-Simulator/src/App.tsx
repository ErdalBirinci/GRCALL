import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Terminal, ArrowRight, CheckCircle2, XCircle, AlertTriangle, Award, X } from 'lucide-react';
import { courseData, glossary } from './data';
import { Choice } from './types';

export default function App() {
  const [missionIndex, setMissionIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showMissionBriefing, setShowMissionBriefing] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [failedMissions, setFailedMissions] = useState<Set<string>>(new Set());
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<string | null>(null);

  const currentMission = courseData.missions[missionIndex];
  const currentScene = currentMission?.scenes[sceneIndex];

  const handleNext = () => {
    setSelectedChoice(null);
    setShowFeedback(false);
    if (sceneIndex < currentMission.scenes.length - 1) {
      setSceneIndex(sceneIndex + 1);
    } else if (missionIndex < courseData.missions.length - 1) {
      setMissionIndex(missionIndex + 1);
      setSceneIndex(0);
      setShowMissionBriefing(true);
    } else {
      setIsCompleted(true);
    }
  };

  const handleChoice = (choice: Choice) => {
    if (showFeedback) return;
    if (!choice.isCorrect) {
      setFailedMissions(prev => new Set(prev).add(currentMission.id));
    }
    setSelectedChoice(choice);
    setShowFeedback(true);
  };

  const GlossaryText = ({ text }: { text: string }) => {
    const parts = useMemo(() => {
      const terms = Object.keys(glossary).sort((a, b) => b.length - a.length); // match longest first
      const escapedTerms = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      const regex = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'g');
      
      const splitText = text.split(regex);
      return splitText;
    }, [text]);

    return (
      <>
        {parts.map((part, i) => {
          if (glossary[part]) {
            return (
              <button
                key={i}
                onClick={() => setActiveGlossaryTerm(part)}
                className="bg-yellow-200 hover:bg-yellow-300 font-black border-b-4 border-black text-black inline-block px-1 mx-1 cursor-pointer transition-colors uppercase leading-none transform -skew-x-6"
              >
                {part}
              </button>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </>
    );
  };

  const SyntaxHighlightedLog = ({ text }: { text: string }) => {
    const parts = useMemo(() => {
      // Highlight specific keywords and patterns
      const keywords = ['ALERT', 'PROCESS', 'IP', 'FAILED', 'ERROR', 'WARNING', 'SUCCESS'];
      const keywordRegex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
      
      const ipRegex = /(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/g;
      
      // Split by IP first, then by keywords
      let currentParts = [text];
      
      // Process IP addresses
      let nextParts: React.ReactNode[] = [];
      currentParts.forEach((part, i) => {
        if (typeof part === 'string') {
          const splitByIp = part.split(ipRegex);
          splitByIp.forEach((subPart) => {
            if (ipRegex.test(subPart)) {
              nextParts.push(<span key={`ip-${Math.random()}`} className="text-yellow-300 bg-yellow-900/50 px-1 rounded">{subPart}</span>);
            } else if (subPart) {
              nextParts.push(subPart);
            }
          });
        } else {
          nextParts.push(part);
        }
      });
      currentParts = nextParts;

      // Process keywords
      nextParts = [];
      currentParts.forEach((part, i) => {
        if (typeof part === 'string') {
          const splitByKey = part.split(keywordRegex);
          splitByKey.forEach((subPart) => {
            const upperSubPart = subPart.toUpperCase();
            if (keywords.includes(upperSubPart)) {
              let colorClass = 'text-white bg-gray-800';
              if (upperSubPart === 'ALERT' || upperSubPart === 'FAILED' || upperSubPart === 'ERROR') {
                colorClass = 'text-red-300 bg-red-900/50';
              } else if (upperSubPart === 'PROCESS') {
                colorClass = 'text-blue-300 bg-blue-900/50';
              } else if (upperSubPart === 'SUCCESS') {
                colorClass = 'text-green-300 bg-green-900/50';
              } else if (upperSubPart === 'IP') {
                colorClass = 'text-yellow-300 bg-yellow-900/50';
              } else if (upperSubPart === 'WARNING') {
                colorClass = 'text-orange-300 bg-orange-900/50';
              }
              nextParts.push(<span key={`kw-${Math.random()}`} className={`${colorClass} px-1 rounded font-black`}>{subPart}</span>);
            } else if (subPart) {
              nextParts.push(subPart);
            }
          });
        } else {
          nextParts.push(part);
        }
      });

      return nextParts;
    }, [text]);

    return <>{parts.map((part, i) => <React.Fragment key={i}>{part}</React.Fragment>)}</>;
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen flex flex-col p-6 overflow-hidden border-[12px] border-black bg-[#FFFBEB] font-sans items-center justify-center relative">
         <div className="bg-white border-[12px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] max-w-4xl w-full p-12 relative flex flex-col items-center">
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '20px 20px' }} />
             
             <div className="absolute -top-8 -left-8 bg-red-600 border-4 border-black text-white px-8 py-2 font-black text-2xl uppercase transform -rotate-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                CERTIFICATE OF COMPLETION
             </div>

             <div className="absolute -bottom-8 -right-8 bg-yellow-400 border-4 border-black px-6 py-2 font-black text-xl uppercase transform -rotate-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black">
                RANK: EXPERT ANALYST
             </div>

             <Shield className="w-32 h-32 text-black relative z-10 mb-8" />
             
             <h1 className="text-5xl font-black uppercase tracking-tighter italic mb-4 relative z-10 text-center">
               DefendCorp Cyber Academy
             </h1>
             
             <p className="text-xl font-bold uppercase relative z-10 mb-8 text-center border-b-4 border-black pb-4 w-full">
               This certifies that
             </p>
             
             <h2 className="text-6xl font-black text-red-600 relative z-10 mb-8 uppercase tracking-tighter bg-yellow-200 px-8 py-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform rotate-1 text-center">
               "ROOKIE" (YOU)
             </h2>
             
             <p className="text-lg font-bold uppercase relative z-10 text-center max-w-2xl bg-white p-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               has successfully thwarted APT-Omega and demonstrated mastery over the MITRE ATT&CK framework, identifying all tactics from Reconnaissance to Exfiltration.
             </p>

             <div className="flex flex-wrap justify-center gap-4 mt-8 relative z-10 w-full">
               {courseData.missions.map((mission, index) => {
                 const earnedMedal = !failedMissions.has(mission.id);
                 return (
                   <div key={mission.id} className={`flex items-center gap-2 border-2 border-black px-3 py-1 ${earnedMedal ? 'bg-yellow-400' : 'bg-gray-200'} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
                     {earnedMedal ? <Award className="w-5 h-5 text-black" /> : <XCircle className="w-5 h-5 text-gray-500" />}
                     <span className="font-bold text-xs uppercase text-black">M{index + 1} {earnedMedal ? 'Flawless' : 'Completed'}</span>
                   </div>
                 );
               })}
             </div>

             <div className="w-full flex justify-between mt-16 relative z-10 px-12">
                <div className="flex flex-col items-center">
                   <div className="border-b-4 border-black w-48 mb-2"></div>
                   <span className="font-bold uppercase text-sm">Agent Vet, Sr. Responder</span>
                </div>
                <div className="flex flex-col items-center">
                   <div className="w-24 h-24 border-4 border-black rounded-full flex items-center justify-center bg-red-600 text-white font-black transform rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] tracking-widest text-lg">
                      VERIFIED
                   </div>
                </div>
                <div className="flex flex-col items-center">
                   <div className="border-b-4 border-black w-48 mb-2 text-center text-xl font-black italic">
                      {new Date().toLocaleDateString()}
                   </div>
                   <span className="font-bold uppercase text-sm">Date of Certification</span>
                </div>
             </div>
         </div>
         
         <button 
           onClick={() => {
             setIsCompleted(false);
             setIsStarted(false);
             setMissionIndex(0);
             setSceneIndex(0);
             setFailedMissions(new Set());
           }}
           className="mt-12 border-4 border-black bg-blue-400 px-8 py-4 font-black text-xl hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all uppercase shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 text-white tracking-wider"
         >
            PLAY AGAIN
         </button>
      </div>
    );
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen flex flex-col p-6 overflow-hidden border-[12px] border-black bg-[#FFFBEB] font-sans items-center justify-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-yellow-400 border-[12px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-12 max-w-2xl w-full text-center relative flex flex-col items-center"
        >
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }} />
          
          <Shield className="w-24 h-24 mx-auto mb-6 text-black relative z-10" />
          <h1 className="text-6xl font-black uppercase tracking-tighter italic mb-4 relative z-10">{courseData.title}</h1>
          <div className="relative z-10 mb-8 inline-block">
            <span className="text-xl font-bold border-4 border-black bg-white px-4 py-2 uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2 inline-block">
              Master the MITRE ATT&CK Framework
            </span>
          </div>
          <p className="text-lg font-bold mb-8 text-left bg-white p-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10 uppercase">
            You are "Rookie", a junior SOC analyst at DefendCorp. An Advanced Persistent Threat known as APT-Omega is targeting your network. It's time to put your MITRE ATT&CK knowledge to the ultimate test. Read the logs, identify the techniques, and stop the adversary.
          </p>
          <button 
            onClick={() => {
              setIsStarted(true);
              setShowMissionBriefing(true);
            }}
            className="bg-red-500 text-white text-3xl font-black py-4 px-12 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all uppercase relative z-10"
          >
            START MISSION
          </button>
        </motion.div>
      </div>
    );
  }

  if (showMissionBriefing && currentMission) {
    return (
      <div className="min-h-screen flex flex-col p-6 overflow-hidden border-[12px] border-black bg-[#FFFBEB] font-sans items-center justify-center relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white border-[12px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] max-w-3xl w-full p-8 md:p-12 relative flex flex-col items-center"
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '15px 15px' }} />
          
          <div className="absolute -top-6 -left-6 bg-blue-500 border-4 border-black text-white px-6 py-2 font-black text-xl md:text-2xl uppercase transform -rotate-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            MISSION BRIEFING
          </div>

          <div className="relative z-10 flex flex-col items-center text-center mt-6">
            <span className="text-xl font-bold uppercase text-red-600 tracking-widest mb-2">CHAPTER {missionIndex + 1}</span>
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter italic mb-6">
              {currentMission.title}
            </h2>
            
            <div className="bg-yellow-200 border-4 border-black p-4 mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-1">
              <span className="font-bold text-lg uppercase block mb-1">Target Tactic</span>
              <span className="font-black text-2xl uppercase">{currentMission.tactic} ({currentMission.tacticId})</span>
            </div>
            
            <p className="text-lg md:text-xl font-bold uppercase leading-relaxed max-w-2xl bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <GlossaryText text={currentMission.description} />
            </p>
          </div>

          <button 
            onClick={() => setShowMissionBriefing(false)}
            className="mt-12 bg-red-600 text-white font-black text-2xl md:text-3xl py-4 px-12 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all uppercase relative z-10 tracking-widest flex items-center gap-4"
          >
            ENGAGE <ArrowRight className="w-8 h-8" />
          </button>
        </motion.div>

        {/* Glossary Modal */}
        <AnimatePresence>
          {activeGlossaryTerm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white border-[12px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-8 max-w-lg w-full relative"
              >
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '15px 15px' }} />
                <button 
                  onClick={() => setActiveGlossaryTerm(null)}
                  className="absolute -top-6 -right-6 bg-red-500 text-white border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] transition-all z-10"
                >
                  <X className="w-8 h-8" />
                </button>
                <div className="relative z-10">
                  <div className="inline-block bg-yellow-400 border-4 border-black px-4 py-2 font-black text-2xl uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2 mb-6">
                    {activeGlossaryTerm}
                  </div>
                  <p className="text-xl font-bold uppercase leading-relaxed bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    {glossary[activeGlossaryTerm]}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (!currentScene) return null;

  return (
    <div className="min-h-screen flex flex-col p-6 overflow-hidden border-[12px] border-black bg-[#FFFBEB] font-sans">
      
      {/* Header / Progress */}
      <header className="flex justify-between items-center mb-6 border-b-8 border-black pb-4 bg-yellow-400 p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-col">
          <h1 className="text-4xl font-black uppercase tracking-tighter italic">Mission {missionIndex + 1}: {currentMission.title}</h1>
          <span className="text-sm font-bold bg-black text-white px-2 py-1 self-start mt-1 uppercase">TACTIC: {currentMission.tactic} ({currentMission.tacticId})</span>
        </div>
        <div className="mt-4 md:mt-0 flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold uppercase">XP GAINED</span>
            <div className="w-48 h-6 border-4 border-black bg-white flex">
              {courseData.missions.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-full flex-1 ${idx <= missionIndex ? 'bg-red-500' : 'bg-transparent'} ${idx < courseData.missions.length - 1 ? 'border-r-4 border-black' : ''}`}
                />
              ))}
            </div>
          </div>
          <div className="bg-black text-white p-2 flex flex-col items-center justify-center w-24">
            <span className="text-[10px] font-bold">RANK</span>
            <span className="text-xl font-black uppercase">NOVICE</span>
          </div>
        </div>
      </header>

      {/* Main Comic Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene.id}
          initial={{ opacity: 0, rotateY: -90, x: '20%', transformOrigin: 'right center' }}
          animate={{ opacity: 1, rotateY: 0, x: 0, transformOrigin: 'center center' }}
          exit={{ opacity: 0, rotateY: 90, x: '-20%', transformOrigin: 'left center' }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="flex-grow flex flex-col md:flex-row gap-6 relative"
          style={{ perspective: 1200 }}
        >
          {/* Sound Effect Overlay */}
          {currentScene.soundEffectText && (
            <motion.div 
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.6 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            >
              <div className="bg-yellow-400 text-red-600 font-black text-5xl px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-6 uppercase italic tracking-tighter">
                {currentScene.soundEffectText}
              </div>
            </motion.div>
          )}

          {/* Left Column: Character & Dialogue */}
          <div className={`flex-1 flex flex-col gap-4 border-4 border-black ${currentScene.backgroundStyle || 'bg-white'} p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative`}>
            <div className="absolute -top-4 -left-4 bg-red-600 text-white font-black px-4 py-1 border-4 border-black text-sm rotate-[-2deg] uppercase">
              {currentScene.title}
            </div>
            
            {currentScene.speaker && (
              <div className="flex flex-col gap-4 mt-6 flex-1">
                {/* Speech Bubble */}
                <div className="flex-1 flex items-start justify-start mb-4 relative mt-4">
                   <div className="w-full bg-white border-4 border-black p-4 text-sm md:text-base font-bold uppercase leading-relaxed shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
                     <GlossaryText text={currentScene.content} />
                     <div className="absolute -bottom-6 left-12 w-0 h-0 border-l-[12px] border-l-transparent border-t-[24px] border-t-black border-r-[12px] border-r-transparent"></div>
                     <div className="absolute -bottom-4 left-[52px] w-0 h-0 border-l-[8px] border-l-transparent border-t-[16px] border-t-white border-r-[8px] border-r-transparent z-10"></div>
                   </div>
                </div>
                
                {/* Character Info */}
                <div className="flex items-center gap-4 mt-auto p-4 bg-sky-200 border-4 border-black relative">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }} />
                  <div className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center text-4xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10">
                    {currentScene.speaker.avatar}
                  </div>
                  <div className="relative z-10 bg-black text-white p-2 flex flex-col">
                    <div className="font-black uppercase tracking-tight">{currentScene.speaker.name}</div>
                    <div className="text-[10px] font-bold opacity-90">{currentScene.speaker.role}</div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Action Buttons for non-quiz scenes */}
            {currentScene.type !== 'quiz' && (
               <div className="mt-4 flex justify-end relative z-10">
                <button 
                  onClick={handleNext}
                  className="border-4 border-black bg-blue-400 px-6 py-3 font-black text-sm hover:translate-y-[-2px] transition-all uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 text-white tracking-wider"
                >
                  NEXT <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Evidence or Quiz */}
          {(currentScene.logData || currentScene.type === 'quiz') && (
            <div className="flex-1 flex flex-col gap-6">
              
              {/* Evidence Log Viewer */}
              {currentScene.logData && (
                <div className="border-4 border-black bg-black p-4 h-full flex flex-col max-h-[400px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center justify-between border-b-4 border-green-500 pb-2 mb-4">
                    <div className="flex items-center gap-2 text-green-400 font-mono text-sm font-black uppercase">
                      <Terminal className="w-4 h-4" /> 
                      {currentScene.logType?.toUpperCase()} LOG EVIDENCE
                    </div>
                    <div className="text-[10px] bg-red-600 text-white px-2 py-0.5 font-bold animate-pulse">CLASSIFIED</div>
                  </div>
                  <pre className="text-green-400 font-mono text-xs md:text-sm overflow-auto whitespace-pre-wrap flex-grow leading-relaxed font-bold">
                    <SyntaxHighlightedLog text={currentScene.logData} />
                  </pre>
                </div>
              )}

              {/* Quiz Interaction */}
              {currentScene.type === 'quiz' && (
                <div className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col">
                  <div className="flex items-center gap-2 mb-4 text-red-600 font-black text-xl uppercase underline decoration-4 decoration-sky-400">
                    <AlertTriangle className="w-6 h-6" />
                    ANALYST DECISION
                  </div>
                  <p className="font-bold mb-6 text-sm uppercase">{currentScene.question}</p>
                  
                  <div className="flex flex-col gap-4">
                    {currentScene.choices?.map((choice) => (
                      <button
                        key={choice.id}
                        disabled={showFeedback}
                        onClick={() => handleChoice(choice)}
                        className={`text-left p-4 border-4 border-black font-black uppercase text-xs transition-all ${
                          showFeedback && choice.id === selectedChoice?.id
                            ? choice.isCorrect 
                              ? 'bg-green-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-y-[-2px]' 
                              : 'bg-red-500 text-white shadow-none translate-y-0 opacity-80'
                            : showFeedback && choice.isCorrect
                              ? 'bg-green-400 text-black border-dashed'
                              : 'bg-gray-100 hover:bg-yellow-200 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px]'
                        }`}
                      >
                        {choice.text}
                      </button>
                    ))}
                  </div>

                  {/* Feedback Panel */}
                  {showFeedback && selectedChoice && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-8 p-4 border-4 border-black bg-sky-100 relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <div className="absolute -top-4 -left-4 bg-black text-white px-3 py-1 font-black text-[10px] uppercase border-4 border-black">
                        SYSTEM FEEDBACK
                      </div>
                      <div className="flex items-start gap-4 mt-2">
                        {selectedChoice.isCorrect ? (
                          <div className="bg-green-400 p-2 border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
                            <CheckCircle2 className="w-6 h-6 text-black" />
                          </div>
                        ) : (
                          <div className="bg-red-500 p-2 border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
                            <XCircle className="w-6 h-6 text-white" />
                          </div>
                        )}
                        <p className="font-bold text-black text-xs leading-relaxed uppercase">
                          <GlossaryText text={selectedChoice.explanation} />
                        </p>
                      </div>
                      
                      {selectedChoice.isCorrect && (
                        <div className="mt-6 flex justify-end">
                           <button 
                            onClick={handleNext}
                            className="border-4 border-black bg-yellow-400 px-6 py-2 font-black text-xs hover:translate-y-[-2px] transition-all uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2"
                          >
                            CONTINUE <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      
                      {!selectedChoice.isCorrect && (
                         <div className="mt-6 flex justify-end">
                          <button 
                           onClick={() => setShowFeedback(false)}
                           className="border-4 border-black bg-white px-6 py-2 font-black text-xs hover:translate-y-[-2px] transition-all uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                         >
                           RETRY
                         </button>
                       </div>
                      )}
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      
      {/* Glossary Modal */}
      <AnimatePresence>
        {activeGlossaryTerm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white border-[12px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-8 max-w-lg w-full relative"
            >
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '15px 15px' }} />
              <button 
                onClick={() => setActiveGlossaryTerm(null)}
                className="absolute -top-6 -right-6 bg-red-500 text-white border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] transition-all z-10"
              >
                <X className="w-8 h-8" />
              </button>
              <div className="relative z-10">
                <div className="inline-block bg-yellow-400 border-4 border-black px-4 py-2 font-black text-2xl uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2 mb-6">
                  {activeGlossaryTerm}
                </div>
                <p className="text-xl font-bold uppercase leading-relaxed bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  {glossary[activeGlossaryTerm]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-6 flex justify-between items-center text-[10px] font-bold uppercase pb-2 relative z-10">
        <div className="flex gap-6">
          <span className="bg-black text-white px-2 py-1">DATA SOURCE: ATTACK.MITRE.ORG</span>
          <span className="bg-black text-white px-2 py-1 hidden md:block">SENSORS: EDR-77, SYS-10</span>
        </div>
        <div className="text-right bg-white border-2 border-black px-2 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          DEVELOPED BY MITRE ATT&CK SAGA LABS
        </div>
      </footer>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { BookOpen, ShieldAlert, BadgeCheck, ArrowRight, Play, CheckCircle2, XCircle, Clock, Award, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';
import { courseData } from './data/courseData';
import { ComicPanel } from './components/ComicPanel';
import { SpeechBubble } from './components/SpeechBubble';
import { UserState } from './types';

export default function App() {
  const [userState, setUserState] = useState<UserState | null>(() => {
    const saved = localStorage.getItem('euAiActState');
    if (saved) return JSON.parse(saved);
    return null;
  });

  const [inputName, setInputName] = useState('');
  const [inputRole, setInputRole] = useState('Developer');

  // Feedback state for questions
  const [feedback, setFeedback] = useState<{show: boolean, isCorrect: boolean, text: string} | null>(null);

  useEffect(() => {
    if (userState) {
      localStorage.setItem('euAiActState', JSON.stringify(userState));
    }
  }, [userState]);

  const handleStart = () => {
    if (!inputName.trim()) return;
    setUserState({
      name: inputName.trim(),
      role: inputRole,
      score: 0,
      chapterIndex: 0,
      sceneIndex: 0
    });
  };

  const currentChapter = userState ? courseData.chapters[userState.chapterIndex] : null;
  const currentScene = currentChapter ? currentChapter.scenes[userState!.sceneIndex] : null;

  const handleChoice = (isCorrect: boolean, feedbackText: string) => {
    if (isCorrect) {
      setUserState(prev => prev ? { ...prev, score: prev.score + 100 } : null);
    }
    setFeedback({
      show: true,
      isCorrect,
      text: feedbackText
    });
  };

  const nextScene = () => {
    if (!userState) return;
    setFeedback(null);
    if (userState.sceneIndex < currentChapter!.scenes.length - 1) {
      setUserState({ ...userState, sceneIndex: userState.sceneIndex + 1 });
    } else if (userState.chapterIndex < courseData.chapters.length - 1) {
      setUserState({ ...userState, chapterIndex: userState.chapterIndex + 1, sceneIndex: 0 });
    } else {
      // Finished
      setUserState({ ...userState, chapterIndex: -1 }); // special end state
    }
  };

  const handleReset = () => {
    localStorage.removeItem('euAiActState');
    setUserState(null);
    setInputName('');
  };

  const certificateRef = useRef<HTMLDivElement>(null);

  const handleDownloadCertificate = async () => {
    if (!certificateRef.current) return;
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: '#ffffff'
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Digital_Guardians_Certificate_${userState?.name.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Error generating certificate:', error);
    }
  };

  if (!userState) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#FFFBEB] bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:20px_20px]">
        <div className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-3xl w-full text-center p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 bg-red-500 text-white font-black px-4 py-1 border-b-4 border-r-4 border-black text-sm uppercase">CLASSIFIED BRIEFING</div>
          
          <div className="flex justify-center mb-8 mt-4">
            <div className="w-24 h-24 bg-[#FFE000] border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-3">
              <ShieldAlert size={48} className="text-black" />
            </div>
          </div>
          <h1 className="font-black text-4xl md:text-6xl mb-6 tracking-wide uppercase leading-tight">
            <span className="bg-black text-white px-4 py-2 inline-block skew-x-[-10deg] mb-4">DIGITAL GUARDIANS</span><br/>
            <span className="text-2xl md:text-4xl text-[#3B82F6]">EU AI Act Protocol</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 font-bold text-gray-700 leading-relaxed max-w-2xl mx-auto border-t-4 border-b-4 border-dashed border-gray-300 py-6">
            {courseData.description}
          </p>
          <div className="flex items-center justify-center space-x-4 mb-8 text-black font-black bg-gray-100 inline-flex px-6 py-2 border-2 border-black mx-auto">
            <Clock size={24} />
            <span className="uppercase">Est. Time: 45 Minutes</span>
          </div>

          <div className="max-w-md mx-auto text-left mb-8 bg-blue-50 p-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="font-black text-xl mb-4 uppercase text-blue-900 border-b-2 border-blue-900 pb-2">Agent Registration</h3>
            <div className="mb-4">
              <label className="block text-sm font-bold mb-2 uppercase">Enter Your Name</label>
              <input 
                type="text" 
                value={inputName}
                onChange={e => setInputName(e.target.value)}
                placeholder="e.g. Alex"
                className="w-full border-4 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold mb-2 uppercase">Select Role</label>
              <select 
                value={inputRole}
                onChange={e => setInputRole(e.target.value)}
                className="w-full border-4 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all bg-white"
              >
                <option value="Developer">AI Developer</option>
                <option value="Compliance Officer">Compliance Officer</option>
                <option value="Policy Maker">Policy Maker</option>
                <option value="Citizen">Concerned Citizen</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleStart}
            disabled={!inputName.trim()}
            className="disabled:opacity-50 disabled:cursor-not-allowed bg-[#22C55E] border-4 border-black text-white font-black text-2xl md:text-3xl py-4 px-8 md:px-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-x-2 active:translate-y-2 active:shadow-none transition-all flex items-center justify-center mx-auto space-x-4"
          >
            <span>START MISSION</span>
            <Play size={32} fill="currentColor" />
          </button>
        </div>
      </div>
    );
  }

  if (userState.chapterIndex === -1) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#FFFBEB] bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:20px_20px]">
        <div ref={certificateRef} className="bg-[#FFFFFF] border-4 border-[#000000] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-3xl w-full text-center p-8 md:p-12 relative">
          
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FACC15] rounded-full border-4 border-[#000000] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center rotate-12">
             <Award size={48} color="#000000" />
          </div>

          <h1 className="font-black text-5xl md:text-6xl text-[#000000] mb-2 uppercase">Certificate of</h1>
          <h1 className="font-black text-4xl md:text-5xl text-[#3B82F6] mb-8 uppercase tracking-widest">Compliance</h1>
          
          <div className="border-t-4 border-b-4 border-[#000000] py-8 mb-8 bg-[#F9FAFB]">
            <p className="text-xl font-bold text-[#6B7280] uppercase mb-2">This certifies that</p>
            <p className="font-black text-4xl text-[#000000] uppercase tracking-wide mb-4">{userState.name}</p>
            <p className="text-lg font-bold text-[#4B5563] mb-2">Acting as <span className="text-[#3B82F6] uppercase">{userState.role}</span></p>
            <p className="text-xl font-bold text-[#1F2937] leading-relaxed max-w-lg mx-auto mt-4">
              Has successfully mastered the intricacies of the EU AI Act. You are now cleared to build and deploy compliant, human-centric AI systems across the European Union.
            </p>
          </div>

          <div className="bg-[#FFE000] border-4 border-[#000000] w-full max-w-sm mx-auto px-8 py-6 mb-16 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-2 relative flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <p className="text-xl font-black uppercase text-[#000000] tracking-widest leading-none mt-1">Final Score</p>
              <p className="text-5xl font-black text-[#000000] leading-none">{userState.score}</p>
            </div>
            
            <div className="self-end relative w-48">
              <div className="border-b-[3px] border-[#000000] w-full mb-2"></div>
              <p className="text-[10px] font-black uppercase text-[#000000] tracking-widest text-right">Authorized Signature</p>
              
              <div 
                className="absolute -top-12 -right-4 text-7xl text-[#1e3a8a] opacity-90 mix-blend-multiply pointer-events-none whitespace-nowrap" 
                style={{ 
                  fontFamily: "'Dancing Script', cursive", 
                  transform: 'rotate(-10deg)',
                  textShadow: '1px 1px 0px rgba(255,255,255,0.4)'
                }}
              >
                GRCHUB
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6" data-html2canvas-ignore>
            <button 
              onClick={handleDownloadCertificate}
              className="bg-[#A855F7] border-4 border-[#000000] text-[#FFFFFF] font-black text-xl py-3 px-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center space-x-2"
            >
              <Download size={24} color="#FFFFFF" />
              <span>DOWNLOAD CERTIFICATE</span>
            </button>

            <button 
              onClick={handleReset}
              className="bg-[#3B82F6] border-4 border-[#000000] text-[#FFFFFF] font-black text-xl py-3 px-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all inline-block"
            >
              RESTART SIMULATION
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPercentage = ((userState.chapterIndex * 10 + userState.sceneIndex) / (courseData.chapters.length * 10)) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBEB]">
      {/* Header / Progress bar */}
      <header className="bg-[#FFE000] border-b-4 border-black p-4 flex justify-between items-center z-10 relative">
        <div className="flex items-center space-x-4">
          <div className="bg-black text-white px-3 py-1 font-black text-xl md:text-2xl skew-x-[-10deg] whitespace-nowrap">DIGITAL GUARDIANS</div>
          <div className="font-bold text-sm md:text-lg italic hidden sm:block uppercase">{currentChapter?.title}</div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="text-right hidden md:block">
            <div className="text-xs font-black uppercase tracking-widest text-black">Simulation Progress</div>
            <div className="w-48 h-4 bg-white border-2 border-black relative mt-1">
              <div className="absolute top-0 left-0 h-full bg-[#3B82F6] border-r-2 border-black transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs font-black uppercase mb-1 hidden sm:block text-black">Agent {userState.name}</div>
            <div className="bg-black text-white p-2 border-2 border-white shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] font-mono text-sm font-bold whitespace-nowrap">
              SCORE: {userState.score}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:20px_20px] flex justify-center items-start">
        <div className="max-w-4xl w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${userState.chapterIndex}-${userState.sceneIndex}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <ComicPanel className="min-h-[400px] flex flex-col justify-between">
              <div>
                {currentScene?.title && (
                  <div className="flex justify-between items-start mb-6 border-b-4 border-black pb-4">
                    <span className="bg-black text-white font-black px-4 py-1 text-xl uppercase">{currentScene.title}</span>
                    <span className="font-mono text-sm font-bold text-gray-600 bg-gray-100 px-2 py-1 border-2 border-black hidden sm:inline-block">REF: {currentScene.id.toUpperCase()}</span>
                  </div>
                )}
                
                {currentScene?.character ? (
                  <SpeechBubble character={currentScene.character}>
                    {currentScene.content.map((p, i) => (
                      <p key={i} className="mb-3 last:mb-0">{p}</p>
                    ))}
                  </SpeechBubble>
                ) : (
                  <div className="text-xl font-bold leading-relaxed mb-6 space-y-4 text-black bg-white border-l-8 border-[#3B82F6] pl-6 py-2">
                    {currentScene?.content.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                )}

                {currentScene?.articleReference && (
                  <div className="inline-block mt-4 bg-[#FFE000] border-2 border-black font-black px-3 py-1 text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] uppercase">
                    LEGAL DIRECTIVE: {currentScene.articleReference}
                  </div>
                )}
              </div>

              {/* Interaction Area */}
              <div className="mt-12 pt-8 border-t-4 border-dashed border-slate-200 relative">
                
                {currentScene?.question && !feedback && (
                  <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mt-8">
                    <h3 className="font-black text-2xl mb-4 uppercase bg-[#FFE000] inline-block px-2 border-2 border-black skew-x-[-5deg]">DECISION REQUIRED</h3>
                    <p className="text-xl font-bold mb-6 italic border-l-8 border-[#3B82F6] pl-4">{currentScene.question}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentScene.choices?.map((choice, idx) => (
                        <button
                          key={choice.id}
                          onClick={() => handleChoice(choice.isCorrect, choice.feedback)}
                          className="group relative bg-white border-4 border-black p-4 text-left hover:bg-yellow-100 transition-colors duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none"
                        >
                          <div className="font-black text-sm mb-1">OPTION {idx + 1}</div>
                          <div className="font-bold text-md leading-tight">{choice.text}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {feedback && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className={`border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative ${
                      feedback.isCorrect ? 'bg-green-100' : 'bg-red-100'
                    }`}
                  >
                    {/* Floating POW/BAM effect */}
                    <motion.div 
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 12 }}
                      transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      className={`absolute -top-12 -right-6 font-black text-5xl md:text-6xl border-4 border-black px-4 py-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
                        feedback.isCorrect ? 'bg-yellow-400 text-black text-yellow-500' : 'bg-red-500 text-white'
                      }`}
                    >
                      {feedback.isCorrect ? 'BAM!' : 'ZAP!'}
                    </motion.div>

                    <div className="flex items-center space-x-4 mb-4">
                      {feedback.isCorrect ? (
                        <CheckCircle2 size={48} className="text-green-600 flex-shrink-0" />
                      ) : (
                        <XCircle size={48} className="text-red-600 flex-shrink-0" />
                      )}
                      <h3 className={`font-black text-2xl md:text-3xl uppercase tracking-wider ${
                        feedback.isCorrect ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {feedback.isCorrect ? 'MISSION SUCCESS' : 'SYSTEM ALERT'}
                      </h3>
                    </div>
                    <p className="text-lg font-bold leading-relaxed mb-8 bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      {feedback.text}
                    </p>
                    <button 
                      onClick={nextScene}
                      className="bg-[#22C55E] border-4 border-black text-white font-black px-8 py-3 text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center space-x-2 w-full"
                    >
                      <span>CONTINUE MISSION</span>
                      <ArrowRight size={24} />
                    </button>
                  </motion.div>
                )}

                {!currentScene?.question && !feedback && (
                  <div className="flex justify-end mt-8">
                    <button 
                      onClick={nextScene}
                      className="bg-[#3B82F6] border-4 border-black text-white font-black px-8 py-3 text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center space-x-2"
                    >
                      <span>PROCEED</span>
                      <ArrowRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            </ComicPanel>
          </motion.div>
        </AnimatePresence>
        </div>
      </main>
      
      <footer className="bg-black text-white p-3 text-center text-xs font-mono tracking-widest uppercase z-10 relative flex justify-between px-6">
        <span>© 2026 DIGITAL GUARDIANS TRAINING PROGRAM</span>
        <button onClick={handleReset} className="hover:text-red-400 transition-colors flex items-center space-x-1">
          <XCircle size={14} /> <span>Abort Mission</span>
        </button>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Scene, SimulationState, SceneImpact } from './types';
import { NIS2_SCENES } from './data/nis2Data';
import { NIS2_HANDBOOK } from './data/handbook';
import { ShieldAlert, FileWarning, Users, ShieldCheck, Siren, Landmark, CheckCircle2, XCircle, ArrowRight, Play, RotateCcw, Activity, Banknote, Shield, BookOpen, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ICON_MAP: Record<string, React.ReactNode> = {
  ShieldAlert: <ShieldAlert className="w-12 h-12 text-comic-blue animate-float" />,
  FileWarning: <FileWarning className="w-12 h-12 text-comic-yellow animate-float" />,
  Users: <Users className="w-12 h-12 text-comic-cyan animate-float" />,
  ShieldCheck: <ShieldCheck className="w-12 h-12 text-green-500 animate-float" />,
  Siren: <Siren className="w-12 h-12 text-comic-red animate-pulse animate-float" />,
  Landmark: <Landmark className="w-12 h-12 text-gray-700 animate-float" />,
  Banknote: <Banknote className="w-12 h-12 text-green-600 animate-float" />,
  Activity: <Activity className="w-12 h-12 text-blue-600 animate-float" />,
};

const INITIAL_STATE: SimulationState = {
  currentSceneId: 'start',
  score: 0,
  history: [],
  maxScore: Object.values(NIS2_SCENES).filter(s => s.type === 'quiz').length,
  budget: 100,
  reputation: 100,
  compliance: 10,
  completedPhases: [],
};

export default function App() {
  const [state, setState] = useState<SimulationState>(() => {
    const saved = localStorage.getItem('nis2_sim_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_STATE;
      }
    }
    return INITIAL_STATE;
  });

  const [feedback, setFeedback] = useState<{ text: string; isCorrect: boolean; impact?: SceneImpact } | null>(null);
  const [isHandbookOpen, setIsHandbookOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('nis2_sim_state', JSON.stringify(state));
  }, [state]);

  const scene = NIS2_SCENES[state.currentSceneId];

  const handleNext = (nextId?: string, phaseId?: string) => {
    if (nextId && NIS2_SCENES[nextId]) {
      setState(prev => {
        const newPhases = phaseId && !prev.completedPhases.includes(phaseId) 
          ? [...prev.completedPhases, phaseId] 
          : prev.completedPhases;
        
        return {
          ...prev,
          currentSceneId: nextId,
          history: [...prev.history, prev.currentSceneId],
          completedPhases: newPhases,
        };
      });
      setFeedback(null);
    }
  };

  const applyImpact = (impact?: SceneImpact) => {
    if (!impact) return;
    setState(prev => ({
      ...prev,
      budget: Math.max(0, Math.min(100, prev.budget + (impact.budget || 0))),
      reputation: Math.max(0, Math.min(100, prev.reputation + (impact.reputation || 0))),
      compliance: Math.max(0, Math.min(100, prev.compliance + (impact.compliance || 0))),
    }));
  };

  const handleQuizAnswer = (isCorrect: boolean = false, feedbackText: string, nextId: string, impact?: SceneImpact) => {
    setFeedback({ text: feedbackText, isCorrect, impact });
    if (isCorrect) {
      setState(prev => ({ ...prev, score: prev.score + 1 }));
    }
    applyImpact(impact);
    // We delay the transition to show feedback
    setTimeout(() => {
      handleNext(nextId);
    }, 3000);
  };

  const handleDecision = (feedbackText: string, nextId: string, impact?: SceneImpact) => {
    setFeedback({ text: feedbackText, isCorrect: true, impact }); // Treat decisions as "correct" visually but just as a transition
    applyImpact(impact);
    setTimeout(() => {
      handleNext(nextId);
    }, 3000);
  };

  const restart = () => {
    setState({
      ...INITIAL_STATE,
      maxScore: Object.values(NIS2_SCENES).filter(s => s.type === 'quiz').length,
    });
    setFeedback(null);
  };

  if (!scene) return <div className="p-8 text-center font-title text-2xl">Error: Scene not found!</div>;

  const bgClass = scene.backgroundClass || 'bg-white';

  const renderImpactChanges = (impact?: SceneImpact) => {
    if (!impact) return null;
    return (
      <div className="flex gap-4 mt-4 justify-center">
        {impact.budget !== undefined && impact.budget !== 0 && (
          <div className={`font-bold flex items-center gap-1 ${impact.budget > 0 ? 'text-green-600' : 'text-red-600'}`}>
            <Banknote size={24} /> {impact.budget > 0 ? '+' : ''}{impact.budget} Budget
          </div>
        )}
        {impact.reputation !== undefined && impact.reputation !== 0 && (
          <div className={`font-bold flex items-center gap-1 ${impact.reputation > 0 ? 'text-green-600' : 'text-red-600'}`}>
            <Activity size={24} /> {impact.reputation > 0 ? '+' : ''}{impact.reputation} Rep
          </div>
        )}
        {impact.compliance !== undefined && impact.compliance !== 0 && (
          <div className={`font-bold flex items-center gap-1 ${impact.compliance > 0 ? 'text-green-600' : 'text-red-600'}`}>
            <Shield size={24} /> {impact.compliance > 0 ? '+' : ''}{impact.compliance} Comp
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen comic-bg flex flex-col items-center justify-center p-4 md:p-8">
      
      {/* Header / Progress */}
      {scene.type !== 'title' && (
        <div className="w-full max-w-4xl mb-6 flex flex-col md:flex-row justify-between items-center bg-white comic-border p-3 gap-4">
          <div className="font-title text-xl uppercase tracking-wider flex items-center gap-2">
            <Shield className="text-comic-blue" /> NIS2 Protocol
          </div>
          <div className="flex flex-col gap-2 font-title text-sm w-full md:w-1/2">
             <div className="flex items-center gap-2" title="Budget">
               <Banknote size={16} className="text-green-700 w-6" /> 
               <div className="flex-1 bg-gray-200 h-4 border-2 border-black rounded-full overflow-hidden">
                 <div className="bg-green-500 h-full transition-all duration-500" style={{ width: `${state.budget}%` }} />
               </div>
               <span className="w-12 text-right">{state.budget}%</span>
             </div>
             <div className="flex items-center gap-2" title="Reputation">
               <Activity size={16} className="text-blue-700 w-6" /> 
               <div className="flex-1 bg-gray-200 h-4 border-2 border-black rounded-full overflow-hidden">
                 <div className="bg-blue-500 h-full transition-all duration-500" style={{ width: `${state.reputation}%` }} />
               </div>
               <span className="w-12 text-right">{state.reputation}%</span>
             </div>
             <div className="flex items-center gap-2" title="Compliance">
               <ShieldCheck size={16} className="text-purple-700 w-6" /> 
               <div className="flex-1 bg-gray-200 h-4 border-2 border-black rounded-full overflow-hidden">
                 <div className="bg-purple-500 h-full transition-all duration-500" style={{ width: `${state.compliance}%` }} />
               </div>
               <span className="w-12 text-right">{state.compliance}%</span>
             </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="font-title text-2xl text-comic-blue">
              Score: {state.score} / {state.maxScore}
            </div>
            <button 
              onClick={() => setIsHandbookOpen(true)}
              className="bg-comic-yellow comic-border p-2 comic-button flex items-center gap-2 text-sm font-title uppercase"
            >
              <BookOpen size={16} /> Handbook
            </button>
          </div>
        </div>
      )}

      {/* Main Panel */}
      <div className={`w-full max-w-4xl comic-panel p-6 md:p-10 ${bgClass} relative flex flex-col min-h-[60vh] transition-colors duration-500 overflow-hidden`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col h-full w-full"
          >
            {/* Title Scene */}
            {scene.type === 'title' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-comic-cyan rounded-full mix-blend-multiply opacity-50 blur-xl animate-pulse-slow"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-comic-yellow rounded-full mix-blend-multiply opacity-50 blur-xl animate-float"></div>
                <h1 className="text-6xl md:text-8xl font-title text-white comic-action-text relative z-10" style={{ color: '#fde047' }}>
                  {scene.title}
                </h1>
                <p className="text-xl md:text-2xl font-bold max-w-2xl bg-white comic-panel p-6 relative z-10">
                  {scene.content}
                </p>
                {scene.id === 'end' && (
                  <div className="mt-8 bg-white comic-panel p-6 text-2xl font-title relative z-10 w-full max-w-2xl">
                    Final Assessment:<br/>
                    Score: {state.score} / {state.maxScore}<br/>
                    Compliance: {state.compliance}%<br/>
                    Reputation: {state.reputation}%<br/>
                    Budget: {state.budget}%<br/><br/>
                    
                    {state.compliance >= 90 ? (
                       <span className="text-green-600">Excellent! You are fully compliant. The auditors are satisfied, and your systems are secure.</span>
                    ) : state.compliance >= 70 ? (
                       <span className="text-yellow-600">Borderline. The auditors found some gaps. You received binding instructions to remediate.</span>
                    ) : (
                       <span className="text-red-600">Failure. The auditors found critical gaps. Fines are imminent and you might be held personally liable!</span>
                    )}
                    
                    <div className="mt-4 text-xl">
                      {state.budget < 20 && <p className="text-red-500">You massively overspent. The CFO is furious.</p>}
                      {state.reputation < 30 && <p className="text-red-500">Public trust in VoltNet is destroyed following the incident handling.</p>}
                    </div>
                  </div>
                )}
                <button 
                  onClick={() => scene.id === 'end' ? restart() : handleNext(scene.nextSceneId)}
                  className="mt-8 bg-comic-yellow comic-border px-12 py-4 text-3xl font-title uppercase comic-button flex items-center gap-3"
                >
                  {scene.id === 'end' ? <><RotateCcw /> Restart Simulation</> : <><Play fill="currentColor" /> Begin</>}
                </button>
              </div>
            )}

            {/* Dashboard Scene */}
            {scene.type === 'dashboard' && (
               <div className="flex-1 flex flex-col space-y-6">
                 <h2 className="text-4xl md:text-5xl font-title mb-4 bg-white inline-block px-4 py-2 border-b-4 border-black self-start relative shadow-[4px_4px_0px_#000]">
                   {scene.title}
                 </h2>
                 <div className="text-xl md:text-2xl leading-relaxed font-bold bg-white p-6 comic-panel">
                   {scene.content}
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                  {scene.options?.map((option) => {
                    const isAudit = option.id === 'btn_audit';
                    const isCompleted = option.phaseId && state.completedPhases.includes(option.phaseId);
                    const isAuditLocked = isAudit && state.completedPhases.length < 10;

                    return (
                      <button
                        key={option.id}
                        disabled={isAuditLocked}
                        onClick={() => handleNext(option.nextSceneId, option.phaseId)}
                        className={`comic-border p-4 text-center text-xl md:text-2xl font-title transition-all comic-button flex flex-col items-center justify-center gap-2 min-h-[120px] relative overflow-hidden group
                          ${isCompleted ? 'bg-green-300' : isAudit ? (isAuditLocked ? 'bg-gray-300 opacity-50 cursor-not-allowed' : 'bg-comic-red text-white') : 'bg-comic-yellow hover:bg-yellow-300'}
                        `}
                      >
                        {/* Decorative background stripe */}
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                        
                        <div className="flex items-center gap-2 relative z-10">
                          {isCompleted && <CheckCircle2 className="text-green-700 w-8 h-8" />}
                          {option.text}
                        </div>
                        {isAuditLocked && (
                          <span className="text-xs md:text-sm font-sans mt-2 bg-black text-white px-2 py-1 rounded relative z-10">Complete all 10 phases first</span>
                        )}
                      </button>
                    );
                  })}
                </div>
               </div>
            )}

            {/* Info Scene */}
            {scene.type === 'info' && (
              <div className="flex-1 flex flex-col space-y-6">
                <h2 className="text-4xl md:text-5xl font-title mb-4 bg-white inline-block px-4 py-2 border-b-4 border-black self-start shadow-[4px_4px_0px_#000]">
                  {scene.title}
                </h2>
                <div className="text-xl md:text-2xl leading-relaxed font-bold bg-white p-6 comic-panel">
                  {scene.content.split('\n').map((line, i) => (
                    <p key={i} className="mb-2">{line}</p>
                  ))}
                </div>
                <div className="mt-auto flex justify-end">
                  <button 
                    onClick={() => handleNext(scene.nextSceneId)}
                    className="bg-white comic-border px-8 py-3 text-2xl font-title comic-button flex items-center gap-2"
                  >
                    Continue <ArrowRight strokeWidth={3} />
                  </button>
                </div>
              </div>
            )}

            {/* Dialogue Scene */}
            {scene.type === 'dialogue' && (
              <div className="flex-1 flex flex-col space-y-8 relative">
                <div className="flex items-start gap-4 md:gap-6">
                  {scene.icon && (
                    <div className="bg-white comic-border p-2 md:p-4 rounded-full flex-shrink-0 z-10 relative">
                      {ICON_MAP[scene.icon]}
                    </div>
                  )}
                  <div className="flex-1 relative z-20">
                    <div className="font-title text-xl md:text-2xl mb-2 ml-4 bg-black text-white inline-block px-3 py-1 rounded">
                      {scene.speaker}
                    </div>
                    <div className="bg-white comic-border p-6 md:p-8 text-xl md:text-2xl font-bold speech-bubble relative">
                      {scene.content}
                    </div>
                  </div>
                </div>
                <div className="mt-auto flex justify-end">
                  <button 
                    onClick={() => handleNext(scene.nextSceneId)}
                    className="bg-comic-yellow comic-border px-8 py-3 text-2xl font-title comic-button flex items-center gap-2"
                  >
                    Next <ArrowRight strokeWidth={3} />
                  </button>
                </div>
              </div>
            )}

            {/* Quiz & Decision Scene */}
            {(scene.type === 'quiz' || scene.type === 'decision') && (
              <div className={`flex-1 flex flex-col space-y-8 relative ${scene.isBoss ? 'animate-pulse-slow ring-8 ring-red-500 bg-red-50 p-4 rounded-xl' : ''}`}>
                 {scene.isBoss && (
                   <div className="bg-red-600 text-white font-title text-2xl uppercase p-2 text-center tracking-widest shadow-[4px_4px_0px_#000] border-4 border-black mb-4 animate-bounce">
                     ⚠️ BOSS FIGHT ⚠️
                   </div>
                 )}
                 <h2 className={`text-3xl md:text-4xl font-title comic-border px-4 py-2 inline-block self-start shadow-[4px_4px_0px_#000] ${scene.type === 'decision' ? 'bg-comic-yellow' : 'bg-comic-cyan'} ${scene.isBoss ? 'text-red-700 bg-black' : ''}`}>
                  {scene.title}
                </h2>
                
                {scene.speaker && (
                  <div className="font-title text-xl mb-[-1rem] bg-black text-white inline-block px-3 py-1 ml-4 rounded z-10 relative">
                    {scene.speaker}
                  </div>
                )}
                
                <div className="bg-white comic-border p-6 md:p-8 text-xl md:text-2xl font-bold speech-bubble relative z-0">
                  {scene.content}
                </div>

                <div className="grid grid-cols-1 gap-4 mt-8">
                  {scene.options?.map((option, index) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        if (!feedback) {
                          if (scene.type === 'quiz') {
                            handleQuizAnswer(option.isCorrect, option.feedback, option.nextSceneId, option.impact);
                          } else {
                            handleDecision(option.feedback, option.nextSceneId, option.impact);
                          }
                        }
                      }}
                      disabled={!!feedback}
                      className={`comic-border p-4 text-left text-lg md:text-xl font-bold bg-white transition-all
                        ${!feedback ? 'hover:bg-comic-blue hover:text-white comic-button cursor-pointer' : 'opacity-90 cursor-default'}
                        group
                      `}
                    >
                      <span className="font-title text-3xl mr-4 text-comic-red group-hover:text-comic-yellow transition-colors">{String.fromCharCode(65 + index)}.</span>
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Feedback Overlay - Keep outside AnimatePresence so it can overlay instantly without triggering a scene transition */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-0 flex flex-col items-center justify-center p-8 z-20 
                ${scene.type === 'decision' ? 'bg-yellow-100/95' : feedback.isCorrect ? 'bg-green-100/95' : 'bg-red-100/95'} comic-border m-4`}
            >
              <motion.div 
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.6, duration: 0.6 }}
                className="flex flex-col items-center"
              >
                {scene.type === 'quiz' && (
                   feedback.isCorrect ? (
                    <CheckCircle2 className="w-32 h-32 text-green-500 mb-6" />
                  ) : (
                    <XCircle className="w-32 h-32 text-red-500 mb-6" />
                  )
                )}
                {scene.type === 'decision' && (
                  <Activity className="w-32 h-32 text-comic-blue mb-6" />
                )}
                
                {/* Comic Action Word */}
                <h3 className="font-title text-6xl md:text-8xl mb-6 text-center text-white comic-action-text tracking-widest">
                  {scene.type === 'decision' ? 'DECISION MADE!' : feedback.isCorrect ? 'BOOM!' : 'ZAP!'}
                </h3>
              </motion.div>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-center bg-white comic-panel p-6 w-full max-w-2xl"
              >
                {feedback.text}
                {renderImpactChanges(feedback.impact)}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Handbook Modal */}
      <AnimatePresence>
        {isHandbookOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="bg-white comic-border w-full max-w-4xl max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center p-4 border-b-4 border-black bg-comic-yellow">
                <h2 className="font-title text-3xl flex items-center gap-2"><BookOpen /> NIS2 Handbook</h2>
                <button onClick={() => setIsHandbookOpen(false)} className="comic-button bg-white p-2 comic-border rounded-full hover:bg-red-100">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-6">
                {NIS2_HANDBOOK.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 comic-border p-4">
                    <h3 className="font-title text-2xl text-comic-blue mb-2">{item.article}</h3>
                    <p className="font-bold text-lg leading-relaxed whitespace-pre-wrap">{item.content}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

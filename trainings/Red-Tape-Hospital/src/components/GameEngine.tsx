import { useState, useEffect } from 'react';
import { Metrics, ScenarioData, ScenarioNode, Achievement } from '../types';
import { Dashboard } from './Dashboard';
import { DocumentViewer } from './DocumentViewer';
import { AuditReport } from './AuditReport';
import { motion, AnimatePresence } from 'motion/react';
import { FileTerminal, AlertTriangle, ShieldAlert, CheckCircle, Activity, TrendingDown, Banknote, PhoneCall, Zap, Flame } from 'lucide-react';
import { playSound } from '../utils/audio';
import { unlockAchievement, saveHighScore } from '../utils/storage';
import { ACHIEVEMENTS } from '../data/achievements';
import { AchievementToast } from './AchievementToast';

interface GameEngineProps {
  scenarioData: ScenarioData;
}

const INITIAL_METRICS: Metrics = {
  compliance: 50,
  budget: 100000,
  morale: 100,
};

export function GameEngine({ scenarioData }: GameEngineProps) {
  const [metrics, setMetrics] = useState<Metrics>(INITIAL_METRICS);
  const [currentNodeId, setCurrentNodeId] = useState<string>(scenarioData.start_node_id);
  const [history, setHistory] = useState<string[]>([scenarioData.start_node_id]);
  const [recentAchievement, setRecentAchievement] = useState<Achievement | null>(null);
  const [consultsRemaining, setConsultsRemaining] = useState(2);
  const [showEffects, setShowEffects] = useState(false);

  const currentNode: ScenarioNode = scenarioData.nodes[currentNodeId];

  const isCriticalState = metrics.compliance < 20 || metrics.budget < 20000 || metrics.morale < 20;

  useEffect(() => {
    if (ACHIEVEMENTS.find(a => a.id === currentNodeId)) {
      if (unlockAchievement(currentNodeId)) {
        playSound('success');
        setRecentAchievement(ACHIEVEMENTS.find(a => a.id === currentNodeId) || null);
        setTimeout(() => setRecentAchievement(null), 5000);
      }
    }
    
    if (currentNodeId.startsWith('ending_')) {
      saveHighScore(metrics.compliance);
    }
  }, [currentNodeId, metrics]);

  if (!currentNode) {
    return <div className="text-black bg-yellow-300 p-8 font-heading text-2xl border-4 border-black">EVIDENCE FILE {currentNodeId} CORRUPTED!</div>;
  }

  const handleAction = (action: typeof currentNode.actions[0]) => {
    if (action.next_node_id === scenarioData.start_node_id) {
      playSound('alert');
      setMetrics(INITIAL_METRICS);
      setCurrentNodeId(scenarioData.start_node_id);
      setHistory([scenarioData.start_node_id]);
      setConsultsRemaining(2);
      setShowEffects(false);
      return;
    }

    setShowEffects(false);

    const hasNegativeEffect = (action.effects.budget && action.effects.budget < 0) || (action.effects.morale && action.effects.morale < 0);
    const isCritical = action.text.toLowerCase().includes('ignore') || action.text.toLowerCase().includes('suppress');
    
    if (isCritical) {
      playSound('error');
    } else if (!hasNegativeEffect && action.effects.compliance && action.effects.compliance > 0) {
      playSound('success');
    } else {
      playSound('click');
    }

    setMetrics(prev => ({
      compliance: prev.compliance + (action.effects.compliance || 0),
      budget: prev.budget + (action.effects.budget || 0),
      morale: prev.morale + (action.effects.morale || 0),
    }));

    setCurrentNodeId(action.next_node_id);
    setHistory(prev => [...prev, action.next_node_id]);
  };

  return (
    <div className="h-screen bg-[#FFF9E6] text-black flex flex-col overflow-hidden font-comic selection:bg-[#FF007A]/30 halftone-bg">
      <Dashboard metrics={metrics} />
      
      {/* Red Tape Critical Alert Flash */}
      <div className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-1000 ${isCriticalState ? 'opacity-100 shadow-[inset_0_0_150px_rgba(255,0,122,0.4)] animate-[pulse_1.5s_ease-in-out_infinite] border-8 border-[#FF007A]' : 'opacity-0'}`} />
      
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden p-3 sm:p-4 gap-4">
        
        {/* Left Comic Panel: Scenario & Choices */}
        <div className="w-full lg:w-[480px] xl:w-[540px] bg-white border-4 border-black p-5 lg:p-6 flex flex-col gap-5 comic-shadow-lg overflow-y-auto shrink-0 relative rounded-2xl">
          
          {/* Comic Sticker Header Tag */}
          <div className="absolute -top-3 left-6 bg-[#FFDE59] border-2 border-black px-3 py-0.5 rounded shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 z-10">
            <Zap className="w-3.5 h-3.5 fill-black" />
            <span className="font-heading text-xs tracking-widest text-black uppercase">PANEL #{history.length} • NODE: {currentNode.id}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={currentNodeId}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-5 h-full pt-2"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading text-black leading-tight uppercase tracking-wide drop-shadow-[1px_1px_0px_#FFDE59]">
                  {currentNode.title}
                </h2>
              </div>

              {/* Speech / Story Box */}
              <div className="bg-[#FFF9E6] border-3 border-black p-4 rounded-xl comic-shadow-sm relative">
                <div className="text-slate-900 leading-relaxed text-sm sm:text-base font-comic font-bold">
                  "{currentNode.situation}"
                </div>
              </div>

              {/* Recommended Action Choices */}
              <div className="mt-auto space-y-3 pt-2">
                <div className="flex items-center justify-between border-b-2 border-black pb-1.5">
                  <div className="text-xs font-heading tracking-widest text-black uppercase flex items-center gap-1">
                    <Flame className="w-4 h-4 text-[#FF007A] fill-[#FF007A]" /> YOUR DECISION:
                  </div>
                  {currentNodeId !== 'start' && !currentNodeId.startsWith('ending_') && consultsRemaining > 0 && !showEffects && (
                    <button 
                      onClick={() => { setConsultsRemaining(p => p - 1); setShowEffects(true); playSound('click'); }}
                      className="text-xs font-heading bg-[#00F0FF] hover:bg-[#00D8E6] text-black px-2.5 py-1 rounded border-2 border-black comic-shadow-sm flex items-center gap-1 transition-all active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      CONSULT LEGAL ({consultsRemaining})
                    </button>
                  )}
                </div>

                {currentNode.actions.filter(action => {
                  if (!action.required_conditions) return true;
                  return action.required_conditions.every(cond => {
                    const val = metrics[cond.metric];
                    switch (cond.operator) {
                      case 'gt': return val > cond.value;
                      case 'lt': return val < cond.value;
                      case 'gte': return val >= cond.value;
                      case 'lte': return val <= cond.value;
                      default: return true;
                    }
                  });
                }).map((action, idx) => {
                  const hasNegativeEffect = (action.effects.budget && action.effects.budget < 0) || (action.effects.morale && action.effects.morale < 0);
                  const isCritical = action.text.toLowerCase().includes('ignore') || action.text.toLowerCase().includes('suppress');
                  
                  return (
                  <motion.button
                    whileHover={{ scale: 1.01, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    key={idx}
                    onClick={() => handleAction(action)}
                    className={`w-full text-left p-3.5 rounded-xl border-3 border-black comic-shadow-sm transition-all flex justify-between items-center group ${
                      isCritical ? 'bg-[#FFE6EC] hover:bg-[#FF007A] hover:text-white' : 
                      hasNegativeEffect ? 'bg-[#FFF2C2] hover:bg-[#FFDE59]' : 
                      'bg-[#E6FFFA] hover:bg-[#00FF66]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg border-2 border-black flex items-center justify-center shrink-0 text-black font-heading text-lg ${
                        isCritical ? 'bg-[#FF007A] text-white' : hasNegativeEffect ? 'bg-[#FFDE59]' : 'bg-[#00FF66]'
                      }`}>
                         {idx + 1}
                      </div>
                      <span className="text-sm sm:text-base font-bold font-comic text-black pr-2 leading-tight">
                        {action.text}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {showEffects && (
                        <div className="flex gap-1 font-mono text-xs font-extrabold bg-white px-1.5 py-0.5 border-2 border-black rounded">
                          {action.effects.compliance && <span className={action.effects.compliance > 0 ? 'text-emerald-700' : 'text-rose-700'}>C:{action.effects.compliance > 0 ? '+' : ''}{action.effects.compliance}</span>}
                          {action.effects.budget && <span className={action.effects.budget > 0 ? 'text-emerald-700' : 'text-amber-700'}>B:{action.effects.budget > 0 ? '+' : ''}{action.effects.budget}</span>}
                          {action.effects.morale && <span className={action.effects.morale > 0 ? 'text-emerald-700' : 'text-rose-700'}>M:{action.effects.morale > 0 ? '+' : ''}{action.effects.morale}</span>}
                        </div>
                      )}

                      {isCritical ? (
                         <span className="text-[10px] font-heading text-white bg-[#FF007A] border-2 border-black uppercase tracking-wider px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">
                            DANGER!
                         </span>
                      ) : hasNegativeEffect ? (
                         <span className="text-[10px] font-heading text-black bg-[#FFDE59] border-2 border-black uppercase tracking-wider px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">
                            COSTLY
                         </span>
                      ) : (
                         <span className="text-[10px] font-heading text-black bg-[#00FF66] border-2 border-black uppercase tracking-wider px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">
                            SAFE
                         </span>
                      )}
                    </div>
                  </motion.button>
                )})}
              </div>

              {currentNode.id.startsWith('ending_') && (
                <AuditReport history={history} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Comic Panel: Document / Evidence File */}
        <div className="flex-1 bg-white border-4 border-black p-5 lg:p-6 flex flex-col comic-shadow-lg overflow-y-auto rounded-2xl relative">
          
          <div className="absolute -top-3 left-6 bg-[#00F0FF] border-2 border-black px-3 py-0.5 rounded shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 z-10">
            <FileTerminal className="w-3.5 h-3.5" />
            <span className="font-heading text-xs tracking-widest text-black uppercase">EVIDENCE FILE EXHIBIT</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`evidence-${currentNodeId}`}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="h-full flex flex-col pt-2"
            >
              {currentNode.evidence ? (
                <>
                  <DocumentViewer evidence={currentNode.evidence} />
                  
                  {/* Comic Folder Tabs */}
                  <div className="mt-4 flex gap-2 overflow-x-auto shrink-0 pb-1">
                    <div className="px-3 py-1.5 bg-[#FFDE59] text-black text-xs font-heading rounded-lg border-2 border-black flex items-center gap-1.5 comic-shadow-sm cursor-default">
                      <FileTerminal className="w-4 h-4" />
                      {currentNode.evidence.type === 'email' ? 'INCIDENT_REPORT.EML' : currentNode.evidence.type === 'policy' ? 'POLICY_DOCUMENT.DOC' : 'SYSTEM_EVIDENCE.LOG'}
                    </div>
                    <div className="px-3 py-1.5 bg-slate-100 text-slate-400 text-xs font-heading rounded-lg border-2 border-slate-300 flex items-center gap-1.5 cursor-not-allowed opacity-60">
                      <FileTerminal className="w-4 h-4" />
                      CONFIDENTIAL_LOG.PDF
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-[#FFF9E6] rounded-xl border-3 border-dashed border-black h-full flex flex-col items-center justify-center p-12 text-center flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFDE59] border-3 border-black flex items-center justify-center mb-3 comic-shadow-sm">
                    <FileTerminal className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-xl font-heading text-black uppercase tracking-wide">NO EXHIBIT ATTACHED</h3>
                  <p className="text-slate-700 font-comic text-sm max-w-sm mt-1">This scenario node relies purely on verbal testimony from the hospital floor.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* Comic Footer Bar */}
      <footer className="bg-[#FFDE59] border-t-4 border-black px-6 py-2 flex items-center justify-between shrink-0 z-10 relative text-xs font-heading text-black">
        <div className="flex items-center gap-4">
          <span className="bg-black text-white px-2 py-0.5 rounded border border-black">STATUS: ACTIVE</span>
          <span className="bg-white px-2.5 py-0.5 rounded border-2 border-black flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-[#FF007A]" />
            DAY {history.length}
          </span>
        </div>
        <div className="font-mono text-xs hidden sm:block">
          AUDIT_HASH: {(metrics.compliance * 1337 + history.length).toString(16).toUpperCase()}
        </div>
      </footer>
      
      <AchievementToast achievement={recentAchievement} onDismiss={() => setRecentAchievement(null)} />
    </div>
  );
}

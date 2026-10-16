import { useState } from 'react';
import { ArrowLeft, CheckCircle, ShieldAlert, AlertCircle, FileWarning, Shield, ShieldCheck, MailWarning, Network } from 'lucide-react';
import { ScenarioDef, SCENARIOS } from '../data/scenarios';
import * as motion from 'motion/react-client';
import { audio } from '../utils/audio';

interface Props {
  scenarioId: string;
  onBack: () => void;
  onComplete: (score: number) => void;
  onUpdateRisk?: (score: number | ((prev: number) => number)) => void;
}

const CATEGORY_STYLES = {
  m365: {
    bg: 'bg-cyan-200',
    iconBg: 'bg-cyan-300',
    iconColor: 'text-black',
    border: 'border-black',
    title: 'text-black font-bangers',
    subtitle: 'text-black font-bold'
  },
  iso27001: {
    bg: 'bg-orange-200',
    iconBg: 'bg-orange-300',
    iconColor: 'text-black',
    border: 'border-black',
    title: 'text-black font-bangers',
    subtitle: 'text-black font-bold'
  },
  nis2: {
    bg: 'bg-purple-200',
    iconBg: 'bg-purple-300',
    iconColor: 'text-black',
    border: 'border-black',
    title: 'text-black font-bangers',
    subtitle: 'text-black font-bold'
  }
};

const CATEGORY_ICONS = {
  m365: Shield,
  iso27001: FileWarning,
  nis2: ShieldAlert
};

export default function GenericScenarioUI({ scenarioId, onBack, onComplete, onUpdateRisk }: Props) {
  const [selectedAction, setSelectedAction] = useState<string>('');
  const [resultMode, setResultMode] = useState(false);

  // We are assuming scenarioId exists, if not fallback to the first one available in data
  const scenario = SCENARIOS[scenarioId];

  // If somehow the scenario doesn't exist, we just show a safe fallback.
  if (!scenario) {
    return (
      <div className="flex flex-col items-center justify-center h-full font-comic">
         <p className="text-xl font-bold">Scenario not found.</p>
         <button onClick={() => { audio.playClick(); onBack(); }} className="mt-4 px-4 py-2 bg-yellow-300 border-2 border-black font-black uppercase rounded-xl">Go back</button>
      </div>
    );
  }

  const styles = CATEGORY_STYLES[scenario.category];
  const IconComponent = CATEGORY_ICONS[scenario.category];

  const handleSubmit = () => {
    if (selectedAction) {
      audio.playClick();
      setResultMode(true);
      const isSuccess = scenario.options.find(o => o.id === selectedAction)?.isCorrect;
      if (!isSuccess) {
        audio.playError();
      }
    }
  };

  const selectedOpt = scenario.options.find(o => o.id === selectedAction);
  const isSuccess = selectedOpt?.isCorrect;

  if (resultMode) {
    return (
      <div className="w-full lg:max-w-4xl mx-auto flex flex-col p-4 sm:p-6 h-full font-comic">
         <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-yellow-300 border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_#000] text-center py-16 relative overflow-hidden"
         >
          <div className={`w-24 h-24 rounded-2xl border-3 border-black flex items-center justify-center mx-auto mb-6 shadow-[4px_4px_0_0_#000] ${isSuccess ? 'bg-emerald-300' : 'bg-red-400'}`}>
            {isSuccess ? <CheckCircle className="w-12 h-12 text-black stroke-[3]" /> : <AlertCircle className="w-12 h-12 text-black stroke-[3]" />}
          </div>
          <h2 className="text-4xl font-black font-bangers text-black mb-4 uppercase">{isSuccess ? "SCENARIO MASTERED!" : "TACTICAL ERROR!"}</h2>
          <p className="text-slate-900 font-bold mb-8 text-base max-w-lg mx-auto leading-relaxed">
            {selectedOpt?.feedback}
          </p>
          <div className="flex gap-4 justify-center">
            {!isSuccess && (
               <button onClick={() => { audio.playClick(); setResultMode(false); }} className="px-6 py-3 bg-white text-black font-black font-bangers text-lg uppercase tracking-wider rounded-2xl border-3 border-black hover:bg-slate-100 transition-colors shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5">
                 RETRY STRATEGY
               </button>
            )}
            {isSuccess && (
              <button 
                onClick={() => {
                  audio.playClick();
                  if (onUpdateRisk) {
                     onUpdateRisk(prev => Math.max(0, prev - 5)); // Reduce risk by 5% on success
                  }
                  onComplete(scenario.xpReward);
                }} 
                className="px-6 py-3 bg-emerald-400 text-black font-black font-bangers text-xl uppercase tracking-wider rounded-2xl border-3 border-black hover:bg-emerald-300 transition-colors shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
              >
                CLAIM {scenario.xpReward} XP & CONTINUE
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full lg:max-w-4xl mx-auto flex flex-col p-4 sm:p-6 h-full font-comic overflow-y-auto custom-scrollbar">
      <button onClick={() => { audio.playClick(); onBack(); }} className="flex items-center gap-2 bg-yellow-300 border-2 border-black px-3 py-1.5 rounded-xl font-black font-bangers uppercase text-black hover:bg-yellow-200 transition-colors shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 mb-6 shrink-0 self-start">
        <ArrowLeft className="w-4 h-4 stroke-[3]" /> REVERT TO DASHBOARD
      </button>
      
      <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         className="bg-yellow-300 border-4 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_#000] flex flex-col shrink-0"
      >
          <div className="p-6 border-b-4 border-black bg-yellow-400">
             <div className="flex items-center gap-4">
               <div className={`p-3 rounded-2xl border-3 border-black shadow-[3px_3px_0_0_#000] ${styles.iconBg}`}>
                 <IconComponent className="w-8 h-8 text-black stroke-[3]" />
               </div>
               <div>
                  <h2 className="text-3xl font-black font-bangers uppercase text-black">{scenario.title}</h2>
                  <p className="text-xs font-black uppercase font-bangers text-black">{scenario.subtitle}</p>
               </div>
             </div>
          </div>
          
          <div className="p-6 sm:p-8 space-y-6 flex-1 bg-yellow-100">
             <div className="bg-white border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0_0_#000]">
                <h3 className="text-sm font-black font-bangers uppercase text-black mb-1">INTEL BRIEFING:</h3>
                <p className="text-slate-900 font-bold text-sm leading-relaxed">"{scenario.intelBrief}"</p>
             </div>
             
             <div className="px-1 bg-yellow-200 border-2 border-black p-3 rounded-xl shadow-[2px_2px_0_0_#000]">
                 <h4 className="text-xs font-black font-bangers uppercase text-black mb-0.5">MISSION OBJECTIVE</h4>
                 <p className="text-slate-900 font-bold text-xs">{scenario.objective}</p>
             </div>

             <div className="space-y-3 pt-2">
                <label className="text-xs font-black font-bangers uppercase text-black">SELECT CORRECTIVE TACTIC</label>
                
                <div className="space-y-3">
                  {scenario.options.map((opt) => {
                     const isSelected = selectedAction === opt.id;
                     return (
                        <label key={opt.id} className={`flex items-center gap-4 p-4 border-3 border-black rounded-2xl cursor-pointer transition-all shadow-[3px_3px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 ${isSelected ? 'bg-cyan-300' : 'bg-white hover:bg-slate-50'}`}>
                          <input 
                            type="radio" 
                            name="action" 
                            className="hidden" 
                            checked={isSelected} 
                            onChange={() => {
                              audio.playClick();
                              setSelectedAction(opt.id);
                            }} 
                          />
                          <div className="flex-1">
                            <div className="font-black font-bangers text-lg uppercase text-black">{opt.action}</div>
                            <div className="text-xs font-bold text-slate-800">{opt.description}</div>
                          </div>
                        </label>
                     );
                  })}
                </div>
             </div>
          </div>

          <div className="p-5 border-t-4 border-black flex justify-end bg-yellow-400">
             <button
               disabled={!selectedAction}
               onClick={handleSubmit}
               className="px-8 py-3 bg-cyan-300 disabled:opacity-50 hover:bg-cyan-200 text-black font-black font-bangers text-xl uppercase tracking-wider rounded-2xl border-3 border-black shadow-[4px_4px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 transition-transform"
             >
               EXECUTE STRATEGY
             </button>
          </div>
      </motion.div>
    </div>
  );
}

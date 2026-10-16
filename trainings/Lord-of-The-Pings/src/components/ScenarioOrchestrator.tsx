import { useState } from 'react';
import { evaluateDecision } from '../evaluationEngine';
import { entraLogs, purviewLogs } from '../data';
import { EvaluationResult, PolicyDecision } from '../types';
import ConditionalAccessUI from './ConditionalAccessUI';
import ScenarioDetailCard from './ScenarioDetailCard';
import GenericScenarioUI from './GenericScenarioUI';
import { ArrowLeft, Lightbulb } from 'lucide-react';
import * as motion from 'motion/react-client';
import { DifficultyLevel } from './DifficultyModal';

interface Props {
  scenarioId: string;
  difficulty: DifficultyLevel;
  onBack: () => void;
  onUpdateRisk: (score: number) => void;
  onComplete: (score: number) => void;
}

export default function ScenarioOrchestrator({ scenarioId, difficulty, onBack, onUpdateRisk, onComplete }: Props) {
  const [result, setResult] = useState<EvaluationResult | null>(null);

  const handlePolicySubmit = (decision: PolicyDecision) => {
    const evaluation = evaluateDecision(decision, difficulty);
    setResult(evaluation);
    onUpdateRisk(evaluation.riskReduction.to);
  };

  const handleRetry = () => {
    setResult(null);
  };

  if (scenarioId !== 'midnight_leak') {
    return <GenericScenarioUI scenarioId={scenarioId} onBack={onBack} onComplete={onComplete} onUpdateRisk={onUpdateRisk} />;
  }

  return (
    <div className="w-full xl:max-w-[1400px] mx-auto flex flex-col p-4 sm:p-6 h-full font-comic">
      <div className="mb-4 flex flex-col gap-4 shrink-0">
        <div className="flex justify-between items-end">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 bg-yellow-300 border-2 border-black px-3 py-1.5 rounded-xl font-black font-bangers uppercase text-black hover:bg-yellow-200 transition-colors shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4 stroke-[3]" /> REVERT TO DASHBOARD
          </button>
        </div>
        
        {/* Tracker header */}
        <div className="border-4 border-black rounded-2xl flex items-center justify-between px-6 py-3 bg-yellow-300 shadow-[5px_5px_0px_0px_#000]">
          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-red-500 text-white border-2 border-black rounded-xl text-xs font-black font-bangers uppercase tracking-wider animate-bounce flex items-center gap-2 shadow-[2px_2px_0_0_#000]">
               <span className="w-2 h-2 rounded-full bg-white"></span> INCIDENT STRIKE: DATA EXFILTRATION
            </div>
            <div className="px-3 py-1 rounded-xl text-xs font-black font-bangers uppercase tracking-wider border-2 border-black bg-cyan-300 text-black shadow-[2px_2px_0_0_#000]">
              {difficulty} MODE
            </div>
          </div>
          <div className="flex items-center">
            <div className="text-right flex flex-col justify-center bg-white border-2 border-black px-3 py-1 rounded-xl shadow-[2px_2px_0_0_#000]">
              <div className="text-[10px] uppercase text-black font-black font-bangers">COMPANY RISK GAUGE</div>
              <div className="text-lg font-black font-bangers text-black leading-none mt-0.5">
                {difficulty === 'hard' ? '60%' : '40%'} <span className="text-red-600 font-black ml-1">+12%</span>
              </div>
            </div>
          </div>
        </div>
        
        {difficulty === 'easy' && (
          <div className="bg-yellow-200 border-3 border-black rounded-2xl p-4 flex gap-3 text-black text-sm font-bold shadow-[3px_3px_0px_0px_#000]">
            <Lightbulb className="w-6 h-6 shrink-0 text-black fill-yellow-400" />
            <div>
              <strong className="font-black font-bangers uppercase tracking-wide text-base block">HERO HINT:</strong> Look at the Entra ID logs to establish a pattern, then create a Conditional Access policy targeting <strong>All Users</strong>. Mandate MFA to secure the environment!
            </div>
          </div>
        )}

        {/* Detailed Metrics Card */}
        <ScenarioDetailCard scenarioId="DATA_EXFILTRATION_889" />
      </div>

      <div className="flex-1 relative">
        <ConditionalAccessUI 
          entraLogs={entraLogs} 
          purviewLogs={purviewLogs} 
          onSubmitPolicy={handlePolicySubmit} 
        />

        {result && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs font-comic">
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="w-full max-w-2xl bg-yellow-300 border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_#000] p-6 sm:p-8 relative"
            >
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-28 h-28 shrink-0 rounded-full border-4 border-black bg-cyan-300 flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
                  <div className="text-center">
                    <div className="text-5xl font-black font-bangers text-black">
                      {result.score}
                    </div>
                    <div className="text-[10px] uppercase font-black font-bangers text-black">XP GAINED</div>
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-black font-bangers text-3xl uppercase text-black">
                        {result.message}
                      </h3>
                      <p className="text-sm font-bold text-slate-900 mt-1 leading-relaxed">
                        {result.technicalFeedback}
                      </p>
                    </div>
                    <div className="text-right pl-4 shrink-0 bg-white border-2 border-black p-2 rounded-xl shadow-[2px_2px_0_0_#000]">
                      <div className="text-[10px] uppercase font-black font-bangers text-black">RISK SCORE</div>
                      <div className="text-xl font-black font-bangers text-black">
                        {result.riskReduction.from}% → {result.riskReduction.to}%
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 h-4 bg-white border-3 border-black rounded-full overflow-hidden w-full shadow-[2px_2px_0px_0px_#000]">
                    <div 
                      className="h-full bg-emerald-400 transition-all duration-1000 ease-out border-r-2 border-black"
                      style={{ width: `${Math.max(0, 100 - result.riskReduction.to)}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 flex justify-between items-center text-xs font-black font-bangers text-black uppercase tracking-wider">
                     <span>Residual Risk Level: {result.riskReduction.to}%</span>
                     <span className="text-black font-black">
                       +{result.score} XP Earned!
                     </span>
                  </div>
                  
                  <div className="mt-6 flex gap-3 border-t-3 border-black pt-5">
                    <button 
                      onClick={handleRetry}
                      className="px-6 py-2.5 bg-white text-black font-black font-bangers text-lg uppercase tracking-wide rounded-2xl border-3 border-black hover:bg-slate-100 transition-colors shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
                    >
                      RETRY SCENARIO
                    </button>
                    <button 
                      onClick={() => onComplete(result.score)}
                      className="px-6 py-2.5 bg-emerald-400 text-black font-black font-bangers text-lg uppercase tracking-wide rounded-2xl border-3 border-black hover:bg-emerald-300 transition-colors shadow-[3px_3px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
                    >
                      CONTINUE TO DASHBOARD
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShieldAlert } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PanelLayout, getScenarioType, ScenarioType } from './PanelLayout';
import { Choice } from '../types';
import { ActionBurstOverlay } from './ActionBurstOverlay';

export function isHighRiskDecision(choice: Choice): boolean {
  return (
    choice.impact.riskLevel > 0 ||
    choice.impact.securityPosture < 0 ||
    choice.impact.executiveBuyIn < 0 ||
    (!choice.rationale.startsWith('Correct') && !choice.rationale.startsWith('Also a good approach'))
  );
}

export function ScenarioView() {
  const { state, dispatch } = useGame();
  const scenario = state.runScenarios[state.currentScenarioIndex];
  const [timeSpent, setTimeSpent] = useState(0);
  const [overrideType, setOverrideType] = useState<ScenarioType | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [introBurstText, setIntroBurstText] = useState<string | null>(null);
  const [choiceBurstText, setChoiceBurstText] = useState<string | null>(null);

  const detectedType = scenario ? getScenarioType(scenario.domain, scenario.title, scenario.situation) : 'Action';
  const currentScenarioType = overrideType || detectedType;

  useEffect(() => {
    setTimeSpent(0);
    setOverrideType(null);
    setIsShaking(false);
    setSelectedChoiceId(null);
    setIsSelecting(false);
    setChoiceBurstText(null);

    if (scenario) {
      const isThreatScenario =
        currentScenarioType === 'Threat' ||
        scenario.domain === 'Information Security Incident Management' ||
        /malware|ransomware|breach|zero-day|attack|incident|threat|emergency|crisis|vulnerability/i.test(
          scenario.title + ' ' + scenario.situation
        );

      if (isThreatScenario) {
        const bursts = ['THREAT!', 'CRASH!', 'POW!', 'ALERT!', 'BOOM!'];
        const chosen = bursts[Math.floor(Math.random() * bursts.length)];
        setIntroBurstText(chosen);
        const timer = setTimeout(() => {
          setIntroBurstText(null);
        }, 2200);
        
        const interval = setInterval(() => {
          setTimeSpent(prev => prev + 1);
        }, 1000);

        return () => {
          clearTimeout(timer);
          clearInterval(interval);
        };
      } else {
        setIntroBurstText(null);
      }
    }

    const interval = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [scenario?.id]);

  if (!scenario) return null;

  const bonusAmount = timeSpent <= 10 ? '+20 XP' : timeSpent <= 20 ? '+10 XP' : timeSpent <= 30 ? '+5 XP' : '+0 XP';

  const handleChoiceClick = (choice: Choice) => {
    if (isSelecting) return;
    setIsSelecting(true);
    setSelectedChoiceId(choice.id);

    const highRisk = isHighRiskDecision(choice);

    if (highRisk) {
      setIsShaking(true);
      const choiceBursts = ['POW!', 'CRASH!', 'BOOM!', 'BAM!'];
      setChoiceBurstText(choiceBursts[Math.floor(Math.random() * choiceBursts.length)]);
      
      setTimeout(() => {
        setIsShaking(false);
        setChoiceBurstText(null);
        dispatch({ type: 'MAKE_CHOICE', payload: { choice, timeSpentSeconds: timeSpent } });
      }, 600);
    } else {
      dispatch({ type: 'MAKE_CHOICE', payload: { choice, timeSpentSeconds: timeSpent } });
    }
  };

  return (
    <motion.div 
      key={scenario.id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={
        isShaking 
          ? {
              x: [0, -18, 18, -14, 14, -8, 8, -4, 4, 0],
              y: [0, -8, 8, -6, 6, -3, 3, 0],
              rotate: [0, -2.5, 2.5, -1.5, 1.5, -0.5, 0.5, 0],
              scale: [1, 1.02, 0.98, 1.01, 1],
              opacity: 1,
            } 
          : { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }
      }
      exit={{ opacity: 0, scale: 0.95 }}
      transition={isShaking ? { duration: 0.55, ease: 'easeInOut' } : { duration: 0.3 }}
      className={`relative rounded-2xl transition-shadow ${
        isShaking 
          ? 'ring-4 ring-rose-500 shadow-[0_0_35px_rgba(244,63,94,0.7)]' 
          : ''
      }`}
    >
      {/* High Risk Threat Alert Overlay during Screen Shake */}
      <AnimatePresence>
        {isShaking && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            className="absolute -top-5 left-1/2 -translate-x-1/2 z-50 bg-rose-600 text-white border-3 border-black px-5 py-2 rounded-xl shadow-[4px_4px_0px_0px_#000] flex items-center gap-2 font-black font-bangers text-base md:text-lg tracking-wider uppercase"
          >
            <ShieldAlert className="w-6 h-6 stroke-[3] text-yellow-300 animate-bounce" />
            <span>CRITICAL THREAT / HIGH-RISK DECISION!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Intro Action Burst Overlay when High-Risk Scenario is Presented */}
      <ActionBurstOverlay 
        show={!!introBurstText} 
        text={introBurstText || 'THREAT!'} 
        variant={introBurstText === 'CRASH!' ? 'crash' : introBurstText === 'POW!' ? 'pow' : 'threat'}
        position="top-right"
      />

      {/* Choice Action Burst Overlay on High-Risk Choice Selection */}
      <ActionBurstOverlay 
        show={!!choiceBurstText} 
        text={choiceBurstText || 'POW!'} 
        variant={choiceBurstText === 'CRASH!' ? 'crash' : choiceBurstText === 'BOOM!' ? 'boom' : 'pow'}
        position="top-center"
      />

      <PanelLayout
        scenarioType={currentScenarioType}
        domain={scenario.domain}
        title={scenario.title}
        sceneNumber={state.currentScenarioIndex + 1}
        totalScenes={state.runScenarios.length}
        timeSpent={timeSpent}
        bonusAmount={bonusAmount}
        onOverrideType={(type) => setOverrideType(type)}
      >
        {/* Situation Speech Bubble */}
        <div className="bg-white border-3 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_#000] speech-bubble speech-bubble-white relative mb-8">
          <p className="text-black leading-relaxed text-base md:text-lg font-bold">
            "{scenario.situation}"
          </p>
        </div>

        <div className="flex items-center justify-between pb-3">
          <h3 className="text-lg font-black font-bangers text-black tracking-wider uppercase">
            DECIDE YOUR CISO TACTICAL ACTION:
          </h3>
          <AnimatePresence>
            {state.lifelinesRemaining > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => dispatch({ type: 'USE_LIFELINE' })}
                disabled={isSelecting}
                className="hero-btn bg-cyan-300 hover:bg-cyan-400 text-black px-3.5 py-1.5 rounded-xl text-xs font-black font-bangers tracking-wider uppercase flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
                CONSULT FRAMEWORK ({state.lifelinesRemaining})
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Choices Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {scenario.choices.map((choice, index) => {
            const isEliminated = state.eliminatedChoices.includes(choice.id);
            const isSelected = selectedChoiceId === choice.id;
            const isHighRisk = isHighRiskDecision(choice);

            return (
              <motion.button
                whileHover={isEliminated || isSelecting ? {} : { scale: 1.02 }}
                whileTap={isEliminated || isSelecting ? {} : { scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={choice.id}
                disabled={isEliminated || isSelecting}
                onClick={() => handleChoiceClick(choice)}
                className={`p-5 rounded-2xl text-left border-3 border-black transition-all group cursor-pointer ${
                  isEliminated 
                    ? 'bg-stone-200 border-stone-400 opacity-40 cursor-not-allowed shadow-none' 
                    : isSelected && isHighRisk && isShaking
                    ? 'bg-rose-400 text-black shadow-[6px_6px_0px_0px_#000] ring-2 ring-black scale-[1.02]'
                    : 'bg-white hover:bg-yellow-100 shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000]'
                }`}
              >
                <div className="flex space-x-3 items-start">
                  <span className={`w-8 h-8 shrink-0 border-2 border-black rounded-lg flex items-center justify-center font-black font-bangers text-lg shadow-[2px_2px_0px_0px_#000] ${
                    isSelected && isHighRisk && isShaking
                      ? 'bg-yellow-300 text-black'
                      : 'bg-yellow-300 text-black group-hover:bg-cyan-300'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className={`text-sm md:text-base font-extrabold pt-0.5 ${
                    isEliminated ? 'text-stone-500 line-through' : 'text-black'
                  }`}>
                    {choice.text}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </PanelLayout>
    </motion.div>
  );
}



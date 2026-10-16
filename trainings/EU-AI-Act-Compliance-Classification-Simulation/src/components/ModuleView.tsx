import React, { useState } from 'react';
import { ModuleData, ScenarioStep, ChoiceOption, GameStats } from '../types';
import { ComicBubble } from './ComicBubble';
import { soundManager } from './SoundEffects';
import { CheckCircle2, XCircle, ArrowRight, Award, Zap, Shield, AlertTriangle } from 'lucide-react';

interface ModuleViewProps {
  module: ModuleData;
  stats: GameStats;
  onUpdateStats: (newStats: Partial<GameStats>, decision?: {
    moduleId: number;
    stepId: string;
    chosenOptionId: string;
    isCorrect: boolean;
    complianceDelta: number;
    speedDelta: number;
  }) => void;
  onCompleteModule: (moduleId: number) => void;
  onBackToDashboard: () => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  stats,
  onUpdateStats,
  onCompleteModule,
  onBackToDashboard,
}) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ChoiceOption | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isModuleFinished, setIsModuleFinished] = useState(false);

  const currentStep: ScenarioStep = module.steps[currentStepIdx];
  const totalSteps = module.steps.length;

  const handleSelectOption = (option: ChoiceOption) => {
    if (selectedOption) return; // prevent multiple clicks
    setSelectedOption(option);
    setShowFeedback(true);

    if (option.isCorrect) {
      soundManager.playSuccess();
    } else {
      soundManager.playError();
    }

    // Calculate new stats
    const newCompliance = Math.max(0, Math.min(100, stats.complianceRating + option.complianceImpact));
    const newSpeed = Math.max(0, Math.min(100, stats.deploymentSpeed + option.speedImpact));
    const newBudget = Math.max(0, stats.budget + option.budgetImpact);

    onUpdateStats(
      {
        complianceRating: newCompliance,
        deploymentSpeed: newSpeed,
        budget: newBudget,
      },
      {
        moduleId: module.id,
        stepId: currentStep.id,
        chosenOptionId: option.id,
        isCorrect: option.isCorrect,
        complianceDelta: option.complianceImpact,
        speedDelta: option.speedImpact,
      }
    );
  };

  const handleNextStep = () => {
    soundManager.playClick();
    setSelectedOption(null);
    setShowFeedback(false);

    if (currentStepIdx < totalSteps - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
    } else {
      // Module finished!
      setIsModuleFinished(true);
      soundManager.playTriumph();
      onCompleteModule(module.id);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Navigation / Breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBackToDashboard}
          className="bg-white border-2 border-black px-4 py-2 rounded-lg font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-2"
        >
          ← Return to Dashboard
        </button>
        <div className="bg-yellow-300 border-2 border-black px-3 py-1 rounded-md font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          Module {module.id} of 5
        </div>
      </div>

      {isModuleFinished ? (
        /* Module Completion Card */
        <div className="bg-emerald-100 border-4 border-black rounded-2xl p-8 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-bounce-short">
          <div className="inline-block bg-yellow-400 border-3 border-black p-4 rounded-2xl mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-3">
            <Award className="w-12 h-12 text-black" />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-wider mb-2 font-mono">
            Module {module.id} Cleared! 🎉
          </h2>
          <p className="text-base font-bold text-slate-800 mb-6 max-w-lg mx-auto">
            You successfully navigated <span className="underline">{module.title}</span>, mastering EU AI Act compliance protocols and risk management strategies.
          </p>

          <div className="bg-white border-3 border-black p-4 rounded-xl max-w-md mx-auto mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-around">
            <div className="text-center">
              <span className="block text-xs uppercase font-black text-slate-500">Badge Earned</span>
              <span className="font-black text-emerald-700 text-sm">{module.badgeName}</span>
            </div>
            <div className="h-8 w-px bg-black" />
            <div className="text-center">
              <span className="block text-xs uppercase font-black text-slate-500">Compliance</span>
              <span className="font-black text-blue-700 text-sm">{stats.complianceRating}%</span>
            </div>
          </div>

          <button
            onClick={onBackToDashboard}
            className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-8 py-3 rounded-xl font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm md:text-base flex items-center gap-2 mx-auto"
          >
            Continue to Mission Hub <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        /* Active Scenario Step */
        <div>
          {/* Comic Dialogue Box */}
          <ComicBubble
            speaker={currentStep.speaker}
            avatar={currentStep.speakerAvatar}
            dialogue={currentStep.dialogue}
            comicVisualPrompt={currentStep.comicVisualPrompt}
            moduleTitle={module.title}
            stepNumber={currentStepIdx + 1}
            totalSteps={totalSteps}
          />

          {/* Question & Choices Section */}
          {currentStep.question && currentStep.options ? (
            <div className="space-y-4 mb-6">
              <div className="bg-yellow-100 border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-black shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-black text-sm uppercase tracking-wide font-mono text-black">
                    Regulatory Decision Required:
                  </h3>
                  <p className="text-base font-bold text-slate-900 mt-1">
                    {currentStep.question}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {currentStep.options.map((option) => {
                  const isSelected = selectedOption?.id === option.id;
                  let btnBg = 'bg-white hover:bg-amber-50';
                  if (selectedOption) {
                    if (option.isCorrect) {
                      btnBg = 'bg-emerald-100 border-emerald-600';
                    } else if (isSelected) {
                      btnBg = 'bg-red-100 border-red-600';
                    } else {
                      btnBg = 'bg-slate-100 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      disabled={!!selectedOption}
                      onClick={() => handleSelectOption(option)}
                      className={`text-left p-5 border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all flex items-start gap-4 ${btnBg} ${
                        !selectedOption ? 'active:translate-x-0.5 active:translate-y-0.5' : ''
                      }`}
                    >
                      <div className="bg-black text-white font-black w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-mono text-sm">
                        {option.id.slice(-1).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-black text-sm md:text-base leading-snug">
                          {option.text}
                        </p>
                      </div>
                      {selectedOption && option.isCorrect && (
                        <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                      )}
                      {selectedOption && isSelected && !option.isCorrect && (
                        <XCircle className="w-7 h-7 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Narrative Step with Continue button */
            <div className="text-center mb-8">
              <button
                onClick={handleNextStep}
                className="bg-yellow-400 hover:bg-yellow-500 border-3 border-black px-8 py-3 rounded-xl font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-base flex items-center gap-2 mx-auto"
              >
                {currentStep.nextActionLabel || 'Proceed'} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Feedback & Rationale Popup Banner */}
          {showFeedback && selectedOption && (
            <div
              className={`border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] animate-fade-in ${
                selectedOption.isCorrect ? 'bg-emerald-50' : 'bg-red-50'
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-3xl shrink-0">
                  {selectedOption.isCorrect ? '🌟' : '⚠️'}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`font-black text-xs px-2 py-0.5 rounded border border-black uppercase ${
                        selectedOption.isCorrect ? 'bg-emerald-400 text-black' : 'bg-red-400 text-black'
                      }`}
                    >
                      {selectedOption.isCorrect ? 'Compliance Passed' : 'Regulatory Violation'}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-700">
                      {selectedOption.articleRef}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-black italic mb-2">
                    {selectedOption.comicReaction}
                  </p>
                  <p className="text-xs font-semibold text-slate-800 bg-white/80 p-3 rounded-lg border-2 border-black">
                    <strong>Regulatory Analysis:</strong> {selectedOption.explanation}
                  </p>
                </div>
              </div>

              {/* Impact Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-6 bg-white border-2 border-black p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs font-black">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Compliance Impact:</span>
                  <span className={selectedOption.complianceImpact >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                    {selectedOption.complianceImpact > 0 ? `+${selectedOption.complianceImpact}%` : `${selectedOption.complianceImpact}%`}
                  </span>
                </div>
                <div className="h-4 w-px bg-slate-300" />
                <div className="flex items-center gap-1.5 text-xs font-black">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Velocity Impact:</span>
                  <span className={selectedOption.speedImpact >= 0 ? 'text-amber-600' : 'text-red-600'}>
                    {selectedOption.speedImpact > 0 ? `+${selectedOption.speedImpact}%` : `${selectedOption.speedImpact}%`}
                  </span>
                </div>
                <div className="h-4 w-px bg-slate-300" />
                <div className="flex items-center gap-1.5 text-xs font-black">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span>Budget Impact:</span>
                  <span className={selectedOption.budgetImpact >= 0 ? 'text-blue-600' : 'text-red-600'}>
                    {selectedOption.budgetImpact > 0 ? `+€${selectedOption.budgetImpact}M` : `-€${Math.abs(selectedOption.budgetImpact)}M`}
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleNextStep}
                  className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-6 py-3 rounded-xl font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm flex items-center gap-2"
                >
                  Next Step <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

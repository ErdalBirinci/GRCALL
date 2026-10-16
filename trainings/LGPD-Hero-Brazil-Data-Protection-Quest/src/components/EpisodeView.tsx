import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, ChevronRight, HelpCircle, Shield, Zap, Award, Share2 } from 'lucide-react';
import { Episode, UserProfile } from '../types';
import { soundFX } from '../utils/sound';
import confetti from 'canvas-confetti';

interface EpisodeViewProps {
  episode: Episode;
  user: UserProfile;
  onBack: () => void;
  onCompleteEpisode: (episodeId: number, xpEarned: number) => void;
}

export const EpisodeView: React.FC<EpisodeViewProps> = ({
  episode,
  user,
  onBack,
  onCompleteEpisode,
}) => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [comicStamp, setComicStamp] = useState<string | null>(null);

  const currentScenario = episode.scenarios[currentScenarioIndex];
  const isAnswered = currentScenario ? !!selectedAnswers[currentScenario.id] : false;
  const isCorrect = currentScenario ? selectedAnswers[currentScenario.id] === currentScenario.options.find(o => o.isCorrect)?.id : false;

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (selectedAnswers[questionId]) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionId }));
    setShowExplanation(prev => ({ ...prev, [questionId]: true }));

    const option = currentScenario.options.find(o => o.id === optionId);
    if (option?.isCorrect) {
      soundFX.playCorrect();
      setComicStamp("COMPLIANT! ✨");
    } else {
      soundFX.playIncorrect();
      setComicStamp("VIOLATION! ⚠️");
    }

    setTimeout(() => setComicStamp(null), 2000);
  };

  const handleNextScenario = () => {
    soundFX.playClick();
    if (currentScenarioIndex < episode.scenarios.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
      onCompleteEpisode(episode.id, episode.scenarios.length * 25);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 relative">
      
      {/* Floating Comic Stamp */}
      {comicStamp && (
        <div className="fixed top-24 right-8 z-50 bg-yellow-300 text-black font-black text-2xl px-6 py-3 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] rotate-[-6deg] animate-bounce">
          {comicStamp}
        </div>
      )}

      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 bg-white hover:bg-amber-100 text-black font-black px-4 py-2 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm uppercase"
        >
          <ArrowLeft className="w-4 h-4 stroke-[3]" />
          <span>Back to Hub</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-yellow-300 font-black text-black px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] uppercase">
            {episode.title}
          </span>
        </div>
      </div>

      {/* Visual Data Flow Diagram Mini-Banner */}
      <div className="bg-sky-100 border-4 border-black rounded-2xl p-4 shadow-[5px_5px_0_0_rgba(0,0,0,1)] flex flex-wrap items-center justify-around gap-4 text-center">
        <div className="flex flex-col items-center">
          <span className="text-2xl">👤</span>
          <span className="text-xs font-black uppercase">Titular (Citizen)</span>
        </div>
        <div className="text-2xl font-black animate-pulse">➡️</div>
        <div className="flex flex-col items-center">
          <span className="text-2xl">🏢</span>
          <span className="text-xs font-black uppercase">SambaCorp (Controlador)</span>
        </div>
        <div className="text-2xl font-black animate-pulse">➡️</div>
        <div className="flex flex-col items-center">
          <span className="text-2xl">⚖️</span>
          <span className="text-xs font-black uppercase">ANPD (Authority)</span>
        </div>
      </div>

      {/* Comic Panels Section */}
      <div className="space-y-6">
        <div className="border-b-4 border-black pb-2 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-black font-mono uppercase">📖 Comic Storyboard</h2>
            <p className="text-sm font-bold text-gray-600">Follow the dialogue and events at SambaCorp headquarters</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {episode.comicPanels.map((panel, pIdx) => (
            <div
              key={pIdx}
              className={`border-4 border-black rounded-2xl p-6 bg-gradient-to-br ${panel.bgGradient} shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden`}
            >
              {panel.dialogues[0]?.actionEffect && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-black font-black text-sm px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] rotate-[-6deg] animate-pulse">
                  {panel.dialogues[0].actionEffect}
                </div>
              )}

              <h3 className="text-lg font-black text-black font-mono mb-4 flex items-center gap-2">
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded">Panel {pIdx + 1}</span>
                <span>{panel.title}</span>
              </h3>

              <div className="space-y-4">
                {panel.dialogues.map((dlg, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-4 bg-white/95 border-3 border-black rounded-xl p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                    <div className="text-4xl shrink-0 bg-yellow-200 w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center">
                      {dlg.avatarMood === 'shocked' ? '😱' : dlg.avatarMood === 'serious' ? '🧐' : dlg.avatarMood === 'heroic' ? '🦸‍♂️' : dlg.avatarMood === 'thinking' ? '🤔' : '😊'}
                    </div>
                    <div>
                      <div className="text-xs font-black text-blue-700 uppercase mb-1">{dlg.speaker}</div>
                      <p className="text-sm md:text-base font-bold text-black leading-snug">{dlg.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Scenario Quizzes */}
      {!isFinished ? (
        <div className="bg-white border-4 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <div className="flex items-center gap-2">
              <span className="bg-yellow-300 text-black font-black text-xs px-3 py-1 rounded border-2 border-black">
                Scenario {currentScenarioIndex + 1} of {episode.scenarios.length}
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase">LGPD Compliance Decision</span>
            </div>
            <div className="text-xs font-black text-black bg-yellow-100 border-2 border-black px-2.5 py-1 rounded">
              +{25} XP Reward
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-indigo-700 uppercase tracking-wider">{currentScenario.context}</div>
            <h3 className="text-xl font-black text-black font-mono">{currentScenario.question}</h3>
          </div>

          <div className="space-y-3">
            {currentScenario.options.map(option => {
              const answered = selectedAnswers[currentScenario.id];
              const isSelected = answered === option.id;
              let btnStyle = 'bg-white hover:bg-amber-50 text-black';
              
              if (answered) {
                if (option.isCorrect) {
                  btnStyle = 'bg-emerald-200 text-black font-black border-emerald-600';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-200 text-black font-black border-rose-600';
                } else {
                  btnStyle = 'bg-gray-100 text-gray-500 opacity-60';
                }
              }

              return (
                <button
                  key={option.id}
                  disabled={answered !== undefined}
                  onClick={() => handleSelectOption(currentScenario.id, option.id)}
                  className={`w-full text-left p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-bold text-sm md:text-base transition-all flex items-start justify-between gap-4 ${btnStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 bg-black text-yellow-300 rounded-lg flex items-center justify-center text-xs shrink-0 font-black">
                      {option.id.toUpperCase()}
                    </span>
                    <span>{option.text}</span>
                  </div>
                  {answered && option.isCorrect && (
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation box after answer */}
          {isAnswered && (
            <div className={`p-4 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${
              isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
            } space-y-2`}>
              <div className="flex items-center justify-between font-black">
                <span className="uppercase text-sm">
                  {isCorrect ? '✅ Correct! LGPD Compliance Maintained' : '❌ Incorrect Compliance Decision'}
                </span>
                <span className="text-xs bg-black text-white px-2 py-0.5 rounded">
                  {currentScenario.options.find(o => o.id === selectedAnswers[currentScenario.id])?.legalReference}
                </span>
              </div>
              <p className="text-sm font-medium">
                {currentScenario.options.find(o => o.id === selectedAnswers[currentScenario.id])?.explanation}
              </p>
              
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextScenario}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-5 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center gap-2 uppercase text-sm cursor-pointer"
                >
                  <span>{currentScenarioIndex < episode.scenarios.length - 1 ? 'Next Scenario' : 'Complete Episode'}</span>
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
          )}

        </div>
      ) : (
        /* Finished Episode Success Card */
        <div className="bg-yellow-100 border-4 border-black rounded-2xl p-8 shadow-[6px_6px_0_0_rgba(0,0,0,1)] text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-400 border-4 border-black rounded-2xl mx-auto flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-3">
            <Award className="w-10 h-10 text-black" />
          </div>
          <div>
            <h3 className="text-3xl font-black text-black font-mono uppercase mb-2">Episode Completed!</h3>
            <p className="text-gray-700 font-medium">
              Fantastic work, {user.name}! You mastered {episode.title} and earned valuable XP.
            </p>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onBack(); }}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-8 py-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] uppercase tracking-wide inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Return to Training Hub</span>
            <ChevronRight className="w-5 h-5 stroke-[3]" />
          </button>
        </div>
      )}

    </div>
  );
};

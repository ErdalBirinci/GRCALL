import React, { useState } from 'react';
import { GameState } from '../types';
import { BOARDROOM_DIALOGUE_TREE } from '../data/gameData';
import { ArrowRight, CheckCircle2, AlertTriangle, MessageSquare } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { BoardroomMoodMeter } from './BoardroomMoodMeter';
import { InsuranceCalculator } from './InsuranceCalculator';

interface Module4Props {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const Module4BoardroomPitch: React.FC<Module4Props> = ({ gameState, setGameState }) => {
  const [currentNodeId, setCurrentNodeId] = useState<string>('intro_pitch');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [choiceFeedback, setChoiceFeedback] = useState<string | null>(null);
  const [isChoiceCorrect, setIsChoiceCorrect] = useState<boolean | null>(null);
  const [nextId, setNextId] = useState<string | null>(null);

  const currentNode = BOARDROOM_DIALOGUE_TREE.find(n => n.id === currentNodeId) || BOARDROOM_DIALOGUE_TREE[0];

  const handleSelectChoice = (choice: typeof currentNode.choices[0]) => {
    if (selectedChoiceId !== null) return;
    setSelectedChoiceId(choice.id);
    setChoiceFeedback(choice.feedback);
    setIsChoiceCorrect(choice.isCorrect);
    setNextId(choice.nextDialogueId);

    if (choice.isCorrect) {
      soundManager.playSuccess(gameState.soundEnabled);
    } else {
      soundManager.playError(gameState.soundEnabled);
    }

    setGameState(prev => {
      const newCred = Math.max(0, Math.min(100, prev.credibility + choice.credibilityChange));
      const newAcc = Math.max(0, Math.min(100, prev.riskAccuracy + choice.accuracyChange));
      const auditEntry = {
        id: `${Date.now()}-${Math.random()}`,
        module: 4,
        question: `Boardroom Pitch (${currentNode.speakerName}): ${currentNode.dialogue.substring(0, 60)}...`,
        chosenAnswer: choice.text,
        correct: choice.isCorrect,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      return {
        ...prev,
        credibility: newCred,
        riskAccuracy: newAcc,
        auditLog: [auditEntry, ...prev.auditLog]
      };
    });
  };

  const handleAdvance = () => {
    soundManager.playClick(gameState.soundEnabled);
    if (nextId === 'completed') {
      setGameState(prev => {
        const completed = prev.completedModules.includes(4)
          ? prev.completedModules
          : [...prev.completedModules, 4];
        return {
          ...prev,
          completedModules: completed,
          currentModule: 5
        };
      });
    } else if (nextId) {
      setCurrentNodeId(nextId);
      setSelectedChoiceId(null);
      setChoiceFeedback(null);
      setIsChoiceCorrect(null);
      setNextId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden transition-colors`}>
        <div className="absolute top-0 right-0 bg-red-600 text-white font-black px-4 py-1 text-xs border-l-2 border-b-2 border-black">
          MODULE 4 OF 5
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-400 border-2 border-black flex items-center justify-center font-black text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-black">
            🏛️
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              The Boardroom Pitch & CFO Grilling
            </h2>
            <p className="text-sm font-bold opacity-80">
              Defend your €100k budget against CEO skepticism, CFO insurance arguments, and legal liability checks.
            </p>
          </div>
        </div>
      </div>

      <BoardroomMoodMeter gameState={gameState} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-yellow-100 text-black border-4 border-black p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white border-3 border-black rounded-full flex items-center justify-center text-5xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] mb-3">
            {currentNode.avatar}
          </div>
          <h3 className="font-black text-lg text-black">{currentNode.speakerName}</h3>
          <p className="text-xs font-bold text-gray-700 uppercase">{currentNode.speakerTitle}</p>
          <div className="mt-2 inline-block bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 border border-black uppercase">
            Mood: {currentNode.mood}
          </div>

          <div className="mt-4 bg-white border-2 border-black p-4 text-xs font-bold text-left shadow-[2px_2px_0_0_rgba(0,0,0,1)] relative text-black">
            <div className="absolute -top-3 left-6 w-0 h-0 border-x-8 border-x-transparent border-b-8 border-b-white"></div>
            &ldquo;{currentNode.dialogue}&rdquo;
          </div>
        </div>

        <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} md:col-span-2 border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between transition-colors`}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-black text-yellow-300 text-xs font-black px-2 py-1 border border-black uppercase flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5" /> Boardroom Dialogue Tree
              </span>
              <span className="text-xs font-bold opacity-75">Defend Your Proposal</span>
            </div>

            <h3 className="text-sm font-black uppercase mb-3 opacity-90">
              Choose your response as Senior GRC Risk Strategist:
            </h3>

            <div className="space-y-3">
              {currentNode.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;
                const showResult = selectedChoiceId !== null;
                let btnStyle = gameState.theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-white border-yellow-400' : 'bg-white hover:bg-yellow-50 text-black border-black';
                if (showResult) {
                  if (choice.isCorrect) {
                    btnStyle = "bg-emerald-200 border-emerald-600 text-black";
                  } else if (isSelected) {
                    btnStyle = "bg-red-200 border-red-600 text-black";
                  } else {
                    btnStyle = "opacity-50 bg-gray-500/20";
                  }
                }

                return (
                  <button
                    key={choice.id}
                    disabled={selectedChoiceId !== null}
                    onClick={() => handleSelectChoice(choice)}
                    className={`w-full text-left p-4 border-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-bold text-sm transition-all cursor-pointer flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center shrink-0 bg-yellow-200 text-black text-xs font-black">
                      ⚡
                    </span>
                    <div className="flex-1">
                      <div>{choice.text}</div>
                      <div className="text-[11px] opacity-85 font-semibold mt-1">
                        Strategy Rationale: {choice.rationale}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {choiceFeedback && (
            <div className={`mt-6 p-4 border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${isChoiceCorrect ? 'bg-emerald-300 text-black' : 'bg-red-300 text-black'}`}>
              <div className="flex items-center gap-2 font-black text-base mb-1">
                {isChoiceCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-800" /> : <AlertTriangle className="w-5 h-5 text-red-800" />}
                <span>{isChoiceCorrect ? 'EXCELLENT BOARDROOM DEFENSE!' : 'BOARDROOM SKEPTICISM FLARED!'}</span>
              </div>
              <p className="text-xs font-bold mb-4">{choiceFeedback}</p>
              <button
                onClick={handleAdvance}
                className="bg-black text-yellow-300 px-6 py-2 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer flex items-center gap-2"
              >
                <span>Continue Board Meeting</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <InsuranceCalculator gameState={gameState} setGameState={setGameState} />
    </div>
  );
};

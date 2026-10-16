import React, { useState } from 'react';
import { Chapter, UserProgress } from '../types';
import { 
  UserCheck, Briefcase, ShieldAlert, Scale, PhoneCall, 
  PhoneForwarded, FileSearch, Award, CheckCircle2, XCircle, 
  ArrowRight, ArrowLeft, HelpCircle, Zap, BookOpen 
} from 'lucide-react';

interface ChapterViewProps {
  chapter: Chapter;
  progress: UserProgress;
  onUpdateProgress: (updated: Partial<UserProgress>, earnedXp: number, badge?: string) => void;
  onReturnToDashboard: () => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  progress,
  onUpdateProgress,
  onReturnToDashboard
}) => {
  const [step, setStep] = useState<'dialogue' | 'scenario' | 'quiz' | 'completed'>('dialogue');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [scenarioAnswered, setScenarioAnswered] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const renderAvatarIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-white" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-white" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-white" />;
      case 'Scale': return <Scale className="w-6 h-6 text-white" />;
      case 'PhoneCall': return <PhoneCall className="w-6 h-6 text-white" />;
      case 'FileSearch': return <FileSearch className="w-6 h-6 text-white" />;
      case 'Award': return <Award className="w-6 h-6 text-white" />;
      default: return <UserCheck className="w-6 h-6 text-white" />;
    }
  };

  const currentDialogue = chapter.dialogues[dialogueIndex];

  const handleNextDialogue = () => {
    if (dialogueIndex < chapter.dialogues.length - 1) {
      setDialogueIndex(dialogueIndex + 1);
    } else {
      setStep('scenario');
    }
  };

  const handlePrevDialogue = () => {
    if (dialogueIndex > 0) {
      setDialogueIndex(dialogueIndex - 1);
    }
  };

  const handleScenarioSubmit = (choiceId: string) => {
    setSelectedChoice(choiceId);
    setScenarioAnswered(true);
    const choice = chapter.scenario.choices.find(c => c.id === choiceId);
    if (choice && choice.isCorrect) {
      onUpdateProgress({}, choice.xpBonus);
    }
  };

  const handleQuizAnswerSubmit = (optionIndex: number) => {
    setSelectedQuizOption(optionIndex);
    setQuizSubmitted(true);
    const q = chapter.quiz[currentQuizIndex];
    if (optionIndex === q.correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    if (currentQuizIndex < chapter.quiz.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedQuizOption(null);
      setQuizSubmitted(false);
    } else {
      // Complete chapter
      const earnedXp = 150 + (quizScore * 20);
      const isAlreadyCompleted = progress.completedChapters.includes(chapter.id);
      const newCompleted = isAlreadyCompleted 
        ? progress.completedChapters 
        : [...progress.completedChapters, chapter.id];
      
      const newBadges = progress.badges.includes(chapter.badgeName)
        ? progress.badges
        : [...progress.badges, chapter.badgeName];

      onUpdateProgress({
        completedChapters: newCompleted,
        chapterScores: { ...progress.chapterScores, [chapter.id]: quizScore }
      }, earnedXp, chapter.badgeName);

      setStep('completed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Chapter Header Banner */}
      <div className="bg-yellow-300 border-3 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000] mb-8 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
          <BookOpen className="w-48 h-48 text-black" />
        </div>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
          <span className="bg-black text-yellow-300 font-black text-xs px-2.5 py-1 rounded uppercase">
            {chapter.isoClauses}
          </span>
          <span className="text-xs font-black uppercase bg-white border-2 border-black px-2 py-0.5 rounded shadow-[2px_2px_0_0_#000]">
            Est. {chapter.estimatedMinutes} mins
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight mb-1">
          {chapter.title}
        </h2>
        <p className="text-sm font-bold text-gray-800">{chapter.subtitle}</p>
      </div>

      {/* Step 1: Comic Book Dialogue Panels */}
      {step === 'dialogue' && (
        <div className="bg-white border-3 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <span className="font-black uppercase text-xs tracking-wider bg-amber-200 px-3 py-1 rounded-full border border-black">
              Comic Scene {dialogueIndex + 1} of {chapter.dialogues.length}
            </span>
            <div className="flex items-center gap-1 text-xs font-black">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>ISO 37301 Interactive Training</span>
            </div>
          </div>

          {/* Comic Speech Bubble Box */}
          <div className="flex items-start gap-4 md:gap-6 my-6">
            <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl border-3 border-black flex items-center justify-center shrink-0 shadow-[4px_4px_0_0_#000] ${currentDialogue.avatarBg}`}>
              {renderAvatarIcon(currentDialogue.avatarIcon)}
            </div>
            
            <div className="flex-1 relative">
              {/* Comic pointer triangle */}
              <div className="absolute -left-3 top-4 w-0 h-0 border-t-[8px] border-t-transparent border-r-[12px] border-r-gray-100 border-b-[8px] border-b-transparent"></div>
              
              <div className="bg-gray-50 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_#000]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-black text-sm uppercase text-black bg-yellow-200 px-2 py-0.5 rounded border border-black">
                    {currentDialogue.speaker}
                  </span>
                  {currentDialogue.mood && (
                    <span className={`text-xs font-bold px-2 py-0.5 rounded border border-black uppercase ${
                      currentDialogue.mood === 'warning' ? 'bg-amber-200 text-amber-900' :
                      currentDialogue.mood === 'success' ? 'bg-emerald-200 text-emerald-900' :
                      currentDialogue.mood === 'excited' ? 'bg-purple-200 text-purple-900' :
                      'bg-blue-200 text-blue-900'
                    }`}>
                      {currentDialogue.mood}
                    </span>
                  )}
                </div>
                <p className="text-base md:text-lg font-medium text-gray-900 leading-relaxed font-sans">
                  "{currentDialogue.text}"
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black">
            <button
              onClick={handlePrevDialogue}
              disabled={dialogueIndex === 0}
              className={`flex items-center gap-2 px-4 py-2 font-black uppercase text-xs border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] transition-all ${
                dialogueIndex === 0 ? 'bg-gray-200 opacity-50 cursor-not-allowed' : 'bg-white hover:bg-gray-100 active:translate-x-0.5 active:translate-y-0.5'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <button
              onClick={handleNextDialogue}
              className="flex items-center gap-2 px-6 py-2.5 font-black uppercase text-xs bg-yellow-400 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] hover:bg-yellow-300 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              {dialogueIndex === chapter.dialogues.length - 1 ? 'Take Scenario Challenge' : 'Next Panel'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Interactive Scenario Challenge */}
      {step === 'scenario' && (
        <div className="bg-white border-3 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <span className="font-black uppercase text-xs tracking-wider bg-purple-200 px-3 py-1 rounded-full border border-black">
              Interactive Scenario Challenge ({chapter.scenario.isoClause})
            </span>
            <span className="text-xs font-bold text-gray-700">Test Your Compliance Judgment</span>
          </div>

          <div>
            <h3 className="text-xl font-black text-black mb-2">{chapter.scenario.title}</h3>
            <p className="text-sm font-medium text-gray-700 bg-gray-50 p-4 rounded-xl border-2 border-black mb-6">
              {chapter.scenario.description}
            </p>
            <p className="font-black text-md text-black mb-4">{chapter.scenario.question}</p>
          </div>

          <div className="space-y-3">
            {chapter.scenario.choices.map((choice) => {
              const isSelected = selectedChoice === choice.id;
              return (
                <div 
                  key={choice.id}
                  onClick={() => !scenarioAnswered && handleScenarioSubmit(choice.id)}
                  className={`p-4 border-3 border-black rounded-xl transition-all cursor-pointer ${
                    !scenarioAnswered ? 'hover:bg-amber-50 shadow-[3px_3px_0_0_#000] bg-white' :
                    isSelected && choice.isCorrect ? 'bg-emerald-100 shadow-[3px_3px_0_0_#000] border-emerald-600' :
                    isSelected && !choice.isCorrect ? 'bg-rose-100 shadow-[3px_3px_0_0_#000] border-rose-600' :
                    choice.isCorrect ? 'bg-emerald-50 border-emerald-500 opacity-90' : 'bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {scenarioAnswered && isSelected && choice.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                      {scenarioAnswered && isSelected && !choice.isCorrect && <XCircle className="w-5 h-5 text-rose-600" />}
                      {(!scenarioAnswered || !isSelected) && <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center font-black text-xs">{choice.id.slice(-1)}</div>}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm text-black">{choice.text}</p>
                      {scenarioAnswered && isSelected && (
                        <p className={`mt-2 text-xs font-bold p-2.5 rounded-lg border border-black ${
                          choice.isCorrect ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
                        }`}>
                          {choice.feedback}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {scenarioAnswered && (
            <div className="pt-4 border-t-2 border-black flex justify-end">
              <button
                onClick={() => setStep('quiz')}
                className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-yellow-400 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-yellow-300 active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                Proceed to Chapter Quiz <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Chapter Quiz */}
      {step === 'quiz' && (
        <div className="bg-white border-3 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_0_#000] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <span className="font-black uppercase text-xs tracking-wider bg-blue-200 px-3 py-1 rounded-full border border-black">
              Chapter Quiz ({currentQuizIndex + 1} / {chapter.quiz.length})
            </span>
            <span className="text-xs font-black bg-amber-200 px-3 py-1 rounded-full border border-black">
              Score: {quizScore} / {chapter.quiz.length}
            </span>
          </div>

          <div>
            <h3 className="text-lg font-black text-black mb-4">
              {chapter.quiz[currentQuizIndex].question}
            </h3>
          </div>

          <div className="space-y-3">
            {chapter.quiz[currentQuizIndex].options.map((option, idx) => {
              const isSelected = selectedQuizOption === idx;
              const isCorrectOpt = idx === chapter.quiz[currentQuizIndex].correctIndex;
              return (
                <div
                  key={idx}
                  onClick={() => !quizSubmitted && handleQuizAnswerSubmit(idx)}
                  className={`p-4 border-3 border-black rounded-xl transition-all cursor-pointer ${
                    !quizSubmitted ? 'hover:bg-amber-50 shadow-[3px_3px_0_0_#000] bg-white' :
                    isSelected && isCorrectOpt ? 'bg-emerald-100 border-emerald-600 shadow-[3px_3px_0_0_#000]' :
                    isSelected && !isCorrectOpt ? 'bg-rose-100 border-rose-600 shadow-[3px_3px_0_0_#000]' :
                    isCorrectOpt ? 'bg-emerald-50 border-emerald-500 opacity-90' : 'bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center font-black text-xs shrink-0 bg-white">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-bold text-sm text-black flex-1">{option}</span>
                    {quizSubmitted && isCorrectOpt && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {quizSubmitted && isSelected && !isCorrectOpt && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                  </div>
                </div>
              );
            })}
          </div>

          {quizSubmitted && (
            <div className="bg-amber-50 border-2 border-black p-4 rounded-xl space-y-3">
              <p className="text-xs font-bold text-gray-900">
                <span className="font-black underline">Explanation ({chapter.quiz[currentQuizIndex].isoClause}):</span> {chapter.quiz[currentQuizIndex].explanation}
              </p>
              <div className="flex justify-end">
                <button
                  onClick={handleNextQuizQuestion}
                  className="flex items-center gap-2 px-6 py-2.5 font-black uppercase text-xs bg-yellow-400 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] hover:bg-yellow-300 active:translate-x-0.5 active:translate-y-0.5 transition-all"
                >
                  {currentQuizIndex < chapter.quiz.length - 1 ? 'Next Question' : 'Complete Chapter'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step 4: Chapter Completed Celebration */}
      {step === 'completed' && (
        <div className="bg-white border-3 border-black rounded-2xl p-8 shadow-[6px_6px_0_0_#000] text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-400 border-3 border-black rounded-2xl mx-auto flex items-center justify-center shadow-[4px_4px_0_0_#000] animate-bounce">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div>
            <span className="bg-yellow-300 border border-black px-3 py-1 rounded-full text-xs font-black uppercase">
              Chapter Completed Successfully!
            </span>
            <h2 className="text-3xl font-black text-black uppercase tracking-tight mt-2">
              {chapter.title} Conquered
            </h2>
            <p className="text-sm font-bold text-gray-700 mt-1">
              You scored {quizScore} / {chapter.quiz.length} on the quiz and unlocked badge: <span className="underline font-black text-emerald-700">{chapter.badgeName}</span>
            </p>
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={onReturnToDashboard}
              className="flex items-center gap-2 px-6 py-3 font-black uppercase text-xs bg-yellow-400 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] hover:bg-yellow-300 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              Return to Hub <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import { useState, useEffect } from 'react';
import { scenarios, Choice } from './data/scenarios';
import { glossary } from './data/glossary';
import { ACHIEVEMENTS } from './data/achievements';
import { AUDITOR_PRO_TIPS } from './data/tips';
import { SOC2_FACTS } from './data/facts';
import { ComicPanel } from './components/ComicPanel';
import { SpeechBubble } from './components/SpeechBubble';
import { QuestionBox } from './components/QuestionBox';
import { OfficeFloorplan } from './components/OfficeFloorplan';
import { ShieldAlert, Trophy, RotateCcw, BookOpen, FileText, Medal, Lightbulb, AlertOctagon, Activity } from 'lucide-react';

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [activeTab, setActiveTab] = useState<'inventory' | 'vault' | 'review'>('inventory');
  const [showGlossary, setShowGlossary] = useState(false);
  const [showQuickTips, setShowQuickTips] = useState(false);
  const [isPanicMode, setIsPanicMode] = useState(false);
  const [randomTips, setRandomTips] = useState<string[]>([]);
  const [showResetModal, setShowResetModal] = useState(false);
  const [currentFact, setCurrentFact] = useState(() => SOC2_FACTS[Math.floor(Math.random() * SOC2_FACTS.length)]);
  const [viewingScenarioId, setViewingScenarioId] = useState<number | null>(null);
  const [unlockedScenarioIds, setUnlockedScenarioIds] = useState<number[]>([]);
  const [answerHistory, setAnswerHistory] = useState<boolean[]>([]);
  const [streak, setStreak] = useState(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [penaltyPoints, setPenaltyPoints] = useState(0);
  const [isHintRevealed, setIsHintRevealed] = useState(false);
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('soc2_notes');
    return saved || "";
  });

  useEffect(() => {
    localStorage.setItem('soc2_notes', notes);
  }, [notes]);

  const scenario = scenarios[currentIdx];
  const dialogueSequence = scenario.dialogue || [{ character: scenario.character, text: scenario.narrative }];
  const progress = Math.round((currentIdx / scenarios.length) * 100);

  const questionsAnswered = currentIdx + (showFeedback ? 1 : 0);
  const wrongRate = questionsAnswered > 0 ? wrongAnswers / questionsAnswered : 0;
  const vulnerabilityPercentage = Math.min(100, Math.round(wrongRate * 100));

  let riskColor = "bg-[#6DFF8A]";
  let riskLabel = "SECURE";
  if (vulnerabilityPercentage > 0) { riskColor = "bg-[#A2D2FF]"; riskLabel = "LOW"; }
  if (vulnerabilityPercentage > 20) { riskColor = "bg-[#FFD600]"; riskLabel = "GUARDED"; }
  if (vulnerabilityPercentage > 40) { riskColor = "bg-[#FF9F1C]"; riskLabel = "ELEVATED"; }
  if (vulnerabilityPercentage > 60) { riskColor = "bg-red-500"; riskLabel = "HIGH"; }
  if (vulnerabilityPercentage > 80) { riskColor = "bg-red-700"; riskLabel = "CRITICAL"; }

  const handleSelect = (choice: Choice) => {
    setSelectedChoice(choice);
    setShowFeedback(true);
    
    let newStreak = streak;
    let newScore = score;
    let newlyUnlocked = [...unlockedAchievements];

    if (choice.isCorrect) {
      newScore += 1;
      setScore(newScore);
      newStreak += 1;
      setStreak(newStreak);

      if (!unlockedScenarioIds.includes(scenario.id)) {
        setUnlockedScenarioIds(prev => [...prev, scenario.id]);
      }

      if (!newlyUnlocked.includes('first_blood')) newlyUnlocked.push('first_blood');
      if (newStreak === 3 && !newlyUnlocked.includes('streak_3')) newlyUnlocked.push('streak_3');
      if (newStreak === 5 && !newlyUnlocked.includes('streak_5')) newlyUnlocked.push('streak_5');
      if (newScore === 5 && currentIdx === 4 && !newlyUnlocked.includes('flawless_5')) newlyUnlocked.push('flawless_5');
    } else {
      setStreak(0);
      setWrongAnswers(w => w + 1);
    }

    if (currentIdx === Math.floor(scenarios.length / 2) && !newlyUnlocked.includes('halfway')) {
      newlyUnlocked.push('halfway');
    }

    setUnlockedAchievements(newlyUnlocked);
    setAnswerHistory(prev => [...prev, choice.isCorrect]);
  };

  const handleHint = () => {
    if (!isHintRevealed) {
      setIsHintRevealed(true);
      setPenaltyPoints(p => p + 1);
    }
  };

  const handleNextDialogue = () => {
    if (dialogueIdx < dialogueSequence.length - 1) {
      setDialogueIdx(i => i + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < scenarios.length - 1) {
      setCurrentIdx(i => i + 1);
      setShowFeedback(false);
      setSelectedChoice(null);
      setIsHintRevealed(false);
      setDialogueIdx(0);
      setCurrentFact(SOC2_FACTS[Math.floor(Math.random() * SOC2_FACTS.length)]);
    } else {
      setIsFinished(true);
      setActiveTab('review');
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setScore(0);
    setShowFeedback(false);
    setSelectedChoice(null);
    setIsFinished(false);
    setUnlockedScenarioIds([]);
    setAnswerHistory([]);
    setStreak(0);
    setUnlockedAchievements([]);
    setPenaltyPoints(0);
    setWrongAnswers(0);
    setIsHintRevealed(false);
    setDialogueIdx(0);
    setNotes("");
    setActiveTab('inventory');
  };

  const finalCalculatedScore = Math.max(0, score - penaltyPoints);
  const percentage = Math.round((finalCalculatedScore / scenarios.length) * 100);
  let rank = "Junior Analyst";
  let nextRankThreshold = 60;
  let nextRankName = "Capable Assessor";
  let prevThreshold = 0;

  if (percentage >= 100) {
    rank = "Grandmaster Auditor";
    nextRankThreshold = 100;
    nextRankName = "Max Rank";
    prevThreshold = 100;
  } else if (percentage >= 80) {
    rank = "Senior Compliance Officer";
    nextRankThreshold = 100;
    nextRankName = "Grandmaster Auditor";
    prevThreshold = 80;
  } else if (percentage >= 60) {
    rank = "Capable Assessor";
    nextRankThreshold = 80;
    nextRankName = "Senior Compliance Officer";
    prevThreshold = 60;
  }

  const rankProgress = percentage >= 100 ? 100 : ((percentage - prevThreshold) / (nextRankThreshold - prevThreshold)) * 100;

  return (
    <div className="min-h-screen bg-[#FFFBE6] flex flex-col font-sans text-black overflow-hidden border-[12px] border-black m-2 md:m-4 rounded-xl">
      <header className="bg-[#FFD600] border-b-8 border-black p-6 flex flex-col md:flex-row justify-between items-center z-10 relative print:hidden">
        <div className="flex items-center gap-4">
           <div className="w-16 h-16 bg-cyan-400 border-4 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
             <ShieldAlert size={36} className="text-black" strokeWidth={2} />
           </div>
           <div>
             <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">TrustGuard: SOC 2 Mastery</h1>
             <p className="text-sm md:text-lg font-bold mt-1 uppercase tracking-widest">Mission: Trust Services Mastery</p>
           </div>
        </div>
        <div className="flex flex-col items-end mt-4 md:mt-0 w-full md:w-64">
          <div className="bg-black text-white px-4 py-1 text-lg md:text-xl font-black uppercase transform skew-x-[-10deg] mb-2 self-end">
            PANEL {currentIdx + 1} / {scenarios.length}
          </div>
          <div className="w-full border-4 border-black bg-white h-6 relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform skew-x-[-10deg]">
            <div className="bg-[#6DFF8A] h-full border-r-4 border-black transition-all duration-500 ease-in-out" style={{ width: `${progress}%` }}></div>
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black uppercase tracking-widest mix-blend-difference text-white">
              {progress}% COMPLETE
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-0 overflow-y-auto">
        <div className="md:col-span-8 border-r-0 md:border-r-8 border-black flex flex-col print:w-full print:border-none print:col-span-12">
          {activeTab === 'review' ? (
            <div className="flex-1 overflow-y-auto bg-white p-4 md:p-8">
              <div className="max-w-4xl mx-auto border-4 md:border-8 border-black p-4 md:p-8 bg-[#FFFBE6] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] print:border-0 print:shadow-none print:bg-white print:p-0">
                <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-8">
                  <h1 className="text-2xl md:text-4xl font-black uppercase italic">TrustGuard Cheat Sheet</h1>
                  <button onClick={() => window.print()} className="bg-white border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none print:hidden flex items-center gap-2 font-black uppercase text-sm">
                    Print
                  </button>
                </div>
                {scenarios.map(s => (
                  <div key={s.id} className="mb-6 border-b-2 border-black pb-6 last:border-0">
                    <h2 className="text-xl md:text-2xl font-black uppercase mb-2">{s.chapterTitle}</h2>
                    <h3 className="text-lg font-bold text-blue-700 mb-2">{s.principle}</h3>
                    <p className="text-base font-medium mb-4">{s.principleSummary}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : isFinished ? (
            <div className="flex-1 flex items-center justify-center bg-white p-8 print:hidden">
              <div className="max-w-3xl w-full text-center">
                <Trophy size={100} className="mx-auto text-[#FFD600] mb-6 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]" />
                <h1 className="font-black italic tracking-tighter uppercase text-4xl md:text-6xl mb-4">SIMULATION COMPLETE!</h1>
                <p className="text-xl md:text-2xl font-bold mb-8 uppercase">You survived the TrustGuard Gauntlet!</p>
                
                <div className="bg-[#A2D2FF] border-4 border-black p-6 mb-8 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transform -rotate-2">
                  <p className="font-black text-2xl md:text-4xl mb-2 uppercase">Final Score: {finalCalculatedScore} / {scenarios.length}</p>
                  {penaltyPoints > 0 && <p className="text-sm font-bold text-red-700 uppercase mb-2">(-{penaltyPoints} Mentor Penalties)</p>}
                  <p className="text-xl font-bold">Accuracy: {percentage}%</p>
                </div>
      
                <div className="mt-4 flex flex-col items-center gap-4">
                  <button 
                    onClick={() => setActiveTab('review')}
                    className="bg-[#6DFF8A] text-xl font-black uppercase border-4 border-black px-8 py-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3 hover:bg-black hover:text-[#6DFF8A] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all"
                  >
                    <FileText size={28} />
                    VIEW CHEAT SHEET
                  </button>
                  <button 
                    onClick={() => setShowResetModal(true)}
                    className="bg-white text-lg font-black uppercase border-4 border-black px-6 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3 hover:bg-black hover:text-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all"
                  >
                    <RotateCcw size={24} />
                    PLAY AGAIN
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <ComicPanel key={currentIdx} title={scenario.chapterTitle} className="animate-page-turn">
              {dialogueSequence.slice(0, dialogueIdx + 1).map((d, i) => (
                <SpeechBubble 
                  key={`${currentIdx}-${i}`}
                  character={d.character} 
                  text={d.text} 
                  direction={i % 2 === 0 ? "left" : "right"}
                  isSpeaking={i === dialogueIdx && !showFeedback}
                />
              ))}

              {dialogueIdx < dialogueSequence.length - 1 ? (
                <div className="flex justify-end mt-4 mb-8">
                  <button 
                    onClick={handleNextDialogue}
                    className="bg-white border-4 border-black px-6 py-2 font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                  >
                    Continue Dialogue ➔
                  </button>
                </div>
              ) : (
                <>
                  <QuestionBox 
                    question={scenario.question}
                    choices={scenario.choices}
                    onSelect={handleSelect}
                    selectedChoiceId={selectedChoice?.id || null}
                    showFeedback={showFeedback}
                    hint={scenario.hint}
                    isHintRevealed={isHintRevealed}
                    onHint={handleHint}
                  />

                  {showFeedback && selectedChoice && (
                    <div className="mt-8 animate-in fade-in slide-in-from-bottom-4">
                      <div className={`border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative ${selectedChoice.isCorrect ? 'bg-[#6DFF8A]' : 'bg-[#FF7BB0]'}`}>
                        <div className={`absolute top-2 left-2 px-3 py-1 font-black uppercase text-xs border-2 border-black bg-black text-white`}>
                          {selectedChoice.isCorrect ? 'SUCCESS' : 'FAILURE'}
                        </div>
                        <p className="text-xl font-bold mt-6 italic">
                          {selectedChoice.feedback}
                        </p>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button 
                          onClick={handleNext}
                          className="bg-white text-xl font-black uppercase border-4 border-black px-8 py-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center gap-2"
                        >
                          NEXT PANEL ➔
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </ComicPanel>
          )}
        </div>
        
        <div className="md:col-span-4 bg-[#FF9F1C] flex flex-col border-t-8 md:border-t-0 border-black print:hidden">
          <div className="p-0 border-b-4 border-black bg-white flex">
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`flex-1 p-3 font-black uppercase text-xs sm:text-sm tracking-tight flex items-center justify-center gap-1 transition-colors ${activeTab === 'inventory' ? 'bg-[#FF9F1C] border-b-4 border-black -mb-[4px] z-10' : 'hover:bg-gray-100 border-b-4 border-transparent'}`}
            >
              <FileText size={16} />
              Case File
            </button>
            <button 
              onClick={() => setActiveTab('vault')}
              className={`flex-1 p-3 font-black uppercase text-xs sm:text-sm tracking-tight flex items-center justify-center gap-1 border-l-4 border-black transition-colors ${activeTab === 'vault' ? 'bg-[#FF9F1C] border-b-4 border-black -mb-[4px] z-10' : 'hover:bg-gray-100 border-b-4 border-transparent'}`}
            >
              <BookOpen size={16} />
              Vault
            </button>
            {isFinished && (
              <button 
                onClick={() => setActiveTab('review')}
                className={`flex-1 p-3 font-black uppercase text-xs sm:text-sm tracking-tight flex items-center justify-center gap-1 border-l-4 border-black transition-colors ${activeTab === 'review' ? 'bg-[#FF9F1C] border-b-4 border-black -mb-[4px] z-10' : 'hover:bg-gray-100 border-b-4 border-transparent'}`}
              >
                <Trophy size={16} />
                Review
              </button>
            )}
          </div>
          
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {activeTab === 'review' ? (
              <div className="bg-[#FFFDE7] border-4 border-black p-4 rotate-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
                 <h3 className="font-black text-xl uppercase mb-2">Graduation Day!</h3>
                 <p className="font-bold text-sm mb-4">You have completed the simulation and unlocked the final SOC 2 cheat sheet.</p>
                 <button onClick={() => window.print()} className="bg-[#6DFF8A] border-4 border-black p-3 font-black uppercase w-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">Print Cheat Sheet</button>
              </div>
            ) : activeTab === 'inventory' ? (
              <>
                <OfficeFloorplan currentScenarioIdx={currentIdx} />
                <div className="bg-[#FFFDE7] border-4 border-black p-3 rotate-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h4 className="font-black text-sm uppercase mb-1 text-blue-600 underline decoration-2">Trust Service Criteria</h4>
                  <ul className="text-xs font-bold space-y-2 mt-2">
                    {[
                      { label: '✅ SECURITY (Required)', desc: 'The foundation of SOC 2. Protects against unauthorized access, both physical and logical.' },
                      { label: '⏳ AVAILABILITY', desc: 'Ensures the system is available for operation and use as committed or agreed.' },
                      { label: '⏳ PROCESSING INTEGRITY', desc: 'System processing is complete, valid, accurate, timely, and authorized.' },
                      { label: '🔒 CONFIDENTIALITY', desc: 'Information designated as confidential is protected as committed or agreed.' },
                      { label: '🛡️ PRIVACY', desc: 'Personal information is collected, used, retained, disclosed, and disposed of appropriately.' }
                    ].map(item => (
                      <li key={item.label} className="relative group cursor-help w-max">
                        {item.label}
                        <div className="hidden group-hover:block absolute bottom-full left-0 mb-3 w-48 bg-white border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-[100] text-xs font-medium normal-case leading-tight text-black before:content-[''] before:absolute before:top-full before:left-4 before:border-[8px] before:border-transparent before:border-t-black after:content-[''] after:absolute after:top-full after:left-[19px] after:-mt-[4px] after:border-[5px] after:border-transparent after:border-t-white">
                          {item.desc}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => setShowGlossary(true)}
                  className="w-full bg-[#A2D2FF] border-4 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-between"
                >
                  <span className="font-black uppercase">Open Glossary</span>
                  <BookOpen size={20} />
                </button>

                <button 
                  onClick={() => {
                    const shuffled = [...AUDITOR_PRO_TIPS].sort(() => 0.5 - Math.random());
                    setRandomTips(shuffled.slice(0, 3));
                    setShowQuickTips(true);
                  }}
                  className="w-full bg-[#FFD600] border-4 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-between"
                >
                  <span className="font-black uppercase">Quick Tips</span>
                  <Lightbulb size={20} />
                </button>

                <button 
                  onClick={() => {
                    setIsPanicMode(true);
                    setTimeout(() => setIsPanicMode(false), 3000);
                  }}
                  className="w-full bg-red-500 text-white border-4 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-between animate-pulse"
                >
                  <span className="font-black uppercase">Panic Button</span>
                  <AlertOctagon size={20} />
                </button>
                
                <div className="bg-[#FFFDE7] border-4 border-black p-3 -rotate-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h4 className="font-black text-sm uppercase mb-1 text-red-600 underline decoration-2">Current Status</h4>
                  <p className="text-xs font-bold leading-tight flex justify-between items-center mb-3">
                    <span>Score: <span className="text-lg">{score}</span> / {scenarios.length}</span>
                    {penaltyPoints > 0 && <span className="text-red-500">- {penaltyPoints} Penalties</span>}
                  </p>
                  
                  <h4 className="font-black text-xs uppercase mb-1 flex items-center justify-between">
                    <span>System Vulnerability</span>
                    <ShieldAlert size={14} className={vulnerabilityPercentage > 50 ? "text-red-600 animate-pulse" : ""} />
                  </h4>
                  <div className="h-6 border-4 border-black bg-gray-200 relative overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${riskColor}`} style={{ width: `${vulnerabilityPercentage}%` }}></div>
                    <div className={`absolute inset-0 flex items-center justify-center text-[10px] font-black ${vulnerabilityPercentage > 50 ? 'text-white mix-blend-difference' : 'text-black'}`}>
                      {riskLabel} - {vulnerabilityPercentage}%
                    </div>
                  </div>
                </div>
                
                <div className="bg-white border-4 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col flex-1 min-h-[150px]">
                  <h4 className="font-black text-sm uppercase mb-2 text-black underline decoration-2">Agent Notepad</h4>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Jot down key SOC 2 takeaways here..."
                    className="w-full flex-1 border-2 border-dashed border-gray-400 p-2 text-sm font-bold resize-none focus:outline-none focus:border-black focus:border-solid bg-yellow-50"
                  />
                </div>
                
                <div className="bg-black text-green-400 p-4 font-mono text-[10px] sm:text-xs border-4 border-white h-48 flex flex-col justify-end shrink-0">
                  <div>{">"} SIM_LOAD_COMPLETE</div>
                  <div>{">"} MODULE: {String(currentIdx + 1).padStart(2, '0')}_SCENARIO</div>
                  <div>{">"} STATUS: {showFeedback ? "EVALUATING" : "AWAITING_INPUT"}</div>
                  <div className="animate-pulse mt-2 inline-block">_</div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Trophy size={20} className="text-[#FFD600] drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" />
                      <h4 className="font-black text-sm uppercase">Auditor Rank</h4>
                    </div>
                    <span className="text-xs font-black bg-black text-white px-2 py-0.5">{rank}</span>
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] font-black uppercase mb-1">
                      <span>Progress</span>
                      <span>{percentage >= 100 ? 'MAX RANK' : `Next: ${nextRankName}`}</span>
                    </div>
                    <div className="h-4 border-2 border-black bg-gray-200 w-full relative overflow-hidden">
                      <div className="h-full bg-[#6DFF8A] border-r-2 border-black transition-all duration-500" style={{ width: `${rankProgress}%` }}></div>
                    </div>
                    <p className="text-[10px] font-bold mt-1 text-right text-gray-600">Total Accuracy: {percentage}%</p>
                  </div>
                </div>

                <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 mb-2">
                    <Medal size={24} className="text-yellow-500" />
                    <h4 className="font-black text-lg uppercase">Achievements</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {ACHIEVEMENTS.map(achievement => {
                      const isUnlocked = unlockedAchievements.includes(achievement.id);
                      return (
                        <div key={achievement.id} className={`border-2 border-black p-2 flex flex-col items-center justify-center text-center ${isUnlocked ? achievement.color : 'bg-gray-200 opacity-50 grayscale'}`}>
                          <span className="text-2xl mb-1">{achievement.icon}</span>
                          <span className="font-black text-[10px] uppercase leading-tight">{achievement.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h4 className="font-black text-lg uppercase mb-2">Knowledge Vault</h4>
                  <p className="text-xs font-bold mb-4">Unlocked SOC 2 principles from your correct answers.</p>
                  
                  {unlockedScenarioIds.length > 0 && (
                    <div className="mb-6 bg-[#f0f9ff] border-4 border-blue-600 p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <h5 className="font-black text-sm uppercase text-blue-800 mb-2 border-b-2 border-blue-200 pb-1 flex items-center gap-2">
                        <FileText size={16} />
                        Captain's Log: Chapter Summary
                      </h5>
                      <div className="font-mono text-[11px] leading-relaxed text-blue-900">
                        {(() => {
                           const lastId = unlockedScenarioIds[unlockedScenarioIds.length - 1];
                           const lastScenario = scenarios.find(s => s.id === lastId);
                           if (!lastScenario) return null;
                           return (
                             <>
                               <p className="mb-2">
                                 <span className="font-bold">STARDATE {new Date().getFullYear()}{String(new Date().getMonth() + 1).padStart(2, '0')}.{String(new Date().getDate()).padStart(2, '0')}:</span> We have successfully navigated <span className="font-bold">"{lastScenario.chapterTitle}"</span>.
                               </p>
                               <p className="mb-2">
                                 Our encounter with <span className="font-bold">{lastScenario.character}</span> yielded critical intelligence regarding <span className="font-bold bg-blue-200 px-1">{lastScenario.principle}</span>.
                               </p>
                               <p>
                                 The crew has internalized the core directive: <span className="italic">"{lastScenario.principleSummary}"</span> We remain vigilant. End log.
                               </p>
                             </>
                           );
                        })()}
                      </div>
                    </div>
                  )}

                  {unlockedScenarioIds.length === 0 ? (
                    <div className="text-center p-6 border-4 border-dashed border-gray-300 text-gray-500 font-bold italic text-sm">
                      Answer questions correctly to unlock principles!
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
                      {scenarios.filter(s => unlockedScenarioIds.includes(s.id)).map(unlocked => (
                        <button 
                          key={unlocked.id} 
                          onClick={() => setViewingScenarioId(unlocked.id)}
                          className="w-full text-left border-l-4 border-blue-500 border-t-2 border-r-2 border-b-2 border-transparent hover:border-black pl-3 py-2 bg-blue-50 transition-all cursor-pointer shadow-sm hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                        >
                          <p className="text-xs font-black uppercase text-blue-700">{unlocked.principle}</p>
                          <p className="text-[11px] font-bold leading-tight mt-1 text-gray-800">{unlocked.chapterTitle}</p>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 border-t-4 border-black pt-4">
                    <h5 className="font-black text-sm uppercase mb-3 flex items-center gap-2">
                      <Activity size={16} />
                      Consistency Bonus
                    </h5>
                    <div className="flex justify-between items-end h-20 border-b-4 border-l-4 border-black p-2 gap-2 bg-[#f0f0f0] relative">
                      {Array.from({ length: 5 }).map((_, i) => {
                        const recentHistory = answerHistory.slice(-5);
                        const entry = i < 5 - recentHistory.length ? undefined : recentHistory[i - (5 - recentHistory.length)];
                        
                        let height = '5%';
                        let bgColor = 'bg-gray-300';
                        if (entry === true) { height = '100%'; bgColor = 'bg-[#6DFF8A]'; }
                        if (entry === false) { height = '20%'; bgColor = 'bg-red-500'; }
                        
                        return (
                          <div key={i} className="flex-1 flex flex-col justify-end items-center h-full relative">
                            <div className={`w-full ${bgColor} border-2 border-black transition-all duration-300`} style={{ height }}></div>
                            {entry === true && <span className="text-[10px] font-black absolute -top-5 text-green-700">✓</span>}
                            {entry === false && <span className="text-[10px] font-black absolute -top-5 text-red-600">✗</span>}
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-[10px] font-bold mt-2 text-center text-gray-500 uppercase">Recent Performance (Last 5)</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-white border-t-4 border-black">
            <button 
              onClick={() => setShowResetModal(true)}
              className="w-full bg-red-500 text-white border-4 border-black p-2 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={20} />
              Reset Progress
            </button>
          </div>
        </div>
      </main>
      
      <footer className="bg-white border-t-8 border-black flex flex-col print:hidden">
        <div className="bg-[#A2D2FF] border-b-4 border-black p-3 flex items-start sm:items-center gap-3">
           <div className="bg-black text-white font-black uppercase text-[10px] px-2 py-1 whitespace-nowrap hidden sm:block">Daily Fact</div>
           <Lightbulb size={16} className="shrink-0 sm:hidden" />
           <p className="text-xs font-bold leading-tight flex-1">
              <span className="sm:hidden font-black uppercase mr-1">Daily Fact:</span>
              {currentFact}
           </p>
        </div>
        <div className="p-3 flex justify-between items-center px-6">
          <div className="flex gap-4 items-center">
            <span className="text-xs font-black">© 2026 DATA SEC COMICS</span>
            <span className="text-xs font-black text-gray-400 hidden sm:inline">|</span>
            <span className="text-xs font-black uppercase hidden sm:inline">Manual Dependency-Free Mode: [ON]</span>
          </div>
          <div className="text-xs font-black bg-black text-white px-2 py-0.5">PAGE {currentIdx + 1}</div>
        </div>
      </footer>

      {showGlossary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border-8 border-black p-6 md:p-8 max-w-2xl w-full max-h-[80vh] flex flex-col shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative rounded-3xl">
            <div className="absolute -bottom-8 left-12 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[32px] border-t-black">
              <div className="absolute -top-[36px] -left-[10px] w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[18px] border-t-white"></div>
            </div>

            <button 
              onClick={() => setShowGlossary(false)}
              className="absolute -top-4 -right-4 bg-red-500 text-white w-10 h-10 flex items-center justify-center font-black text-xl border-4 border-black rounded-full hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              X
            </button>
            
            <div className="flex items-center gap-3 mb-6">
              <BookOpen size={32} />
              <h2 className="text-4xl font-black italic uppercase tracking-tighter underline decoration-4 decoration-[#6DFF8A]">SOC 2 Glossary</h2>
            </div>
            <div className="overflow-y-auto flex-1 pr-4 space-y-4">
              {glossary.map((item, idx) => (
                <div key={idx} className="border-b-2 border-dashed border-gray-300 pb-4">
                  <h4 className="font-black text-lg uppercase bg-yellow-200 inline-block px-2 border-2 border-black -skew-x-6">{item.term}</h4>
                  <p className="text-sm font-bold text-gray-800 leading-snug mt-2">{item.definition}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border-8 border-black p-6 md:p-8 max-w-md w-full flex flex-col shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-3xl relative">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-red-600 mb-4 flex items-center gap-2">
              <ShieldAlert size={32} />
              Warning!
            </h2>
            <p className="text-lg font-bold mb-6 leading-tight">
              Are you sure you want to reset your progress? This will permanently erase your <span className="text-red-600 underline">Agent Notepad</span> and clear your <span className="text-blue-600 underline">Knowledge Vault</span>!
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowResetModal(false)}
                className="flex-1 bg-gray-300 border-4 border-black p-3 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  handleRestart();
                  setShowResetModal(false);
                }}
                className="flex-1 bg-red-500 text-white border-4 border-black p-3 font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {viewingScenarioId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border-8 border-black p-6 md:p-8 max-w-2xl w-full max-h-[80vh] flex flex-col shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative rounded-3xl">
            <button 
              onClick={() => setViewingScenarioId(null)}
              className="absolute -top-4 -right-4 bg-red-500 text-white w-10 h-10 flex items-center justify-center font-black text-xl border-4 border-black rounded-full hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10"
            >
              X
            </button>
            
            {(() => {
              const vs = scenarios.find(s => s.id === viewingScenarioId);
              if (!vs) return null;
              
              const dialogueSeq = vs.dialogue || [{ character: vs.character, text: vs.narrative }];
              
              return (
                <div className="flex flex-col h-full">
                  <h2 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter border-b-4 border-black pb-4 mb-6 text-blue-700">
                    {vs.chapterTitle}
                  </h2>
                  
                  <div className="overflow-y-auto flex-1 pr-2 space-y-6">
                    <div className="space-y-4">
                      {dialogueSeq.map((d, i) => (
                        <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'items-start' : 'items-end'}`}>
                          <span className="text-xs font-black uppercase mb-1 bg-black text-white px-2 py-0.5 inline-block">{d.character}</span>
                          <div className={`p-3 border-2 border-black max-w-[85%] text-sm font-bold ${i % 2 === 0 ? 'bg-white rounded-tr-xl rounded-b-xl' : 'bg-gray-100 rounded-tl-xl rounded-b-xl'}`}>
                            {d.text}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-yellow-50 border-4 border-black p-4 mt-8 rotate-1">
                      <h4 className="font-black uppercase mb-2 text-red-600 underline">Key Takeaway</h4>
                      <p className="font-bold text-sm leading-relaxed">{vs.principleSummary}</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {showQuickTips && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border-8 border-black p-6 md:p-8 max-w-md w-full flex flex-col shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-3xl relative">
            <button 
              onClick={() => setShowQuickTips(false)}
              className="absolute -top-4 -right-4 bg-[#FFD600] text-black w-10 h-10 flex items-center justify-center font-black text-xl border-4 border-black rounded-full hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10"
            >
              X
            </button>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-[#FF9F1C] mb-6 flex items-center gap-2">
              <Lightbulb size={32} />
              Quick Tips
            </h2>
            <div className="space-y-4">
              {randomTips.map((tip, idx) => (
                <div key={idx} className="bg-blue-50 border-4 border-black p-4 relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
                  <div className="absolute -top-3 -left-3 bg-black text-white w-6 h-6 flex items-center justify-center font-black text-xs border-2 border-black rounded-full">
                    {idx + 1}
                  </div>
                  <p className="font-bold text-sm leading-tight text-gray-800">{tip}</p>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setShowQuickTips(false)}
              className="mt-6 w-full bg-black text-white border-4 border-black p-3 font-black uppercase shadow-[4px_4px_0px_0px_rgba(255,214,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              Got it, thanks!
            </button>
          </div>
        </div>
      )}

      {isPanicMode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none bg-red-600/50 mix-blend-hard-light animate-pulse backdrop-invert">
          <div className="bg-black text-red-500 border-8 border-red-500 p-8 transform rotate-3 scale-110 sm:scale-150 shadow-[0_0_50px_rgba(255,0,0,1)] text-center w-[90%] max-w-xl">
            <h1 className="text-4xl sm:text-6xl font-black uppercase mb-4 tracking-tighter flex items-center justify-center gap-4">
              <AlertOctagon size={48} className="animate-spin" />
              SYSTEM OVERRIDE
            </h1>
            <div className="bg-red-950 p-4 border-4 border-red-700">
              <p className="text-xl sm:text-2xl font-bold font-mono">
                "REMAIN CALM. THE AUDITOR CAN SMELL FEAR. REVIEW YOUR ACCESS LOGS IMMEDIATELY."
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

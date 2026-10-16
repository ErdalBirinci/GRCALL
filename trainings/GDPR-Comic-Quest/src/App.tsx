import React, { useState, useEffect, useMemo } from 'react';
import { storyData } from './data/story';
import { ComicPanel } from './components/ComicPanel';
import { QuizModule } from './components/Quiz';
import { EvidenceLocker } from './components/EvidenceLocker';
import { ComplianceMeter } from './components/ComplianceMeter';
import { ComplianceLog, DecisionLogEntry } from './components/ComplianceLog';
import { RiskAlertOverlay } from './components/RiskAlertOverlay';
import { ArticleVisualizer } from './components/ArticleVisualizer';
import { MythbusterOverlay } from './components/MythbusterOverlay';
import { StoryMapOverlay } from './components/StoryMapOverlay';
import { PolicySandboxOverlay } from './components/PolicySandboxOverlay';
import { DailyChallengeOverlay } from './components/DailyChallengeOverlay';
import { myths } from './data/myths';
import { BookOpen, Clock, Award, ShieldAlert, BookText, ChevronRight, FolderOpen, ClipboardList, Gavel, Map, Scale, AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CharacterType, EmployeeRole } from './types';

const BADGES: Record<string, { title: string, icon: string, desc: string }> = {
  "ch1": { title: "Principle Protector", icon: "🛡️", desc: "Mastered the core processing principles." },
  "ch2": { title: "Consent Champion", icon: "✅", desc: "Navigated the strict rules of user consent." },
  "ch_mkt_1": { title: "Source Verifier", icon: "📢", desc: "Secured lawful basis for third-party marketing leads." },
  "ch_it_1": { title: "Shadow Ban", icon: "🔒", desc: "Eliminated shadow IT and enforced encryption." },
  "ch3": { title: "Breach Responder", icon: "🚨", desc: "Successfully managed a data breach crisis." },
  "ch4": { title: "Rights Defender", icon: "⚖️", desc: "Honored data subject rights flawlessly." },
  "ch5": { title: "Category Sentinel", icon: "👁️", desc: "Protected special category biometric data." },
  "ch6": { title: "DPIA Master", icon: "📋", desc: "Conducted impact assessments for high risk data." },
  "ch7": { title: "Processor Police", icon: "🤝", desc: "Secured a compliant Data Processing Agreement." },
  "ch8": { title: "Audit Ace", icon: "🏆", desc: "Passed the Supervisory Authority audit." },
  "scholar": { title: "GDPR Scholar", icon: "📚", desc: "Collected all referenced GDPR articles." },
  "policy_pro": { title: "Policy Pro", icon: "⚖️", desc: "Drafted a compliant DPA in the sandbox." },
};

function App() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [dialogIndex, setDialogIndex] = useState(0);
  const [mode, setMode] = useState<'intro' | 'reading' | 'story' | 'quiz' | 'recap' | 'certificate'>('intro');
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [timeSpentMs, setTimeSpentMs] = useState(0);
  const [isEvidenceLockerOpen, setIsEvidenceLockerOpen] = useState(false);
  const [isComplianceLogOpen, setIsComplianceLogOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);
  const [isLegalMode, setIsLegalMode] = useState(false);
  const [employeeRole, setEmployeeRole] = useState<EmployeeRole | null>(null);
  const [complianceScore, setComplianceScore] = useState(50);
  const [hasMadeChoice, setHasMadeChoice] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [decisionLogs, setDecisionLogs] = useState<DecisionLogEntry[]>([]);
  const [riskAlert, setRiskAlert] = useState<{ isOpen: boolean; feedback: string }>({ isOpen: false, feedback: '' });
  const [mythIndex, setMythIndex] = useState(0);
  const [isMythbusterOpen, setIsMythbusterOpen] = useState(false);
  const [encounteredArticles, setEncounteredArticles] = useState<string[]>([]);
  const [isDailyChallengeOpen, setIsDailyChallengeOpen] = useState(false);

  useEffect(() => {
    // Check if daily challenge needs to be shown today
    const today = new Date().toISOString().split('T')[0];
    const lastDaily = localStorage.getItem('lastDailyChallengeDate');
    if (lastDaily !== today) {
      setIsDailyChallengeOpen(true);
    }
  }, []);

  const activeChapters = useMemo(() => {
    return storyData.filter(c => !c.roles || !employeeRole || c.roles.includes(employeeRole));
  }, [employeeRole]);

  const unlockedCharacters = useMemo(() => {
    const unlocked = new Set<CharacterType>();
    for (let i = 0; i <= chapterIndex; i++) {
      const chapter = activeChapters[i];
      if (!chapter) break;
      const maxDialog = (i === chapterIndex && mode === 'story') ? dialogIndex : chapter.dialogs.length - 1;
      for (let j = 0; j <= maxDialog; j++) {
        if (chapter.dialogs[j]) {
          unlocked.add(chapter.dialogs[j].character);
        }
      }
    }
    return Array.from(unlocked);
  }, [chapterIndex, dialogIndex, mode, activeChapters]);

  const handleAnswerSubmit = (isCorrect: boolean) => {
    setComplianceScore(prev => {
      const newScore = isCorrect ? prev + 15 : prev - 15;
      return Math.max(0, Math.min(100, newScore));
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSpentMs(Date.now() - startTime);
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const currentChapter = activeChapters[chapterIndex];

  // Track articles when entering a new chapter
  useEffect(() => {
    if (currentChapter && currentChapter.deepDive?.title) {
      setEncounteredArticles(prev => {
        if (!prev.includes(currentChapter.deepDive.title)) {
          const newArticles = [...prev, currentChapter.deepDive.title];
          
          // Check for Scholar badge
          const totalArticles = new Set(storyData.map(c => c.deepDive.title)).size;
          if (newArticles.length >= totalArticles && !earnedBadges.includes('scholar')) {
            setEarnedBadges(b => [...b, 'scholar']);
          }
          
          return newArticles;
        }
        return prev;
      });
    }
  }, [currentChapter, earnedBadges]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleNextDialog = () => {
    if (dialogIndex < currentChapter.dialogs.length - 1) {
      setDialogIndex(dialogIndex + 1);
      setHasMadeChoice(false);
    } else {
      setMode('quiz');
      setHasMadeChoice(false);
    }
  };

  const handleQuizComplete = () => {
    if (complianceScore >= 80 && !earnedBadges.includes(currentChapter.id)) {
      setEarnedBadges(prev => [...prev, currentChapter.id]);
    }
    
    setMode('recap');
  };

  const handleRecapComplete = () => {
    if ((chapterIndex + 1) % 2 === 1 && mythIndex < myths.length) {
      setIsMythbusterOpen(true);
      return;
    }

    proceedToNextChapter();
  };

  const proceedToNextChapter = () => {
    if (chapterIndex < activeChapters.length - 1) {
      setChapterIndex(chapterIndex + 1);
      setDialogIndex(0);
      setMode('reading');
    } else {
      setMode('certificate');
    }
  };

  const handleCloseMythbuster = () => {
    setIsMythbusterOpen(false);
    setMythIndex(prev => prev + 1);
    proceedToNextChapter();
  };

  const startTraining = (role: EmployeeRole) => {
    setEmployeeRole(role);
    setStartTime(Date.now());
    setMode('reading');
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-black font-sans flex flex-col selection:bg-[#FFF100]">
      {/* Top Header Bar */}
      <header className="h-20 bg-[#FFF100] border-b-8 border-black flex items-center justify-between px-4 md:px-8 z-50 sticky top-0">
        <div className="flex items-center gap-4">
          <div className="bg-black text-white px-4 py-1 skew-x-[-12deg] flex items-center gap-2">
            <ShieldAlert className="text-[#FF6600] shrink-0" size={24} />
            <span className="impact-text text-lg md:text-3xl tracking-tighter">GDPR: THE DATA CRUSADER</span>
          </div>
        </div>
        <div className="flex gap-4 md:gap-6 items-center">
          {mode !== 'intro' && (
            <>
              <ComplianceMeter score={complianceScore} />
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsMapOpen(true)}
                  className="flex items-center gap-2 bg-black text-white px-3 py-1 comic-border hover:bg-[#FF6600] transition-colors"
                >
                  <Map size={20} />
                  <span className="impact-text hidden xl:inline">MAP</span>
                </button>
                <button 
                  onClick={() => setIsSandboxOpen(true)}
                  className="flex items-center gap-2 bg-black text-white px-3 py-1 comic-border hover:bg-[#FF6600] transition-colors"
                >
                  <Scale size={20} />
                  <span className="impact-text hidden xl:inline">SANDBOX</span>
                </button>
                <button 
                  onClick={() => setIsLegalMode(!isLegalMode)}
                  className={`flex items-center gap-2 px-3 py-1 comic-border transition-colors ${isLegalMode ? 'bg-[#FF6600] text-white' : 'bg-black text-white hover:bg-[#FF6600]'}`}
                >
                  <Gavel size={20} />
                  <span className="impact-text hidden xl:inline">LEGAL MODE {isLegalMode ? 'ON' : 'OFF'}</span>
                </button>
                <button 
                  onClick={() => setIsComplianceLogOpen(true)}
                  className="flex items-center gap-2 bg-black text-white px-3 py-1 comic-border hover:bg-[#FF6600] transition-colors"
                >
                  <ClipboardList size={20} />
                  <span className="impact-text hidden md:inline">LOGS</span>
                </button>
                <button 
                  onClick={() => setIsEvidenceLockerOpen(true)}
                  className="flex items-center gap-2 bg-black text-white px-3 py-1 comic-border hover:bg-[#FF6600] transition-colors"
                >
                  <FolderOpen size={20} />
                  <span className="impact-text hidden md:inline">EVIDENCE</span>
                </button>
              </div>
            </>
          )}
          <div className="flex flex-col items-end">
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Session Time</span>
            <span className="impact-text text-xl md:text-2xl">{formatTime(timeSpentMs)}</span>
          </div>
          {mode !== 'intro' && mode !== 'certificate' && (
            <div className="hidden md:block w-48 h-6 bg-white border-4 border-black relative overflow-hidden">
              <div 
                className="absolute inset-0 bg-[#FF6600] border-r-4 border-black transition-all duration-500" 
                style={{ width: `${((chapterIndex + 1) / storyData.length) * 100}%` }}
              ></div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8 mt-4 md:mt-8 pb-20 bg-halftone">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, scale: 0.95, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.95, rotateY: -90 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
            style={{ transformPerspective: 1200 }}
          >
            {mode === 'intro' && (
          <div className="bg-white comic-border-lg p-10 text-center relative overflow-hidden flex flex-col gap-4">
            <div className="absolute top-0 right-0 bg-[#FF6600] text-white px-4 py-1 impact-text text-sm">ONBOARDING</div>
            <ShieldAlert size={80} className="mx-auto text-[#FF6600] mt-8 mb-4 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]" />
            <h2 className="impact-text text-5xl md:text-6xl mb-4 text-black tracking-wider">Welcome to DataCorp!</h2>
            <p className="font-sans text-2xl font-bold mb-6 max-w-2xl mx-auto leading-relaxed">
              You've just been hired at a fast-moving tech startup. Your mission? Don't let the CEO bankrupt the company with massive GDPR fines!
            </p>
            <div className="bg-[#FFF100] comic-border p-6 mb-8 text-left max-w-2xl mx-auto">
              <h3 className="impact-text text-2xl mb-4 text-black">Training Objectives:</h3>
              <ul className="font-sans font-bold text-lg space-y-3 list-none pl-0">
                <li className="flex gap-2 items-start"><span className="text-[#FF6600] font-black">▶</span> Understand the core principles of personal data (Article 5)</li>
                <li className="flex gap-2 items-start"><span className="text-[#FF6600] font-black">▶</span> Master the rules of user consent (Article 7)</li>
                <li className="flex gap-2 items-start"><span className="text-[#FF6600] font-black">▶</span> Learn data subject rights (Articles 15-22)</li>
                <li className="flex gap-2 items-start"><span className="text-[#FF6600] font-black">▶</span> Handle security breaches (Articles 32-34)</li>
                <li className="flex gap-2 items-start"><span className="text-[#FF6600] font-black">▶</span> Avoid catastrophic administrative fines (Article 83)</li>
              </ul>
            </div>
            
            <h3 className="impact-text text-3xl mb-4 text-black border-t-4 border-black pt-8">SELECT YOUR ROLE TO BEGIN</h3>
            <div className="flex flex-col md:flex-row gap-6 justify-center text-left">
              <div className="flex-1 border-4 border-black p-6 bg-blue-50 flex flex-col justify-between">
                <div>
                  <h4 className="impact-text text-2xl mb-2">Marketing Team</h4>
                  <p className="font-sans font-bold text-gray-700 mb-4">Focus on customer acquisition, campaigns, and lead generation.</p>
                  <div className="bg-white border-2 border-black p-4 mb-6">
                    <h5 className="font-bold font-sans uppercase text-sm mb-2 text-[#FF6600]">Role-Specific Challenges:</h5>
                    <ul className="list-none pl-0 space-y-2 text-sm font-sans font-bold">
                      <li className="flex gap-2"><AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" /> Buying third-party leads</li>
                      <li className="flex gap-2"><AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" /> Email campaign consent</li>
                      <li className="flex gap-2"><AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" /> Tracking pixels & cookies</li>
                    </ul>
                  </div>
                </div>
                <button
                  onClick={() => startTraining('marketing')}
                  className="bg-black hover:bg-[#FF6600] w-full text-white comic-border px-4 py-3 impact-text text-xl uppercase tracking-widest transition-transform hover:scale-105 active:scale-95"
                >
                  Join Marketing
                </button>
              </div>

              <div className="flex-1 border-4 border-black p-6 bg-purple-50 flex flex-col justify-between">
                <div>
                  <h4 className="impact-text text-2xl mb-2">IT Department</h4>
                  <p className="font-sans font-bold text-gray-700 mb-4">Focus on infrastructure, security, and data systems.</p>
                  <div className="bg-white border-2 border-black p-4 mb-6">
                    <h5 className="font-bold font-sans uppercase text-sm mb-2 text-[#FF6600]">Role-Specific Challenges:</h5>
                    <ul className="list-none pl-0 space-y-2 text-sm font-sans font-bold">
                      <li className="flex gap-2"><AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" /> Securing test environments</li>
                      <li className="flex gap-2"><AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" /> Encryption & Pseudonymisation</li>
                      <li className="flex gap-2"><AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" /> Handling data breaches</li>
                    </ul>
                  </div>
                </div>
                <button
                  onClick={() => startTraining('it')}
                  className="bg-[#FF6600] hover:bg-black w-full text-white comic-border px-4 py-3 impact-text text-xl uppercase tracking-widest transition-transform hover:scale-105 active:scale-95"
                >
                  Join IT
                </button>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => setIsDailyChallengeOpen(true)}
                className="bg-white hover:bg-gray-100 text-black border-4 border-black p-4 impact-text text-xl transition-transform hover:scale-105 active:scale-95 inline-flex items-center gap-2"
              >
                <Award size={24} className="text-[#FF6600]" /> 
                PLAY DAILY CHALLENGE
              </button>
            </div>
          </div>
        )}

        {mode === 'reading' && (
          <div className="bg-white comic-border-lg p-8 relative flex flex-col gap-4">
             <div className="absolute top-0 right-0 bg-black text-white px-4 py-1 impact-text text-sm">MISSION BRIEFING</div>
             <div className="flex items-center gap-4 mb-4 mt-4">
               <BookText size={40} className="text-[#FF6600]" />
               <h2 className="impact-text text-4xl text-black">Required Reading</h2>
             </div>
             <h3 className="font-sans font-black text-2xl mb-2">{currentChapter.deepDive.title}</h3>
             <div className="bg-[#FFF100] comic-border p-6 font-mono text-sm md:text-base leading-relaxed whitespace-pre-wrap mb-6">
               {currentChapter.deepDive.content}
             </div>
             {currentChapter.deepDive.title.includes('Data Subject Rights') && (
               <div className="mb-6">
                 <ArticleVisualizer />
               </div>
             )}
             <p className="font-sans font-bold text-xl mb-6 text-center text-gray-800">
               Read carefully. You will need this knowledge to survive DataCorp!
             </p>
             <button
              onClick={() => setMode('story')}
              className="w-full bg-[#FF6600] hover:bg-black text-white comic-border px-8 py-4 impact-text text-3xl flex justify-center items-center gap-3 transition-transform hover:scale-[1.02]"
            >
              Enter the Comic <ChevronRight size={32} />
            </button>
          </div>
        )}

        {mode === 'story' && (
          <div className="space-y-8">
            <div className="bg-black text-white comic-border p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-[#FFF100]"></div>
              <h2 className="impact-text text-3xl md:text-4xl tracking-widest mt-2">{currentChapter.title}</h2>
              <p className="font-sans font-bold text-[#FFF100] mt-2">{currentChapter.description}</p>
            </div>

            <div className="overflow-hidden py-4 min-h-[350px] flex items-center">
              <AnimatePresence mode="wait">
                <ComicPanel 
                  key={currentChapter.dialogs[dialogIndex].id} 
                  dialog={currentChapter.dialogs[dialogIndex]} 
                  isActive={true} 
                  isLegalMode={isLegalMode}
                  onChoiceSelect={(scoreChange, feedback, choiceText) => {
                    setComplianceScore(prev => Math.max(0, Math.min(100, prev + scoreChange)));
                    setHasMadeChoice(true);
                    setDecisionLogs(prev => [
                      ...prev,
                      {
                        chapterId: currentChapter.id,
                        chapterTitle: currentChapter.title,
                        decisionText: choiceText,
                        scoreChange,
                        timestamp: Date.now()
                      }
                    ]);
                    if (scoreChange < 0) {
                      setRiskAlert({ isOpen: true, feedback });
                    }
                  }}
                />
              </AnimatePresence>
            </div>

            <div className="flex justify-center mt-4">
              <button
                onClick={handleNextDialog}
                disabled={currentChapter.dialogs[dialogIndex].choices !== undefined && currentChapter.dialogs[dialogIndex].choices!.length > 0 && !hasMadeChoice}
                className={`comic-border px-10 py-4 impact-text text-2xl md:text-3xl tracking-widest transition-transform ${currentChapter.dialogs[dialogIndex].choices !== undefined && currentChapter.dialogs[dialogIndex].choices!.length > 0 && !hasMadeChoice ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#FFF100] hover:bg-white text-black hover:scale-105'}`}
              >
                {dialogIndex < currentChapter.dialogs.length - 1 ? 'Next Panel >>' : 'Take the Knowledge Check!'}
              </button>
            </div>
          </div>
        )}

        {mode === 'quiz' && (
          <QuizModule 
            questions={currentChapter.quiz} 
            onComplete={handleQuizComplete} 
            onAnswerSubmit={handleAnswerSubmit}
          />
        )}

        {mode === 'recap' && (
          <div className="bg-white comic-border-lg p-8 md:p-12 relative flex flex-col gap-6 w-full max-w-4xl mx-auto shadow-[12px_12px_0_0_#000]">
            <div className="flex items-center gap-4 mb-4 border-b-8 border-black pb-4">
              <BookText size={48} className="text-[#FF6600]" />
              <div>
                <h2 className="impact-text text-4xl md:text-5xl uppercase tracking-wider text-black">CHAPTER RECAP</h2>
                <h3 className="font-sans font-black text-xl text-gray-600">{currentChapter.title}</h3>
              </div>
            </div>

            <div className="bg-[#FFFBEB] border-4 border-black p-6 md:p-8">
              <ul className="space-y-6">
                {currentChapter.recap?.map((point, index) => (
                  <li key={index} className="flex gap-4 items-start">
                    <span className="text-[#FF6600] text-3xl md:text-4xl">✦</span>
                    <p className="font-sans font-bold text-xl md:text-2xl text-gray-800 leading-tight pt-1">
                      {point}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center mt-6">
              <button
                onClick={handleRecapComplete}
                className="bg-black text-white hover:bg-[#FF6600] comic-border px-10 py-4 impact-text text-3xl md:text-4xl uppercase tracking-widest transition-transform hover:scale-105 active:scale-95"
              >
                Continue Journey &gt;&gt;
              </button>
            </div>
          </div>
        )}

        {mode === 'certificate' && (
          <div className="bg-white comic-border-lg p-8 md:p-12 text-center relative flex flex-col gap-4 items-center w-full max-w-5xl mx-auto">
            <div className="absolute top-0 right-0 bg-[#FF6600] text-white px-4 py-1 impact-text text-sm">MISSION ACCOMPLISHED</div>
            <Award size={100} className="text-[#FFF100] mb-4 drop-shadow-[4px_4px_0_rgba(0,0,0,1)] mt-4" />
            <h2 className="impact-text text-5xl md:text-6xl text-black mb-2 tracking-wider">Simulation Complete!</h2>
            <p className="font-sans text-xl md:text-2xl font-bold mb-6 text-gray-800">
              Congratulations! You survived DataCorp and successfully navigated the General Data Protection Regulation (GDPR).
            </p>
            
            <div className="w-full flex flex-col lg:flex-row gap-6 mb-8">
              <div className="bg-black text-white comic-border p-6 lg:w-1/3 flex flex-col justify-center">
                <h3 className="impact-text text-3xl mb-4 text-[#FFF100]">Training Stats</h3>
                <div className="font-sans text-xl font-bold flex justify-between border-b-4 border-[#333] pb-2 mb-2">
                  <span>Total Time:</span>
                  <span className="text-[#FF6600]">{formatTime(timeSpentMs)}</span>
                </div>
                <div className="font-sans text-xl font-bold flex justify-between border-b-4 border-[#333] pb-2 mb-2">
                  <span>Final Score:</span>
                  <span className={complianceScore >= 80 ? "text-green-500" : complianceScore >= 50 ? "text-yellow-500" : "text-red-500"}>{complianceScore}%</span>
                </div>
                <div className="font-sans text-xl font-bold flex justify-between pt-2">
                  <span>Badges Earned:</span>
                  <span className="text-[#FF6600]">{earnedBadges.length} / {Object.keys(BADGES).length}</span>
                </div>
              </div>

              <div className="bg-gray-100 comic-border p-6 lg:w-2/3">
                <h3 className="impact-text text-3xl mb-4 text-black text-left border-b-4 border-black pb-2">WALL OF FAME</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(BADGES).map(([badgeId, badgeInfo], idx) => {
                    const earned = earnedBadges.includes(badgeId);
                    return (
                      <div key={badgeId} className={`p-4 border-4 border-black flex flex-col items-center justify-center text-center transition-all min-h-[140px] ${earned ? 'bg-[#FFFBEB]' : 'bg-gray-200 grayscale opacity-60'}`}>
                        <div className="text-4xl mb-2">{badgeInfo?.icon || '🏅'}</div>
                        <div className="impact-text text-[10px] md:text-xs leading-tight mb-2 uppercase">{badgeInfo?.title || `Badge ${idx + 1}`}</div>
                        {earned ? (
                          <div className="text-[10px] md:text-xs font-sans font-black uppercase text-white bg-green-500 px-2 border-2 border-black">UNLOCKED</div>
                        ) : (
                          <div className="text-[10px] md:text-xs font-sans font-black uppercase text-gray-500">LOCKED</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setChapterIndex(0);
                setDialogIndex(0);
                setMode('intro');
                setEmployeeRole(null);
                setMythIndex(0);
                setComplianceScore(50);
                setStartTime(Date.now());
                setDecisionLogs([]);
              }}
              className="bg-[#FF6600] hover:bg-black text-white comic-border px-8 py-3 impact-text text-2xl tracking-widest transition-colors mt-4"
            >
              Play Again
            </button>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="h-12 bg-black flex items-center justify-between px-4 md:px-8 text-white mt-auto">
        <div className="flex gap-4">
          <span className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-[#FFF100]">
            Current Objective: {mode === 'intro' ? 'Start Training' : mode === 'reading' ? 'Read Briefing' : mode === 'story' ? 'Review Scenario' : mode === 'quiz' ? 'Pass Check' : 'Celebrate'}
          </span>
        </div>
        <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest hidden sm:block">
          GDPR Training Simulation Beta
        </div>
      </footer>

      <EvidenceLocker 
        isOpen={isEvidenceLockerOpen} 
        onClose={() => setIsEvidenceLockerOpen(false)} 
        unlockedCharacters={unlockedCharacters}
        encounteredArticles={encounteredArticles}
        storyData={storyData}
      />

      <ComplianceLog
        isOpen={isComplianceLogOpen}
        onClose={() => setIsComplianceLogOpen(false)}
        logs={decisionLogs}
      />

      <RiskAlertOverlay
        isOpen={riskAlert.isOpen}
        onClose={() => setRiskAlert(prev => ({ ...prev, isOpen: false }))}
        feedback={riskAlert.feedback}
      />

      <MythbusterOverlay
        isOpen={isMythbusterOpen}
        myth={mythIndex < myths.length ? myths[mythIndex] : null}
        onClose={handleCloseMythbuster}
      />

      <StoryMapOverlay
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        storyData={storyData}
        currentChapterId={currentChapter?.id || ''}
        employeeRole={employeeRole}
        earnedBadges={earnedBadges}
      />

      <PolicySandboxOverlay
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        onPassAudit={() => {
          if (!earnedBadges.includes('policy_pro')) {
            setEarnedBadges(prev => [...prev, 'policy_pro']);
          }
        }}
      />

      <DailyChallengeOverlay
        isOpen={isDailyChallengeOpen}
        onClose={() => setIsDailyChallengeOpen(false)}
      />
    </div>
  );
}

export default App;


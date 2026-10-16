import { useState, useEffect, ReactNode, FormEvent, MouseEvent } from 'react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import { Terminal, Search, ShieldAlert, FileText, CheckCircle2, ChevronRight, Lock, AlertTriangle, GripVertical, Share2, BarChart2, X, MessageSquare, Download, Copy, HelpCircle } from 'lucide-react';
import casesData from './data/cases.json';
import tutorialData from "./data/tutorial.json";
import { TutorialOverlay } from "./components/TutorialOverlay";
import { Case, Clue, LiveComm } from './types';

type View = 'evidence' | 'clues' | 'verdict';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('evidence');
  const [currentCase, setCurrentCase] = useState<Case | null>(null);
  const [foundClues, setFoundClues] = useState<number[]>([]);
  const [clueOrder, setClueOrder] = useState<number[]>([]);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [credibility, setCredibility] = useState(100);
  const [showWarningEmail, setShowWarningEmail] = useState(false);
  const [foundRedHerrings, setFoundRedHerrings] = useState<number[]>([]);
  const [lastFeedback, setLastFeedback] = useState<{ message: string; type: 'success' | 'error' | 'warning' | null }>({ message: '', type: null });

  // Wordle State
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const maxAttempts = 5;

  // Retention & Timer State
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [stats, setStats] = useState({ played: 0, wins: 0, currentStreak: 0, maxStreak: 0 });

  // Live Comms State
  const [unlockedComms, setUnlockedComms] = useState<number[]>([]);
  const [activePopup, setActivePopup] = useState<LiveComm | null>(null);
  const [evidenceTab, setEvidenceTab] = useState<'files' | 'comms'>('files');

  // Hint System State
  const [hintsUsed, setHintsUsed] = useState(0);
  const [lastHintElapsed, setLastHintElapsed] = useState<number | null>(null);
  const [hintCooldown, setHintCooldown] = useState(0);

  // Proof of Completion
  const [proofCode, setProofCode] = useState<string | null>(null);

  useEffect(() => {
    if (gameStatus === 'won' && currentCase && !proofCode) {
      const generateProofCode = async () => {
        try {
          const payload = `${currentCase.date}-${elapsed}-${foundRedHerrings.length}-CLUEDIT_LMS_SALT_2026`;
          
          if (window.crypto && window.crypto.subtle) {
            const encoder = new TextEncoder();
            const data = encoder.encode(payload);
            const hashBuffer = await crypto.subtle.digest('SHA-256', data);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
            setProofCode(hashHex.substring(0, 12).toUpperCase());
          } else {
            // Fallback for non-secure contexts where crypto.subtle is unavailable
            let hash = 0;
            for (let i = 0; i < payload.length; i++) {
              const char = payload.charCodeAt(i);
              hash = ((hash << 5) - hash) + char;
              hash = hash & hash; // Convert to 32bit integer
            }
            setProofCode(Math.abs(hash).toString(16).padStart(8, '0').toUpperCase() + 'FB');
          }
        } catch (err) {
          console.error("Failed to generate proof code", err);
          setProofCode("ERROR-GEN-CODE");
        }
      };
      generateProofCode();
    }
  }, [gameStatus, currentCase, elapsed, foundRedHerrings.length, proofCode]);

  // Tutorial State
  const [tutorialStep, setTutorialStep] = useState(0);

  // Tutorial Step Advancement
  useEffect(() => {
    // Step 1 to 2 is advanced manually via the Continue button in TutorialOverlay
    if (tutorialStep === 2 && foundClues.length > 0) {
      setTutorialStep(3);
    }
    if (tutorialStep === 3 && currentView === 'verdict') {
      setTutorialStep(4);
    }
    if (tutorialStep === 4 && gameStatus === 'won') {
      setTutorialStep(0);
      localStorage.setItem('cluedit_tutorial_completed', 'true');
    }
  }, [tutorialStep, currentView, foundClues.length, gameStatus]);

  const closeTutorial = () => {
    setTutorialStep(0);
    localStorage.setItem('cluedit_tutorial_completed', 'true');
  };

  useEffect(() => {
    const isTutorial = !localStorage.getItem('cluedit_tutorial_completed');
    const todayCase = (isTutorial ? tutorialData[0] : casesData[0]) as Case;
    setCurrentCase(todayCase);
    
    if (isTutorial) {
      setTutorialStep(1);
    }

    const savedStats = localStorage.getItem('cluedit_stats');
    if (savedStats) setStats(JSON.parse(savedStats));

    const saved = localStorage.getItem(`cluedit_${todayCase.date}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFoundClues(parsed.foundClues || []);
        setClueOrder(parsed.clueOrder || parsed.foundClues || []);
        setCredibility(parsed.credibility ?? 100);
        setFoundRedHerrings(parsed.foundRedHerrings || []);
        setShowWarningEmail(parsed.showWarningEmail || false);
        setGameStatus(parsed.gameStatus || 'playing');
        setGuesses(parsed.guesses || []);
        setCurrentGuess(parsed.currentGuess || '');
        setUnlockedComms(parsed.unlockedComms || []);
        setHintsUsed(parsed.hintsUsed || 0);
        setLastHintElapsed(parsed.lastHintElapsed || null);
        if (parsed.startTime) setStartTime(parsed.startTime);
        if (parsed.endTime) setEndTime(parsed.endTime);
        
        if (parsed.gameStatus && parsed.gameStatus !== 'playing') {
          setShowStatsModal(true);
        }
      } catch (e) {
        console.error('Error loading save data', e);
      }
    } else {
      setStartTime(Date.now());
    }
  }, []);

  useEffect(() => {
    if (currentCase) {
      localStorage.setItem(`cluedit_${currentCase.date}`, JSON.stringify({
        foundClues,
        clueOrder,
        credibility,
        foundRedHerrings,
        showWarningEmail,
        gameStatus,
        guesses,
        currentGuess,
        startTime,
        endTime,
        unlockedComms,
        hintsUsed,
        lastHintElapsed
      }));
    }
  }, [foundClues, clueOrder, credibility, foundRedHerrings, showWarningEmail, gameStatus, guesses, currentGuess, startTime, endTime, unlockedComms, hintsUsed, lastHintElapsed, currentCase]);

  useEffect(() => {
    if (gameStatus === 'playing' && startTime) {
      const interval = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
      return () => clearInterval(interval);
    } else if (endTime && startTime) {
      setElapsed(Math.floor((endTime - startTime) / 1000));
    }
  }, [gameStatus, startTime, endTime]);

  useEffect(() => {
    if (lastFeedback.type) {
      const timer = setTimeout(() => {
        setLastFeedback({ message: '', type: null });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [lastFeedback]);

  useEffect(() => {
    if (!currentCase?.liveComms || gameStatus !== 'playing') return;

    currentCase.liveComms.forEach(comm => {
      if (!unlockedComms.includes(comm.id)) {
        if (comm.triggerType === 'time' && elapsed >= comm.triggerValue) {
          triggerLiveComm(comm);
        } else if (comm.triggerType === 'clue' && foundClues.includes(comm.triggerValue)) {
          triggerLiveComm(comm);
        }
      }
    });
  }, [elapsed, foundClues, currentCase, unlockedComms, gameStatus]);

  const triggerLiveComm = (comm: LiveComm) => {
    setUnlockedComms(prev => [...prev, comm.id]);
    setActivePopup(comm);
    setTimeout(() => {
      setActivePopup(current => current?.id === comm.id ? null : current);
    }, 8000);
  };

  useEffect(() => {
    if (hintsUsed === 1 && lastHintElapsed !== null && gameStatus === 'playing') {
      const remaining = Math.max(0, 600 - (elapsed - lastHintElapsed));
      setHintCooldown(remaining);
    } else {
      setHintCooldown(0);
    }
  }, [hintsUsed, lastHintElapsed, elapsed, gameStatus]);

  const handleAskCiso = () => {
    if (!currentCase || gameStatus !== 'playing' || hintsUsed >= 2) return;
    if (hintsUsed === 1 && hintCooldown > 0) {
      setLastFeedback({ message: `CISO is busy. Try again in ${formatTime(hintCooldown)}.`, type: 'error' });
      return;
    }

    const unfoundClues = currentCase.clues.filter(c => !foundClues.includes(c.id));
    if (unfoundClues.length === 0) {
      setLastFeedback({ message: `CISO: You've found everything. Now make your verdict.`, type: 'success' });
      return;
    }

    const targetClue = unfoundClues[0];

    if (hintsUsed === 0) {
      // Find which document contains the clue
      const docIndex = currentCase.evidenceDump.findIndex(doc => doc.content.includes(targetClue.anomalyString));
      const docTitle = currentCase.evidenceDump[docIndex]?.title || currentCase.evidenceDump[docIndex]?.type.replace('_', ' ');
      
      setLastFeedback({ message: `CISO HINT: Review the ${docTitle} closely. (-20% Credibility)`, type: 'warning' });
      setHintsUsed(1);
      setLastHintElapsed(elapsed);
      setCredibility(prev => {
        const next = Math.max(0, prev - 20);
        if (next < 50 && prev >= 50) setTimeout(() => setShowWarningEmail(true), 1500);
        return next;
      });
    } else if (hintsUsed === 1) {
      // Reveal actual clue
      setFoundClues(prev => [...prev, targetClue.id]);
      setClueOrder(prev => [...prev, targetClue.id]);
      setLastFeedback({ message: `CISO INTERVENTION: Evidence extracted. (-20% Credibility)`, type: 'warning' });
      setHintsUsed(2);
      setCredibility(prev => {
        const next = Math.max(0, prev - 20);
        if (next < 50 && prev >= 50) setTimeout(() => setShowWarningEmail(true), 1500);
        return next;
      });
    }
  };

  const handleTextSelection = () => {
    if (!currentCase) return;
    const selection = window.getSelection();
    if (!selection || selection.toString().trim().length < 5) return;

    const selectedText = selection.toString().trim();
    let foundMatch = false;

    currentCase.clues.forEach((clue) => {
      if (!foundClues.includes(clue.id) && selectedText.includes(clue.anomalyString)) {
        setFoundClues(prev => [...prev, clue.id]);
        setClueOrder(prev => [...prev, clue.id]);
        foundMatch = true;
        setLastFeedback({ message: `CLUE EXTRACTED: ${clue.text}`, type: 'success' });
      }
    });

    if (!foundMatch && currentCase.redHerrings) {
      currentCase.redHerrings.forEach((rh) => {
        if (!foundRedHerrings.includes(rh.id) && selectedText.includes(rh.anomalyString)) {
          setFoundRedHerrings(prev => [...prev, rh.id]);
          foundMatch = true;
          
          setCredibility(prev => {
            const next = Math.max(0, prev - 15);
            if (next < 50 && prev >= 50) {
               setTimeout(() => setShowWarningEmail(true), 1500);
            }
            return next;
          });
          setLastFeedback({ message: `FALSE ALARM: Investigating compliant activity. -15% Credibility`, type: 'error' });
        }
      });
    }

    if (!foundMatch && selectedText.length > 5) {
      setLastFeedback({ message: `INVALID EXTRACTION: Selection does not contain a verifiable anomaly.`, type: 'error' });
    }
    
    // Clear selection after processing
    selection.removeAllRanges();
  };

  const updateStats = (isWin: boolean) => {
    setStats(prev => {
      const next = {
        played: prev.played + 1,
        wins: prev.wins + (isWin ? 1 : 0),
        currentStreak: isWin ? prev.currentStreak + 1 : 0,
        maxStreak: isWin ? Math.max(prev.maxStreak, prev.currentStreak + 1) : prev.maxStreak
      };
      localStorage.setItem('cluedit_stats', JSON.stringify(next));
      return next;
    });
  };

  const onKeyPress = (key: string) => {
    if (gameStatus !== 'playing' || !currentCase) return;
    
    if (key === 'ENTER') {
      if (currentGuess.length === currentCase.verdict.length) {
        const newGuesses = [...guesses, currentGuess];
        setGuesses(newGuesses);
        setCurrentGuess('');
        
        if (currentGuess === currentCase.verdict.toUpperCase()) {
          setGameStatus('won');
          setEndTime(Date.now());
          updateStats(true);
          setLastFeedback({ message: 'AUDIT SUCCESSFUL', type: 'success' });
          setTimeout(() => setShowStatsModal(true), 1500);
        } else if (newGuesses.length >= maxAttempts) {
          setGameStatus('lost');
          setEndTime(Date.now());
          updateStats(false);
          setLastFeedback({ message: 'AUDIT FAILED: Max attempts reached', type: 'error' });
          setTimeout(() => setShowStatsModal(true), 1500);
        } else {
          setLastFeedback({ message: 'INCORRECT VERDICT', type: 'error' });
        }
      } else {
        setLastFeedback({ message: 'INCOMPLETE VERDICT', type: 'error' });
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (key === 'SPACE') {
      if (currentGuess.length < currentCase.verdict.length) {
        setCurrentGuess(prev => prev + ' ');
      }
    } else {
      if (currentGuess.length < currentCase.verdict.length) {
        setCurrentGuess(prev => prev + key);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentView !== 'verdict') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      
      const key = e.key.toUpperCase();
      if (key === 'ENTER') {
        onKeyPress('ENTER');
      } else if (key === 'BACKSPACE') {
        onKeyPress('BACKSPACE');
      } else if (key === ' ') {
        onKeyPress('SPACE');
      } else if (/^[A-Z0-9.\-]$/.test(key)) {
        onKeyPress(key);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, currentView, gameStatus, guesses]);

  const keyStatuses: Record<string, string> = {};
  if (currentCase) {
    const answer = currentCase.verdict.toUpperCase();
    guesses.forEach(guess => {
      const statuses = getGuessStatuses(guess, answer);
      guess.split('').forEach((char, i) => {
        const currentStatus = keyStatuses[char];
        const newStatus = statuses[i];
        if (newStatus === 'correct' || currentStatus === 'correct') {
          keyStatuses[char] = 'correct';
        } else if (newStatus === 'present' && currentStatus !== 'correct') {
          keyStatuses[char] = 'present';
        } else if (newStatus === 'absent' && currentStatus !== 'present' && currentStatus !== 'correct') {
          keyStatuses[char] = 'absent';
        }
      });
    });
  }

  const handleDownloadPDF = () => {
    if (!currentCase) return;
    const element = document.getElementById('pdf-report-template');
    if (element) {
      const opt = {
        margin:       0.5,
        filename:     `Cluedit_Report_${currentCase.date}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      // @ts-ignore
      html2pdf().set(opt).from(element).save();
    }
  };

  const handleShare = () => {
    if (!currentCase) return;
    const answer = currentCase.verdict.toUpperCase();
    const emojiGrid = guesses.map(guess => {
      const statuses = getGuessStatuses(guess, answer);
      return statuses.map(s => s === 'correct' ? '🟩' : s === 'present' ? '🟨' : '⬛').join('');
    }).join('\n');
    
    const clueEmojis = '🕵️'.repeat(foundClues.length);
    const resultNum = gameStatus === 'won' ? guesses.length : 'X';
    const timeStr = formatTime(elapsed);
    
    const text = `Cluedit Case ${currentCase.date}\nTime: ${timeStr} | ${resultNum}/${maxAttempts}\nEvidence: ${clueEmojis}\n\n${emojiGrid}`;
    
    navigator.clipboard.writeText(text);
    setLastFeedback({ message: 'COPIED TO CLIPBOARD', type: 'success' });
  };

  const handleCopyProofCode = () => {
    if (proofCode) {
      navigator.clipboard.writeText(proofCode);
      setLastFeedback({ message: 'PROOF CODE COPIED', type: 'success' });
    }
  };

  if (!currentCase) {
    return <div className="h-screen w-full bg-white text-blue-700 font-mono flex items-center justify-center">INITIALIZING SYSTEM...</div>;
  }

  return (
    <div className="flex flex-col h-screen w-full font-sans overflow-hidden selection:bg-yellow-300 selection:text-black">
      <TutorialOverlay step={tutorialStep} setStep={setTutorialStep} closeTutorial={closeTutorial} />
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 md:px-6 comic-panel-blue m-2 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl comic-title text-white">Cluedit<span className="text-yellow-400">.v1</span></h1>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-blue-200 uppercase leading-none mb-1">Active Case</p>
            <p className="text-lg comic-title text-white">{currentCase.theme}</p>
          </div>
          <div className="h-10 px-3 min-w-[2.5rem] comic-panel flex items-center justify-center text-black font-mono text-lg comic-title shadow-sm">
            {formatTime(elapsed)}
          </div>
          <button 
            onClick={() => setShowHelpModal(true)}
            className="w-10 h-10 comic-button flex items-center justify-center text-black"
            title="How to Play"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          {gameStatus !== 'playing' && (
            <button 
              onClick={() => setShowStatsModal(true)}
              className="w-10 h-10 comic-button comic-button-primary flex items-center justify-center"
              title="View Report"
            >
              <BarChart2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden p-4 md:p-6 gap-6 max-w-7xl mx-auto w-full">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-72 flex flex-col gap-4 shrink-0 overflow-y-auto">
          <div className="flex-1 comic-panel p-4 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl comic-title text-black tracking-widest">System Modules</h2>
            </div>
            <div className="space-y-2 overflow-y-auto pr-1 h-full">
              <NavButton 
                active={currentView === 'evidence'} 
                onClick={() => setCurrentView('evidence')}
                icon={<FileText className="w-4 h-4" />}
                label="Evidence Room"
              />
              <NavButton 
                active={currentView === 'clues'} 
                onClick={() => setCurrentView('clues')}
                icon={<Search className="w-4 h-4" />}
                label="Clue Board"
                badge={foundClues.length.toString()}
                id="tutorial-clue-board-tab"
              />
              <NavButton 
                active={currentView === 'verdict'} 
                onClick={() => setCurrentView('verdict')}
                icon={<ShieldAlert className="w-4 h-4" />}
                label="Verdict"
              />
            </div>
          </div>
            
          <div className="comic-panel p-4">
            <h2 className="text-xl comic-title text-black mb-3 tracking-widest">System Status</h2>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-blue-700 text-sm font-mono">
                <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                ONLINE
              </div>
              
              <div className="mt-2">
                <div className="flex justify-between text-[10px] uppercase font-mono tracking-widest mb-1">
                  <span className={credibility < 50 ? 'text-red-600' : 'text-gray-800'}>Credibility</span>
                  <span className={credibility < 50 ? 'text-red-600' : 'text-blue-700'}>{credibility}%</span>
                </div>
                <div className="h-1.5 w-full bg-white shadow-sm rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${credibility < 50 ? 'bg-red-600' : credibility < 80 ? 'bg-yellow-500' : 'bg-blue-600'}`}
                    style={{ width: `${credibility}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 border-t-4 border-black pt-4">
                <button
                  onClick={handleAskCiso}
                  disabled={hintsUsed >= 2 || (hintsUsed === 1 && hintCooldown > 0) || gameStatus !== 'playing'}
                  className={`w-full flex items-center justify-center gap-2 p-2 rounded text-[11px] font-bold uppercase tracking-widest transition-colors border ${
                    hintsUsed >= 2 || gameStatus !== 'playing'
                      ? 'bg-white shadow-sm border-black text-gray-800 cursor-not-allowed'
                      : hintsUsed === 1 && hintCooldown > 0
                      ? 'bg-white shadow-sm border-black text-gray-600 cursor-wait'
                      : 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100'
                  }`}
                >
                  <ShieldAlert className="w-3 h-3" />
                  {hintsUsed >= 2 
                    ? 'No Hints Remaining' 
                    : hintsUsed === 1 && hintCooldown > 0
                    ? `CISO Busy (${formatTime(hintCooldown)})`
                    : 'Ask the CISO'}
                </button>
                <div className="text-[9px] text-gray-600 text-center mt-2 font-mono uppercase">
                  Warning: -20% Credibility
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <section className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          
          {/* Feedback Overlay */}
          <AnimatePresence>
            {lastFeedback.type && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg border text-xs font-bold font-mono tracking-widest uppercase shadow-lg ${
                  lastFeedback.type === 'success' 
                    ? 'bg-green-50 text-green-700 border-green-300' 
                    : lastFeedback.type === 'warning'
                    ? 'bg-amber-50 text-amber-700 border-amber-300'
                    : 'bg-red-50 text-red-700 border-red-300'
                }`}
              >
                {lastFeedback.message}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex-1 bg-white shadow-sm rounded-xl border border-black overflow-hidden flex flex-col shadow-sm">
            {/* Top decorative bar */}
            <div className="h-10 bg-white/80 px-4 flex items-center border-b border-black shrink-0">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-white shadow-sm"></div>
                <div className="w-2 h-2 rounded-full bg-white shadow-sm"></div>
                <div className="w-2 h-2 rounded-full bg-white shadow-sm"></div>
              </div>
              <span className="mx-auto text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                VIEWER :: {currentView}
              </span>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto bg-white shadow-sm">
              <AnimatePresence mode="wait">
                {currentView === 'evidence' && (
                  <motion.div
                    key="evidence"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 flex flex-col h-full"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex bg-white p-1 rounded-lg w-fit comic-panel gap-2" id="tutorial-evidence-tabs">
                        <button 
                          onClick={() => setEvidenceTab('files')}
                          className={`px-4 py-2 text-sm font-semibold rounded-md flex items-center gap-2 transition-all ${evidenceTab === 'files' ? 'comic-button comic-button-blue' : 'comic-button'}`}
                        >
                          <FileText className="w-4 h-4" />
                          Document Viewer
                        </button>
                        <button 
                          onClick={() => setEvidenceTab('comms')}
                          className={`px-4 py-2 text-sm font-semibold rounded-md flex items-center gap-2 relative transition-all ${evidenceTab === 'comms' ? 'comic-button comic-button-blue' : 'comic-button'}`}
                        >
                          <MessageSquare className="w-4 h-4" />
                          Live Comms
                          {unlockedComms.length > 0 && evidenceTab !== 'comms' && (
                            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                          )}
                        </button>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 uppercase tracking-widest hidden sm:block">Case File: {currentCase.date}</span>
                    </div>
                    
                    {evidenceTab === 'files' && (
                      <div className="space-y-8 bg-white p-6 sm:p-8 rounded-xl border border-black overflow-y-auto max-h-[70vh] shadow-inner">
                        {currentCase.evidenceDump.map((evidence, i) => (
                          <div key={i} className="bg-white shadow-md border border-black rounded-sm p-6 sm:p-10 relative max-w-3xl mx-auto min-h-[400px]">
                            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 rounded-t-sm" />
                            <div className="flex justify-between items-start border-b border-black pb-4 mb-6">
                              <div>
                                {evidence.title && (
                                  <h3 className="text-xl font-bold text-black leading-tight mb-1">{evidence.title}</h3>
                                )}
                                {evidence.sender && (
                                  <div className="text-sm text-gray-800 mt-2 font-mono">
                                    From: <span className="font-medium text-black">{evidence.sender}</span>
                                  </div>
                                )}
                              </div>
                              <div className="text-right flex flex-col items-end">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-600 bg-white border border-black px-2 py-1 rounded">
                                  {evidence.type.replace('_', ' ')}
                                </span>
                                {evidence.timestamp && <span className="text-xs text-gray-500 font-mono mt-2">{evidence.timestamp}</span>}
                              </div>
                            </div>
                            
                            <div 
                              id={i === 0 ? "tutorial-highlight-area" : undefined}
                              className="text-base text-black leading-relaxed font-sans whitespace-pre-wrap cursor-text selection:bg-blue-100 selection:text-blue-900"
                              onMouseUp={handleTextSelection}
                            >
                              <HighlightableText 
                                content={evidence.content} 
                                foundClues={currentCase.clues.filter(c => foundClues.includes(c.id))} 
                                foundRedHerrings={foundRedHerrings}
                                currentCase={currentCase}
                              />
                            </div>
                            
                            <div className="mt-8 pt-4 border-t-4 border-black flex justify-between items-center opacity-50">
                              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                                // End of document
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {evidenceTab === 'comms' && (
                      <div className="space-y-4">
                        {unlockedComms.length === 0 ? (
                          <div className="flex flex-col items-center justify-center p-12 border border-black border-dashed rounded-xl text-gray-600">
                            <MessageSquare className="w-8 h-8 mb-3 opacity-50" />
                            <p className="text-sm font-mono uppercase tracking-widest">No active communications</p>
                          </div>
                        ) : (
                          currentCase.liveComms?.filter(c => unlockedComms.includes(c.id)).map(comm => (
                            <div key={comm.id} className="bg-white border-black border border-blue-500/30 rounded-xl p-4 flex gap-4">
                              <div className="w-10 h-10 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                                <MessageSquare className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">{comm.sender}</div>
                                <div className="text-sm text-black">{comm.message}</div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </motion.div>
                )}

                {currentView === 'clues' && (
                  <motion.div
                    key="clues"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-black pb-4">
                      <h2 className="text-lg font-bold text-black flex items-center gap-2">
                        <Search className="w-5 h-5 text-blue-700" />
                        CLUE BOARD
                      </h2>
                      <span className="text-[10px] font-mono text-gray-600 uppercase">{foundClues.length} / {currentCase.clues.length} FOUND</span>
                    </div>

                    <div className="text-sm text-gray-800 font-sans border border-black bg-white shadow-sm/50 p-4 rounded-lg">
                      <p className="mb-2"><strong>Investigation Sequence:</strong> Drag and drop the extracted clues to reconstruct the timeline.</p>
                      <ul className="text-xs text-gray-600 list-disc list-inside">
                        <li>Threat Action &rarr; Vulnerability &rarr; Impact &rarr; Missing Control</li>
                      </ul>
                    </div>

                    <div className="relative pt-2 pl-2">
                      {foundClues.length > 0 && (
                        <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-slate-200" />
                      )}
                      {foundClues.length > 0 && (
                        <Reorder.Group axis="y" values={clueOrder} onReorder={setClueOrder} className="space-y-6 relative">
                          {clueOrder.map((clueId, index) => {
                            const clue = currentCase.clues.find(c => c.id === clueId)!;
                            const labels = ["1. THREAT / INITIAL ACTION", "2. VULNERABILITY / EXPLOIT", "3. IMPACT / RESULT", "4. MISSING CONTROL"];
                            const isCorrectPos = clueOrder.length === currentCase.clues.length && clueId === index;
                            
                            return (
                              <Reorder.Item 
  key={clueId} 
  value={clueId} 
  initial={{ opacity: 0, scale: 0.9, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
  className="cursor-grab active:cursor-grabbing relative z-10 flex items-start gap-4"
>
                                <div className="mt-4 w-6 h-6 rounded-full border-4 border-slate-50 shrink-0 relative z-10 shadow-sm flex items-center justify-center text-[10px] font-bold text-white" style={{ 
                                  backgroundColor: clueOrder.length === currentCase.clues.length ? (isCorrectPos ? '#10B981' : '#EF4444') : '#2563EB'
                                }}>
                                  {index + 1}
                                </div>
                                <div className={`flex-1 p-5 rounded-lg border bg-white transition-all animate-success-pulse ${
                                  clueOrder.length === currentCase.clues.length 
                                    ? (isCorrectPos ? 'border-green-300 shadow-[0_4px_12px_rgba(16,185,129,0.1)]' : 'border-red-300 shadow-[0_4px_12px_rgba(239,68,68,0.1)]')
                                    : 'border-black shadow-sm hover:shadow-md'
                                }`}>
                                  <div className="text-[10px] uppercase tracking-widest mb-3 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      <span className={`font-bold ${clueOrder.length === currentCase.clues.length ? (isCorrectPos ? 'text-green-600' : 'text-red-600') : 'text-gray-600'}`}>
                                        {clueOrder.length === currentCase.clues.length ? labels[index] : `UNASSIGNED EVENT`}
                                      </span>
                                    </div>
                                    <GripVertical className="w-4 h-4 text-slate-300" />
                                  </div>
                                  <p className="font-medium text-black leading-relaxed text-sm">{clue.text}</p>
                                </div>
                              </Reorder.Item>
                            );
                          })}
                        </Reorder.Group>
                      )}

                      {currentCase.clues.filter(c => !foundClues.includes(c.id)).map((clue) => (
                        <div key={`locked-${clue.id}`} className="p-4 rounded-xl border bg-white border-black text-gray-600 border-dashed opacity-50">
                          <div className="text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Lock className="w-3 h-3" />
                            <span className="font-bold">Encrypted</span>
                          </div>
                          <div className="text-sm blur-sm select-none">
                            LOCKED: Find more evidence to extract this clue.
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {clueOrder.length === currentCase.clues.length && clueOrder.every((val, i) => val === i) && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 bg-blue-50 border border-blue-600/50 rounded-xl text-center"
                      >
                        <h3 className="text-blue-700 font-bold mb-1 tracking-widest uppercase">Sequence Verified</h3>
                        <p className="text-xs text-gray-800">The logical chain of events is correct. You may now submit your verdict.</p>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {currentView === 'verdict' && (
                  <motion.div
                    key="verdict"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-black pb-4">
                      <h2 className="text-lg font-bold text-black flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-blue-700" />
                        FINAL VERDICT
                      </h2>
                    </div>

                    <div className="bg-white shadow-sm border-black border border-black rounded-xl p-6 max-w-2xl mx-auto mt-8 overflow-x-auto">
                      {!(clueOrder.length === currentCase.clues.length && clueOrder.every((val, i) => val === i)) ? (
                        <div className="text-center py-12">
                          <Lock className="w-12 h-12 text-black mx-auto mb-4" />
                          <h3 className="text-lg font-bold text-gray-800 mb-2 tracking-widest uppercase">Verdict Locked</h3>
                          <p className="text-sm text-gray-600 max-w-md mx-auto">
                            You must extract all 4 clues and arrange them in the correct sequence on the Clue Board to submit a verdict.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-8">
                          <div className="text-center">
                            <p className="text-sm text-gray-800 font-sans mb-2">
                              Based on the evidence, which framework or regulation has been violated?
                            </p>
                            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                              Attempts: {guesses.length} / {maxAttempts}
                            </p>
                          </div>

                          <div className="flex flex-col items-center gap-2 mb-8">
                            {Array.from({ length: maxAttempts }).map((_, rowIndex) => {
                              const isCurrentRow = rowIndex === guesses.length;
                              const guess = rowIndex < guesses.length ? guesses[rowIndex] : (isCurrentRow ? currentGuess : '');
                              const answer = currentCase.verdict.toUpperCase();
                              const statuses = rowIndex < guesses.length ? getGuessStatuses(guess, answer) : [];
                              
                              return (
                                <div key={rowIndex} className={`flex gap-1 mb-1 justify-center flex-wrap ${rowIndex > guesses.length ? 'opacity-20' : ''}`}>
                                  {Array.from({ length: answer.length }).map((_, colIndex) => {
                                    const char = guess[colIndex] || '';
                                    const isSpaceCharInAnswer = answer[colIndex] === ' ';
                                    let bgColor = 'bg-white';
                                    let borderColor = 'border-black';
                                    let textColor = 'text-black';
                                    
                                    if (rowIndex < guesses.length) {
                                      const status = statuses[colIndex];
                                      if (status === 'correct') {
                                        bgColor = 'bg-blue-100';
                                        borderColor = 'border-blue-600/50';
                                        textColor = 'text-blue-700';
                                      } else if (status === 'present') {
                                        bgColor = 'bg-yellow-500/20';
                                        borderColor = 'border-yellow-500/50';
                                        textColor = 'text-yellow-400';
                                      } else {
                                        bgColor = 'bg-white shadow-sm';
                                        borderColor = 'border-black';
                                        textColor = 'text-gray-800';
                                      }
                                    } else if (char) {
                                      borderColor = 'border-blue-600/50';
                                      bgColor = 'bg-white shadow-sm';
                                    }

                                    const isJustGuessed = rowIndex === guesses.length - 1;
                                    return (
                                      <motion.div 
                                        key={colIndex} 
                                        initial={isJustGuessed ? { rotateX: -90, opacity: 0 } : false}
                                        animate={isJustGuessed ? { rotateX: 0, opacity: 1 } : false}
                                        transition={{ duration: 0.4, delay: isJustGuessed ? colIndex * 0.1 : 0, ease: 'easeOut' }}
                                        className={`w-6 h-8 sm:w-8 sm:h-10 border ${borderColor} ${bgColor} flex items-center justify-center font-bold text-sm sm:text-base ${textColor} rounded-sm transition-colors duration-300 ${isSpaceCharInAnswer && !char ? 'bg-white shadow-sm/30 border-black' : ''}`}
                                      >
                                        {char === ' ' ? '␣' : char}
                                      </motion.div>
                                    );
                                  })}
                                </div>
                              );
                            })}
                          </div>

                          {gameStatus === 'won' ? (
                            <div className="text-center space-y-4">
                              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-700 mb-2 border border-blue-200">
                                <CheckCircle2 className="w-8 h-8" />
                              </div>
                              <h3 className="text-xl font-bold text-blue-700 tracking-wider">AUDIT SUCCESSFUL</h3>
                              <p className="text-gray-800 text-sm font-sans">
                                You correctly identified the violation: <span className="text-black font-mono font-bold bg-white px-2 py-1 rounded border border-black">{currentCase.verdict}</span>
                              </p>
                              <div className="pt-4 mt-4 border-t-4 border-black text-[10px] font-mono text-gray-600 uppercase">
                                Next case available at 00:00 UTC.
                              </div>
                            </div>
                          ) : gameStatus === 'lost' ? (
                            <div className="text-center space-y-4">
                              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 text-red-600 mb-2 border border-red-200">
                                <AlertTriangle className="w-8 h-8" />
                              </div>
                              <h3 className="text-xl font-bold text-red-600 tracking-wider">AUDIT FAILED</h3>
                              <p className="text-gray-800 text-sm font-sans">
                                The correct violation was: <span className="text-black font-mono font-bold bg-white px-2 py-1 rounded border border-black">{currentCase.verdict}</span>
                              </p>
                              <div className="pt-4 mt-4 border-t-4 border-black text-[10px] font-mono text-gray-600 uppercase">
                                Next case available at 00:00 UTC.
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-2 max-w-2xl mx-auto mt-4" id="tutorial-verdict-input">
                              {KEYBOARD_ROWS.map((row, i) => (
                                <div key={i} className="flex justify-center gap-1 sm:gap-2">
                                  {row.map(key => {
                                    const status = keyStatuses[key === 'SPACE' ? ' ' : key];
                                    let bgClass = 'comic-button text-black';
                                    
                                    if (status === 'correct') {
                                      bgClass = 'comic-button comic-button-blue';
                                    } else if (status === 'present') {
                                      bgClass = 'comic-button bg-yellow-400 text-black';
                                    } else if (status === 'absent') {
                                      bgClass = 'comic-button bg-gray-300 text-gray-500 opacity-50';
                                    }

                                    const isSpecial = key === 'ENTER' || key === 'BACKSPACE' || key === 'SPACE';
                                    
                                    return (
                                      <button
                                        key={key}
                                        onClick={() => onKeyPress(key)}
                                        className={`h-10 sm:h-14 font-bold text-sm sm:text-lg flex items-center justify-center transition-colors
                                          ${isSpecial ? 'px-2 sm:px-4' : 'w-7 sm:w-10'}
                                          ${bgClass}
                                        `}
                                      >
                                        {key === 'BACKSPACE' ? '⌫' : key === 'SPACE' ? '␣' : key}
                                      </button>
                                    );
                                  })}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="h-8 px-6 bg-white border-t-4 border-black flex items-center justify-between shrink-0 hidden sm:flex">
        <div className="flex items-center gap-4 text-[9px] font-mono text-gray-800">
          <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-blue-600"></span> LOCAL_STORAGE: CONNECTED</span>
          <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-blue-600"></span> CASES.JSON: SYNCED</span>
        </div>
        <div className="text-[9px] font-mono text-gray-800 uppercase tracking-tighter">
          CLUEDIT // GRC FORENSICS INTERFACE v.1.0.0
        </div>
      </footer>

      {/* Warning Email Modal */}
      <AnimatePresence>
        {showWarningEmail && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white text-black border border-black rounded-lg max-w-lg w-full shadow-2xl overflow-hidden flex flex-col font-sans"
            >
              <div className="h-12 border-b border-black flex items-center justify-between px-4 bg-white">
                <span className="text-sm font-semibold text-gray-800">Incoming Message</span>
                <button onClick={() => setShowWarningEmail(false)} className="text-gray-800 hover:text-gray-800">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="mb-6 border-b border-black pb-4">
                  <p className="text-sm text-gray-600 mb-1"><strong>From:</strong> Audit Committee &lt;audit.committee@corp.example&gt;</p>
                  <p className="text-sm text-gray-600 mb-1"><strong>To:</strong> Lead Investigator &lt;you@corp.example&gt;</p>
                  <p className="text-sm text-gray-600"><strong>Subject:</strong> WARNING: Substandard Investigation Quality</p>
                </div>
                
                <div className="text-sm text-black space-y-4">
                  <p>Investigator,</p>
                  <p>We are closely monitoring your progress on the current case. Your recent extraction of evidence has raised significant concerns regarding your analytical rigor.</p>
                  <p>You have flagged multiple standard, compliant activities as anomalies. These "Red Herrings" are wasting valuable investigative resources. Your credibility score has fallen below the acceptable 50% threshold.</p>
                  <p>Please review the policies carefully before making further allegations. Continued false alarms may result in removal from this assignment.</p>
                  <p>Regards,<br/>The Audit Committee</p>
                </div>
                
                <button
                  onClick={() => setShowWarningEmail(false)}
                  className="mt-8 w-full flex items-center justify-center gap-2 bg-white shadow-sm text-white font-bold uppercase tracking-widest text-sm p-3 rounded hover:bg-white shadow-sm transition-colors"
                >
                  Acknowledge
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats / End of Shift Modal */}
      <AnimatePresence>
        {showStatsModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white shadow-sm border border-black rounded-xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="h-12 border-b border-black flex items-center justify-between px-4 bg-white/50">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-800">End of Shift Report</span>
                <button onClick={() => setShowStatsModal(false)} className="text-gray-600 hover:text-black">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="text-center mb-8">
                  {gameStatus === 'won' ? (
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-700 mb-4 border border-blue-200">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                  ) : (
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 text-red-600 mb-4 border border-red-200">
                      <AlertTriangle className="w-8 h-8" />
                    </div>
                  )}
                  <h2 className="text-2xl font-bold tracking-tight text-white uppercase mb-1">
                    {gameStatus === 'won' ? 'Audit Successful' : 'Audit Failed'}
                  </h2>
                  <p className="text-blue-700 font-mono text-sm">Case Solved in {formatTime(elapsed)}</p>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-8">
                  <div className="bg-white border border-black rounded p-3 text-center">
                    <div className="text-xl font-bold text-black">{stats.played}</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-600 mt-1">Played</div>
                  </div>
                  <div className="bg-white border border-black rounded p-3 text-center">
                    <div className="text-xl font-bold text-black">{stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0}%</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-600 mt-1">Win %</div>
                  </div>
                  <div className="bg-white border border-black rounded p-3 text-center">
                    <div className="text-xl font-bold text-black">{stats.currentStreak}</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-600 mt-1">Streak</div>
                  </div>
                  <div className="bg-white border border-black rounded p-3 text-center">
                    <div className="text-xl font-bold text-black">{stats.maxStreak}</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-600 mt-1">Max</div>
                  </div>
                </div>

                <div className="bg-blue-600/5 border border-blue-100 rounded-lg p-4 mb-6">
                  <div className="text-xs uppercase tracking-widest text-blue-700 mb-2 font-bold">Simulated Global Ranking</div>
                  <div className="text-sm text-black">
                    You completed this audit faster than <span className="font-bold text-blue-700">{Math.max(1, 99 - Math.floor(elapsed / 20))}%</span> of simulated GRC professionals today.
                  </div>
                </div>

                {gameStatus === 'won' && proofCode && (
                  <div className="bg-white shadow-md border-black border border-black rounded-lg p-4 mb-6 relative">
                    <div className="text-[10px] uppercase tracking-widest text-blue-700 mb-2 font-bold">LMS Proof of Completion</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-white border border-black rounded p-2 text-center text-lg font-mono text-blue-700 tracking-wider">
                        {proofCode}
                      </div>
                      <button
                        onClick={handleCopyProofCode}
                        className="p-3 bg-white shadow-sm hover:bg-white text-black hover:text-blue-700 rounded transition-colors border border-black"
                        title="Copy Validation Code"
                      >
                        <Copy className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-600 mt-3 leading-loose">
                      Paste this validation code into your LMS profile to claim your Daily Auditor Badge.
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  {gameStatus === 'won' && (
                    <button
                      onClick={handleDownloadPDF}
                      className="w-full flex items-center justify-center gap-2 bg-white text-blue-700 shadow-sm border border-blue-200 border border-blue-200 font-bold uppercase tracking-widest text-sm p-4 rounded hover:bg-white transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download Official Report
                    </button>
                  )}
                  <button
                    onClick={handleShare}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold uppercase tracking-widest text-sm p-4 rounded hover:bg-blue-700 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Share Score
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden PDF Report Template */}
      {currentCase && gameStatus === 'won' && (
        <div className="absolute -left-[9999px] top-0 bg-white text-black p-10 w-[800px]" id="pdf-report-template">
          <div className="border-b-4 border-black pb-4 mb-8 flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-bold uppercase tracking-tighter">Executive Audit Summary</h1>
              <p className="text-lg text-gray-800 mt-2">Cluedit Case: {currentCase.theme}</p>
            </div>
            <div className="text-right">
              <p className="font-bold">Date: {currentCase.date}</p>
              <p className="text-gray-800">ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-4 rounded-lg">
              <h3 className="text-sm font-bold uppercase text-gray-600 mb-2">Investigation Metrics</h3>
              <p><strong>Total Time:</strong> {formatTime(elapsed)}</p>
              <p><strong>Attempts:</strong> {guesses.length} / {maxAttempts}</p>
              <p><strong>False Alarms:</strong> {foundRedHerrings.length}</p>
              <p><strong>Final Credibility:</strong> {credibility}%</p>
              <p><strong>CISO Hints Used:</strong> {hintsUsed} / 2</p>
              <p><strong>Management Assistance Req:</strong> {hintsUsed > 0 ? 'Yes' : 'No'}</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h3 className="text-sm font-bold uppercase text-gray-600 mb-2">Final Verdict</h3>
              <p className="text-2xl font-bold text-blue-700">{currentCase.verdict}</p>
              <p className="text-sm text-gray-800 mt-1">Control Objective Violated</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold border-b border-black pb-2 mb-4">Remediation Advice</h3>
            <p className="text-black leading-loose">{currentCase.remediationAdvice || 'No remediation advice provided.'}</p>
          </div>

          <div className="mt-16 text-center text-sm text-gray-600 border-t-4 border-black pt-4">
            <p>Generated by Cluedit GRC Forensics Interface v1.0.0</p>
            <p>This is a simulated training document for educational purposes.</p>
          </div>
        </div>
      )}

      {/* Live Comms Popup */}
      <AnimatePresence>
        {activePopup && (
          <motion.div
            initial={{ opacity: 0, x: 100, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 100, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-40 max-w-sm w-full bg-white/95 shadow-2xl border-black backdrop-blur-md border border-black rounded-xl overflow-hidden"
          >
            <div className="h-10 border-b border-blue-500/20 flex items-center justify-between px-3 bg-blue-500/10">
              <div className="flex items-center gap-2 text-blue-400">
                <MessageSquare className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Incoming transmission</span>
              </div>
              <button onClick={() => setActivePopup(null)} className="text-blue-400/60 hover:text-blue-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 cursor-pointer" onClick={() => { setActivePopup(null); setCurrentView('evidence'); setEvidenceTab('comms'); }}>
              <div className="text-sm font-bold text-black mb-1">{activePopup.sender}</div>
              <p className="text-sm text-black leading-tight">{activePopup.message}</p>
              <div className="mt-3 text-[10px] text-blue-400/60 uppercase tracking-widest font-mono">
                Click to view in Live Comms tab
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

const KEYBOARD_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '.', '-'],
  ['SPACE', 'BACKSPACE', 'ENTER']
];

function getGuessStatuses(guess: string, answer: string) {
  const statuses: ('correct' | 'present' | 'absent')[] = Array(guess.length).fill('absent');
  const answerChars = answer.split('');
  const guessChars = guess.split('');

  // First pass: find correct
  guessChars.forEach((char, i) => {
    if (char === answerChars[i]) {
      statuses[i] = 'correct';
      answerChars[i] = null as any; // consume
    }
  });

  // Second pass: find present
  guessChars.forEach((char, i) => {
    if (statuses[i] !== 'correct') {
      const idx = answerChars.indexOf(char);
      if (idx !== -1) {
        statuses[i] = 'present';
        answerChars[idx] = null as any; // consume
      }
    }
  });

  return statuses;
}

function HighlightableText({ content, foundClues, foundRedHerrings, currentCase }: { content: string, foundClues: Clue[], foundRedHerrings: number[], currentCase: Case }) {
  if (foundClues.length === 0 && foundRedHerrings.length === 0) return <span>{content}</span>;

  let highlightedContent: ReactNode[] = [content];

  const applyHighlight = (stringsToHighlight: {id: string | number, str: string, colorClass: string}[]) => {
     stringsToHighlight.forEach((item) => {
        const newContent: ReactNode[] = [];
        highlightedContent.forEach((part, idx) => {
          if (typeof part === 'string') {
            const parts = part.split(item.str);
            parts.forEach((p, i) => {
              newContent.push(p);
              if (i < parts.length - 1) {
                newContent.push(
                  <span key={`${item.id}-${idx}-${i}`} className={`${item.colorClass} px-1 rounded`}>
                    {item.str}
                  </span>
                );
              }
            });
          } else {
            newContent.push(part);
          }
        });
        highlightedContent = newContent;
     });
  };

  applyHighlight(foundClues.map(c => ({ id: c.id, str: c.anomalyString, colorClass: 'bg-yellow-100 text-black border-b-2 border-yellow-300 shadow-sm' })));
  
  if (currentCase.redHerrings) {
    const redHerringItems = currentCase.redHerrings.filter(rh => foundRedHerrings.includes(rh.id));
    applyHighlight(redHerringItems.map(rh => ({ id: `rh-${rh.id}`, str: rh.anomalyString, colorClass: 'bg-red-100 text-black border-b-2 border-red-300 line-through' })));
  }

  return <span>{highlightedContent}</span>;
}

function NavButton({ active, onClick, icon, label, badge, id }: { active: boolean, onClick: () => void, icon: ReactNode, label: string, badge?: string, id?: string }) {
  return (
    <button id={id}
      onClick={onClick}
      className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${
        active 
          ? 'bg-white border-black border-l-2 border-l-blue-600 border-t-slate-700 border-r-slate-700 border-b-slate-700 text-blue-700' 
          : 'bg-white/50 border-black hover:bg-white shadow-sm/30 text-gray-800'
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className={`text-xs font-semibold ${active ? 'text-blue-700' : 'text-black'}`}>{label}</span>
      </div>
      {badge && (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
          {badge}
        </span>
      )}
    </button>
  );
}

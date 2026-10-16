import React, { useState, useEffect } from 'react';
import { CHAPTERS } from './data/simulationData';
import { Chapter, UserProgress } from './types';
import { Navbar } from './components/Navbar';
import { ChapterView } from './components/ChapterView';
import { InventoryMiniGame } from './components/InventoryMiniGame';
import { AuditMiniGame } from './components/AuditMiniGame';
import { ExamModal } from './components/ExamModal';
import { CertificateModal } from './components/CertificateModal';
import { GlossaryModal } from './components/GlossaryModal';
import { CarbonCalculatorModal } from './components/CarbonCalculatorModal';
import { GwpLibraryModal } from './components/GwpLibraryModal';
import { ReportGeneratorModal } from './components/ReportGeneratorModal';
import { FlashcardModal } from './components/FlashcardModal';
import { Scope3SimulatorModal } from './components/Scope3SimulatorModal';
import { ProjectCreditCalculatorModal } from './components/ProjectCreditCalculatorModal';
import { AuditorRoleplayModal } from './components/AuditorRoleplayModal';
import { DecarbonizationRoadmapModal } from './components/DecarbonizationRoadmapModal';
import { ComplianceChecklistModal } from './components/ComplianceChecklistModal';
import { BookOpen, ShieldCheck, BarChart2, Award, Sparkles, CheckCircle2, Play, Lock, Calculator, FileText, Zap, Package, Compass, TrendingDown, CheckSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'iso14064_simulation_progress_v1';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      completedChapters: [],
      currentChapterId: 1,
      currentScenarioIndex: 0,
      quizScores: {},
      inventoryGamePassed: false,
      auditGamePassed: false,
      examPassed: false,
      examScore: 0,
      totalXp: 100,
      badges: ['Carbon Novice 🌱']
    };
  });

  const [activeView, setActiveView] = useState<'dashboard' | 'chapter' | 'inventory' | 'audit'>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showGlossary, setShowGlossary] = useState<boolean>(false);
  const [showExam, setShowExam] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [showCalculator, setShowCalculator] = useState<boolean>(false);
  const [showGwp, setShowGwp] = useState<boolean>(false);
  const [showReport, setShowReport] = useState<boolean>(false);
  const [showFlashcards, setShowFlashcards] = useState<boolean>(false);
  const [showScope3, setShowScope3] = useState<boolean>(false);
  const [showProject, setShowProject] = useState<boolean>(false);
  const [showAuditor, setShowAuditor] = useState<boolean>(false);
  const [showRoadmap, setShowRoadmap] = useState<boolean>(false);
  const [showChecklist, setShowChecklist] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Simple Web Audio API retro sound effect generator
  const playSound = (type: 'success' | 'click' | 'badge') => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'badge') {
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) {
      // AudioContext might be blocked before user interaction
    }
  };

  const handleStartChapter = (chapterId: number) => {
    playSound('click');
    setSelectedChapterId(chapterId);
    setActiveView('chapter');
  };

  const handleCompleteChapter = (chapterId: number) => {
    playSound('badge');
    setProgress(prev => {
      const completed = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId];
      
      const newXp = prev.totalXp + 250;
      const newBadges = [...prev.badges];
      if (chapterId === 3 && !newBadges.includes('GHG Reporter 📊')) newBadges.push('GHG Reporter 📊');
      if (chapterId === 5 && !newBadges.includes('Lead Verifier 🕵️‍♀️')) newBadges.push('Lead Verifier 🕵️‍♀️');

      return {
        ...prev,
        completedChapters: completed,
        totalXp: newXp,
        badges: newBadges
      };
    });
    setActiveView('dashboard');
  };

  const handlePassInventory = () => {
    playSound('success');
    setProgress(prev => ({
      ...prev,
      inventoryGamePassed: true,
      totalXp: prev.totalXp + 300,
      badges: prev.badges.includes('Carbon Accountant 🧮') ? prev.badges : [...prev.badges, 'Carbon Accountant 🧮']
    }));
  };

  const handlePassAudit = () => {
    playSound('success');
    setProgress(prev => ({
      ...prev,
      auditGamePassed: true,
      totalXp: prev.totalXp + 300,
      badges: prev.badges.includes('ISO Auditor 🛡️') ? prev.badges : [...prev.badges, 'ISO Auditor 🛡️']
    }));
  };

  const handlePassExam = (score: number) => {
    playSound('success');
    setProgress(prev => ({
      ...prev,
      examPassed: true,
      examScore: score,
      totalXp: prev.totalXp + 500,
      badges: prev.badges.includes('ISO 14064 Master 🏆') ? prev.badges : [...prev.badges, 'ISO 14064 Master 🏆']
    }));
    setShowCertificate(true);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset your ISO 14064 training progress?')) {
      localStorage.removeItem(STORAGE_KEY);
      setProgress({
        completedChapters: [],
        currentChapterId: 1,
        currentScenarioIndex: 0,
        quizScores: {},
        inventoryGamePassed: false,
        auditGamePassed: false,
        examPassed: false,
        examScore: 0,
        totalXp: 100,
        badges: ['Carbon Novice 🌱']
      });
      setActiveView('dashboard');
    }
  };

  const activeChapter = CHAPTERS.find(c => c.id === selectedChapterId) || CHAPTERS[0];

  return (
    <div className="min-h-screen bg-amber-100 text-black font-sans selection:bg-yellow-300">
      {/* Navigation Bar */}
      <Navbar
        completedCount={progress.completedChapters.length}
        totalChapters={CHAPTERS.length}
        inventoryPassed={progress.inventoryGamePassed}
        auditPassed={progress.auditGamePassed}
        examPassed={progress.examPassed}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onOpenGlossary={() => setShowGlossary(true)}
        onOpenExam={() => setShowExam(true)}
        onOpenCertificate={() => setShowCertificate(true)}
        onResetProgress={handleResetProgress}
        activeView={activeView}
        onNavigate={setActiveView}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {activeView === 'chapter' && (
          <ChapterView
            chapter={activeChapter}
            onBackToDashboard={() => setActiveView('dashboard')}
            onCompleteChapter={handleCompleteChapter}
          />
        )}

        {activeView === 'inventory' && (
          <InventoryMiniGame
            onPassGame={handlePassInventory}
            onBackToDashboard={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'audit' && (
          <AuditMiniGame
            onPassGame={handlePassAudit}
            onBackToDashboard={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'dashboard' && (
          <div className="space-y-10">
            
            {/* Hero Story Banner */}
            <div className="bg-yellow-300 border-4 border-black rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_0_#000] relative overflow-hidden">
              <div className="absolute right-4 -bottom-6 text-9xl opacity-20 pointer-events-none select-none">
                🌍
              </div>
              <div className="max-w-3xl relative z-10">
                <div className="inline-block bg-black text-yellow-300 font-black text-xs px-3 py-1 uppercase tracking-widest mb-3 transform -rotate-1">
                  OFFICIAL 45+ MINUTE COMPREHENSIVE CURRICULUM
                </div>
                <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black mb-4 leading-none">
                  Master ISO 14064 in Storyboard Style!
                </h1>
                <p className="text-base sm:text-lg font-bold text-gray-900 leading-relaxed mb-6">
                  Join Eco-Detective Maya and Dr. Carbon on an epic journey through Greenhouse Gas Accounting, Scope 1-3 quantification, ISO 14064-2 projects, and ISO 14064-3 verification. Zero AI or paid APIs required—fully self-contained!
                </p>

                {/* Stat pills & Quick actions */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="bg-white border-3 border-black px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#000] font-black text-sm">
                    ⭐ XP: {progress.totalXp}
                  </div>
                  <div className="bg-white border-3 border-black px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#000] font-black text-sm">
                    🎖️ Badges: {progress.badges.length}
                  </div>
                  <button
                    onClick={() => handleStartChapter(progress.completedChapters.length < CHAPTERS.length ? progress.completedChapters.length + 1 : 1)}
                    className="bg-black hover:bg-gray-800 text-yellow-300 font-black px-6 py-3 border-3 border-black rounded-xl shadow-[4px_4px_0_0_#000] uppercase text-sm tracking-wider flex items-center gap-2 hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                  >
                    <Play className="w-5 h-5 fill-yellow-300" /> Continue Training
                  </button>
                </div>
              </div>
            </div>

            {/* ISO Professional Tools Bar */}
            <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0_0_#000]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="bg-black text-yellow-300 font-black text-xs px-3 py-1 uppercase">
                    PROFESSIONAL TOOLKIT
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-black mt-1">
                    Interactive ISO 14064 Utilities
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  onClick={() => setShowCalculator(true)}
                  className="bg-yellow-100 hover:bg-yellow-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-yellow-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <Calculator className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">Carbon Calculator</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">Compute Scope 1, 2, 3 tCO2e</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowGwp(true)}
                  className="bg-emerald-100 hover:bg-emerald-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-emerald-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <BookOpen className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">GWP Library</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">IPCC AR6 gas potentials</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowReport(true)}
                  className="bg-sky-100 hover:bg-sky-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-sky-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <FileText className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">GHG Report Generator</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">Clause 9 Assertion output</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowFlashcards(true)}
                  className="bg-purple-100 hover:bg-purple-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-purple-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <Zap className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">Flashcard Arena</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">Rapid ISO exam prep</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowScope3(true)}
                  className="bg-pink-100 hover:bg-pink-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-pink-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <Package className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">Scope 3 Analyzer</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">Value chain categories</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowProject(true)}
                  className="bg-emerald-100 hover:bg-emerald-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-emerald-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <Compass className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">ISO 14064-2 Projects</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">VCU carbon credits</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowAuditor(true)}
                  className="bg-rose-100 hover:bg-rose-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <ShieldCheck className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">Auditor Roleplay</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">ISO 14064-3 verification</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowRoadmap(true)}
                  className="bg-amber-100 hover:bg-amber-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-amber-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <TrendingDown className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">Net-Zero Roadmap</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">Reduction pathways</p>
                  </div>
                </button>

                <button
                  onClick={() => setShowChecklist(true)}
                  className="bg-cyan-100 hover:bg-cyan-200 border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_#000] text-left transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 bg-cyan-400 border-2 border-black rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0_0_#000]">
                    <CheckSquare className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm text-black">Master Checklist</h4>
                    <p className="text-xs font-semibold text-gray-700 mt-1">Clause tracking</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Curriculum Chapters Grid */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="bg-black text-yellow-300 font-black text-xs px-3 py-1 uppercase">
                    CURRICULUM MODULES
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase text-black mt-1">
                    ISO 14064 Chapters (Parts 1, 2 & 3)
                  </h2>
                </div>
                <span className="text-sm font-black bg-white border-2 border-black px-3 py-1 rounded shadow-[2px_2px_0_0_#000]">
                  {progress.completedChapters.length} / {CHAPTERS.length} Completed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CHAPTERS.map((ch, idx) => {
                  const isCompleted = progress.completedChapters.includes(ch.id);
                  return (
                    <div
                      key={ch.id}
                      className={`bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] flex flex-col justify-between transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0_0_#000] relative ${
                        isCompleted ? 'bg-emerald-50/40' : ''
                      }`}
                    >
                      {isCompleted && (
                        <div className="absolute top-4 right-4 bg-emerald-500 text-white border-2 border-black rounded-full p-1.5 shadow-[2px_2px_0_0_#000]">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                      )}

                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-yellow-300 text-black border-2 border-black font-black text-xs px-2.5 py-0.5 uppercase">
                            {ch.code}
                          </span>
                          <span className="text-xs font-bold text-gray-600">
                            ⏱️ ~{ch.estimatedMinutes} mins
                          </span>
                        </div>

                        <h3 className="text-xl font-black text-black mb-2 uppercase">
                          {ch.title}
                        </h3>

                        <p className="text-sm font-semibold text-gray-700 leading-relaxed mb-6">
                          {ch.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t-2 border-black flex items-center justify-between">
                        <span className="text-xs font-black uppercase text-gray-500">
                          {isCompleted ? '✅ Mastered' : `Module #${idx + 1}`}
                        </span>
                        <button
                          onClick={() => handleStartChapter(ch.id)}
                          className={`font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] text-xs uppercase flex items-center gap-1.5 transition-all ${
                            isCompleted 
                              ? 'bg-emerald-200 hover:bg-emerald-300 text-black' 
                              : 'bg-yellow-400 hover:bg-yellow-500 text-black'
                          }`}
                        >
                          <Play className="w-4 h-4 fill-black" /> {isCompleted ? 'Review Chapter' : 'Start Episode'}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Mini-game 1 Card */}
                <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] flex flex-col justify-between hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0_0_#000] transition-all">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-emerald-500 text-white border-2 border-black font-black text-xs px-2.5 py-0.5 uppercase">
                        ISO 14064-1 LAB
                      </span>
                      {progress.inventoryGamePassed && <span className="text-xs">✅ Passed</span>}
                    </div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">
                      EcoCorp GHG Inventory Lab
                    </h3>
                    <p className="text-sm font-semibold text-gray-700 leading-relaxed mb-6">
                      Classify real industrial emission sources into Scope 1, Scope 2, Scope 3, and Excluded with live carbon calculations.
                    </p>
                  </div>
                  <div className="pt-4 border-t-2 border-black flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-gray-500">Interactive Game</span>
                    <button
                      onClick={() => setActiveView('inventory')}
                      className="bg-emerald-400 hover:bg-emerald-500 text-black font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] text-xs uppercase flex items-center gap-1.5"
                    >
                      <BarChart2 className="w-4 h-4" /> Play Lab
                    </button>
                  </div>
                </div>

                {/* Mini-game 2 Card */}
                <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] flex flex-col justify-between hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0_0_#000] transition-all">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-purple-500 text-white border-2 border-black font-black text-xs px-2.5 py-0.5 uppercase">
                        ISO 14064-3 AUDIT
                      </span>
                      {progress.auditGamePassed && <span className="text-xs">✅ Passed</span>}
                    </div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">
                      Verification Detective
                    </h3>
                    <p className="text-sm font-semibold text-gray-700 leading-relaxed mb-6">
                      Inspect draft GHG reports, spot non-conformities, evaluate materiality thresholds, and issue audit opinions.
                    </p>
                  </div>
                  <div className="pt-4 border-t-2 border-black flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-gray-500">Interactive Game</span>
                    <button
                      onClick={() => setActiveView('audit')}
                      className="bg-purple-400 hover:bg-purple-500 text-black font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] text-xs uppercase flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-4 h-4" /> Play Inspector
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Badges & Achievements Section */}
            <div className="bg-white border-4 border-black rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0_0_#000]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-black uppercase text-black">
                  🏅 Carbon Hero Badges Unlocked
                </h3>
                <span className="text-xs font-black bg-yellow-300 border-2 border-black px-3 py-1 rounded">
                  {progress.badges.length} Unlocked
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {progress.badges.map((badge, idx) => (
                  <div key={idx} className="bg-amber-100 border-2 border-black px-4 py-2 rounded-xl font-black text-sm shadow-[2px_2px_0_0_#000] flex items-center gap-2">
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Modals */}
      {showGlossary && <GlossaryModal onClose={() => setShowGlossary(false)} />}
      {showExam && <ExamModal onClose={() => setShowExam(false)} onPassExam={handlePassExam} />}
      {showCertificate && <CertificateModal score={progress.examScore || 95} onClose={() => setShowCertificate(false)} />}
      {showCalculator && <CarbonCalculatorModal isOpen={showCalculator} onClose={() => setShowCalculator(false)} />}
      {showGwp && <GwpLibraryModal isOpen={showGwp} onClose={() => setShowGwp(false)} />}
      {showReport && <ReportGeneratorModal isOpen={showReport} onClose={() => setShowReport(false)} />}
      {showFlashcards && <FlashcardModal isOpen={showFlashcards} onClose={() => setShowFlashcards(false)} />}
      {showScope3 && <Scope3SimulatorModal isOpen={showScope3} onClose={() => setShowScope3(false)} />}
      {showProject && <ProjectCreditCalculatorModal isOpen={showProject} onClose={() => setShowProject(false)} />}
      {showAuditor && <AuditorRoleplayModal isOpen={showAuditor} onClose={() => setShowAuditor(false)} />}
      {showRoadmap && <DecarbonizationRoadmapModal isOpen={showRoadmap} onClose={() => setShowRoadmap(false)} />}
      {showChecklist && <ComplianceChecklistModal isOpen={showChecklist} onClose={() => setShowChecklist(false)} />}
    </div>
  );
}

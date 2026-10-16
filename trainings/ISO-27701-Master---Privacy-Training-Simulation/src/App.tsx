import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProgress } from './types';
import { loadProgress, saveProgress, resetProgress, initialProgress } from './utils/storage';
import { MODULES_DATA } from './data/modulesData';
import { ComicHeader } from './components/ComicHeader';
import { ModuleViewer } from './components/ModuleViewer';
import { AuditSimulator } from './components/AuditSimulator';
import { ExamViewer } from './components/ExamViewer';
import { CertificateView } from './components/CertificateView';
import { PIMSToolbox } from './components/PIMSToolbox';
import { QuickGlossaryPanel } from './components/QuickGlossaryPanel';
import { ResumeSessionToast } from './components/ResumeSessionToast';
import { comicSound } from './utils/sound';
import { 
  ShieldCheck, 
  BookOpen, 
  Building2, 
  Shield, 
  UserCheck, 
  Server, 
  ClipboardCheck, 
  Award, 
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowRight,
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [activeStep, setActiveStep] = useState<number>(progress.currentModuleId || 1);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [isToolboxOpen, setIsToolboxOpen] = useState<boolean>(false);
  const [isQuickGlossaryOpen, setIsQuickGlossaryOpen] = useState<boolean>(false);
  const [showResumeToast, setShowResumeToast] = useState<boolean>(() => {
    return (
      (progress.currentModuleId && progress.currentModuleId > 1) ||
      progress.completedModules.length > 0 ||
      progress.auditCompleted ||
      progress.examCompleted
    );
  });

  const stepperRef = useRef<HTMLDivElement>(null);

  const scrollStepper = (direction: 'left' | 'right') => {
    if (stepperRef.current) {
      const scrollAmount = 260;
      stepperRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      comicSound.playClick();
    }
  };

  // Sync state to localStorage whenever progress updates
  const handleUpdateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress(prev => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  };

  const handleSelectStep = (stepId: number) => {
    setSlideDirection(stepId >= activeStep ? 'next' : 'prev');
    setActiveStep(stepId);
    handleUpdateProgress(prev => ({
      ...prev,
      currentModuleId: stepId
    }));
    comicSound.playClick();
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all simulation progress?')) {
      const reset = resetProgress();
      setProgress(reset);
      setActiveStep(1);
      setShowResumeToast(false);
      comicSound.playZap();
    }
  };

  const currentModule = MODULES_DATA.find(m => m.id === activeStep);

  const stepsList = [
    { id: 1, title: 'Mod 1: PIMS Fundamentals', icon: ShieldCheck, type: 'module' },
    { id: 2, title: 'Mod 2: Clause 5 Requirements', icon: Building2, type: 'module' },
    { id: 3, title: 'Mod 3: Clause 6 Guidance', icon: Shield, type: 'module' },
    { id: 4, title: 'Mod 4: Clause 7 Controllers', icon: UserCheck, type: 'module' },
    { id: 5, title: 'Mod 5: Clause 8 Processors', icon: Server, type: 'module' },
    { id: 6, title: 'Mod 6: Lead Audit Simulator', icon: ClipboardCheck, type: 'audit' },
    { id: 7, title: 'Mod 7: Certification Exam', icon: Award, type: 'exam' }
  ];

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 selection:bg-yellow-300 selection:text-slate-900 flex flex-col">
      {/* Sticky Header */}
      <ComicHeader
        progress={progress}
        onUpdateProgress={handleUpdateProgress}
        onOpenToolbox={() => setIsToolboxOpen(true)}
        onOpenQuickGlossary={() => setIsQuickGlossaryOpen(true)}
        onReset={handleResetProgress}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {/* Module Stepper Bar */}
        <div className="relative flex items-center gap-2 bg-white border-4 border-slate-900 rounded-2xl p-2.5 shadow-[6px_6px_0_0_#0f172a]">
          {/* Left Navigation Arrow */}
          <button
            onClick={() => scrollStepper('left')}
            className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-slate-900 p-2.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] shrink-0 transition-all z-10 flex items-center justify-center cursor-pointer"
            title="Önceki Modüller"
            aria-label="Previous Modules"
          >
            <ChevronLeft className="w-5 h-5 font-black stroke-[3]" />
          </button>

          {/* Scrollable Track - Hidden Scrollbar */}
          <div 
            ref={stepperRef}
            className="flex-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth py-1"
          >
            <div className="flex items-center gap-2 min-w-max">
              {stepsList.map(step => {
                const isCompleted = step.id <= 5 
                  ? progress.completedModules.includes(step.id)
                  : step.id === 6 
                  ? progress.auditCompleted 
                  : progress.examCompleted;

                const isActive = activeStep === step.id;
                const StepIcon = step.icon;

                return (
                  <button
                    key={step.id}
                    onClick={() => handleSelectStep(step.id)}
                    className={`w-44 sm:w-48 p-2.5 rounded-xl border-3 border-slate-900 text-left transition-all shadow-[2px_2px_0_0_#0f172a] flex flex-col justify-between shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-yellow-400 text-slate-900 scale-102 ring-2 ring-slate-900'
                        : isCompleted
                        ? 'bg-emerald-300 text-slate-900'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <StepIcon className="w-4 h-4 text-slate-900" />
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-slate-900" />
                      ) : (
                        <span className="text-[10px] font-black text-slate-500">#{step.id}</span>
                      )}
                    </div>
                    <div className="text-xs font-black tracking-tight truncate mt-1">
                      {step.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Navigation Arrow */}
          <button
            onClick={() => scrollStepper('right')}
            className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-slate-900 p-2.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] shrink-0 transition-all z-10 flex items-center justify-center cursor-pointer"
            title="Sonraki Modüller"
            aria-label="Next Modules"
          >
            <ChevronRight className="w-5 h-5 font-black stroke-[3]" />
          </button>
        </div>

        {/* ACTIVE CONTENT VIEW WITH SMOOTH PAGE TRANSITIONS */}
        <div className="overflow-hidden relative min-h-[500px]">
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.div
              key={activeStep}
              custom={slideDirection}
              initial={(dir: 'next' | 'prev') => ({
                opacity: 0,
                x: dir === 'next' ? 40 : -40,
                scale: 0.99
              })}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  duration: 0.22,
                  ease: [0.25, 0.1, 0.25, 1.0]
                }
              }}
              exit={(dir: 'next' | 'prev') => ({
                opacity: 0,
                x: dir === 'next' ? -40 : 40,
                scale: 0.99,
                transition: {
                  duration: 0.18,
                  ease: [0.25, 0.1, 0.25, 1.0]
                }
              })}
              className="w-full"
            >
              {activeStep <= 5 && currentModule && (
                <ModuleViewer
                  module={currentModule}
                  progress={progress}
                  onUpdateProgress={handleUpdateProgress}
                  onNavigateNext={() => {
                    const next = Math.min(7, activeStep + 1);
                    setSlideDirection('next');
                    setActiveStep(next);
                  }}
                />
              )}

              {/* STEP 6: AUDIT SIMULATOR */}
              {activeStep === 6 && (
                <AuditSimulator
                  progress={progress}
                  onUpdateProgress={handleUpdateProgress}
                  onNavigateNext={() => {
                    setSlideDirection('next');
                    setActiveStep(7);
                  }}
                />
              )}

              {/* STEP 7: CERTIFICATION EXAM */}
              {activeStep === 7 && !progress.examCompleted && (
                <ExamViewer
                  progress={progress}
                  onUpdateProgress={handleUpdateProgress}
                  onNavigateToCertificate={() => {
                    // Stay on step 7 to view certificate
                  }}
                />
              )}

              {/* STEP 7 COMPLETED: CERTIFICATE DISPLAY */}
              {activeStep === 7 && progress.examCompleted && (
                <CertificateView progress={progress} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* PIMS Toolbox Modal Overlay */}
      {isToolboxOpen && (
        <PIMSToolbox 
          onClose={() => setIsToolboxOpen(false)} 
          onOpenQuickGlossary={() => setIsQuickGlossaryOpen(true)}
          progress={progress}
        />
      )}

      {/* Quick Glossary Floating Panel */}
      <QuickGlossaryPanel
        isOpen={isQuickGlossaryOpen}
        onClose={() => setIsQuickGlossaryOpen(false)}
      />

      {/* Floating Quick Glossary Launcher Button */}
      {!isQuickGlossaryOpen && (
        <button
          onClick={() => {
            comicSound.playClick();
            setIsQuickGlossaryOpen(true);
          }}
          className="fixed bottom-5 right-5 z-40 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-xs px-3.5 py-2.5 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0_0_#0f172a] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          title="Open Quick Glossary Search"
        >
          <div className="w-6 h-6 bg-purple-500 text-white rounded-lg border border-slate-900 flex items-center justify-center font-black">
            <BookOpen className="w-3.5 h-3.5" />
          </div>
          <span>Quick Glossary</span>
          <span className="bg-slate-900 text-yellow-300 text-[10px] px-1.5 py-0.2 rounded font-black">
            ISO 27701
          </span>
        </button>
      )}

      {/* Subtle Toast Notification on App Load */}
      {showResumeToast && (
        <ResumeSessionToast
          lastModuleId={progress.currentModuleId || 1}
          lastModuleTitle={stepsList.find(s => s.id === (progress.currentModuleId || 1))?.title || 'Mod 1: PIMS Fundamentals'}
          onJumpToLast={(modId) => handleSelectStep(modId)}
          onStartFromBeginning={() => handleSelectStep(1)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white border-t-4 border-slate-900 py-6 px-4 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span>ISO/IEC 27701:2019 Privacy Information Management System (PIMS) Academy</span>
          </div>
          <div>
            100% Client-Side Self-Contained Simulation • Built with React, TypeScript & Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
}

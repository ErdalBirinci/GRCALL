import React, { useState, useEffect } from 'react';
import { ISO_MODULES } from './data/modulesData';
import { UserProgress, ModuleData } from './types';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ModuleView } from './components/ModuleView';
import { CertificateModal } from './components/CertificateModal';
import { GlossaryDrawer } from './components/GlossaryDrawer';

const STORAGE_KEY = 'iso45001_master_simulator_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedModules: [],
  moduleScores: {},
  quizAnswers: {},
  totalTimeSeconds: 0,
  userName: '',
  isCertified: false,
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return DEFAULT_PROGRESS;
  });

  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);

  // Timer effect to accumulate total training time
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        totalTimeSeconds: prev.totalTimeSeconds + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // fallback
    }
  }, [progress]);

  const handleCompleteModule = (moduleId: string, score: number) => {
    setProgress((prev) => {
      const completed = prev.completedModules.includes(moduleId)
        ? prev.completedModules
        : [...prev.completedModules, moduleId];

      const newScores = {
        ...prev.moduleScores,
        [moduleId]: Math.max(prev.moduleScores[moduleId] || 0, score),
      };

      const isCertified = completed.length === ISO_MODULES.length;

      return {
        ...prev,
        completedModules: completed,
        moduleScores: newScores,
        isCertified,
      };
    });
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all training progress?')) {
      setProgress(DEFAULT_PROGRESS);
      setActiveModuleId(null);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleUpdateName = (name: string) => {
    setProgress((prev) => ({ ...prev, userName: name }));
  };

  const activeModule = ISO_MODULES.find((m) => m.id === activeModuleId);

  return (
    <div className="min-h-screen bg-amber-50 text-gray-900 font-sans selection:bg-amber-300 selection:text-black pb-16">
      <Navbar
        totalTimeSeconds={progress.totalTimeSeconds}
        completedCount={progress.completedModules.length}
        totalModules={ISO_MODULES.length}
        onReset={handleReset}
        onOpenCertificate={() => setShowCertificate(true)}
        onGoHome={() => setActiveModuleId(null)}
        onOpenGlossary={() => setShowGlossary(true)}
        isCertified={progress.isCertified}
      />

      <main>
        {activeModule ? (
          <ModuleView
            module={activeModule}
            onCompleteModule={handleCompleteModule}
            onBack={() => setActiveModuleId(null)}
            isAlreadyCompleted={progress.completedModules.includes(activeModule.id)}
          />
        ) : (
          <Dashboard
            modules={ISO_MODULES}
            progress={progress}
            onSelectModule={(mod) => setActiveModuleId(mod.id)}
            onOpenCertificate={() => setShowCertificate(true)}
            onPassExam={(score) => {
              // mark all modules completed or certify
              ISO_MODULES.forEach(m => handleCompleteModule(m.id, score));
              setShowCertificate(true);
            }}
          />
        )}
      </main>

      {showCertificate && (
        <CertificateModal
          userName={progress.userName}
          totalTimeSeconds={progress.totalTimeSeconds}
          onUpdateName={handleUpdateName}
          onClose={() => setShowCertificate(false)}
        />
      )}

      <GlossaryDrawer
        isOpen={showGlossary}
        onClose={() => setShowGlossary(false)}
      />
    </div>
  );
}

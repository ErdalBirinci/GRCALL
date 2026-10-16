import React, { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { MODULES_DATA } from './data/modulesData';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { ModuleView } from './components/ModuleView';
import { DepartmentAuditModal } from './components/DepartmentAuditModal';
import { GlossaryModal } from './components/GlossaryModal';
import { NotepadModal } from './components/NotepadModal';
import { ExamView } from './components/ExamView';
import { CertificateModal } from './components/CertificateModal';

const STORAGE_KEY = 'iso_30415_storybook_academy_progress_v1';

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'module' | 'audit' | 'exam'>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Modals state
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [notepadOpen, setNotepadOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);

  // Progress state with localStorage persistence
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load progress from localStorage", e);
    }
    return {
      completedModules: [],
      quizScores: {},
      auditCompleted: false,
      notes: "My ISO 30415 Study Notes:\n- ISO 30415 applies to all organizations wanting to improve D&I.\n- Focus on the PDCA cycle: Plan, Do, Check, Act.\n- Leadership commitment and governance are critical (Clause 5).",
      examPassed: false,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  }, [progress]);

  // Web Audio Synth for Sound FX
  const playSound = (freq = 523.25, duration = 0.1) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context might be restricted before user interaction
    }
  };

  const handleSelectModule = (moduleId: number) => {
    playSound(440);
    setSelectedModuleId(moduleId);
    setCurrentView('module');
  };

  const handleCompleteModule = (moduleId: number, score: number) => {
    playSound(659.25); // E5
    setProgress(prev => {
      const completed = prev.completedModules.includes(moduleId)
        ? prev.completedModules
        : [...prev.completedModules, moduleId];
      
      const currentScore = prev.quizScores[moduleId] || 0;
      const bestScore = Math.max(currentScore, score);

      return {
        ...prev,
        completedModules: completed,
        quizScores: {
          ...prev.quizScores,
          [moduleId]: bestScore,
        },
      };
    });
  };

  const handleNextModule = (nextModuleId: number) => {
    playSound(523.25);
    setSelectedModuleId(nextModuleId);
  };

  const handleAuditComplete = () => {
    playSound(783.99); // G5
    setProgress(prev => ({
      ...prev,
      auditCompleted: true,
    }));
  };

  const handlePassExam = (score: number, userName: string) => {
    playSound(880); // A5
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    setProgress(prev => ({
      ...prev,
      examPassed: true,
      examScore: score,
      userName,
      completionDate: dateStr,
    }));
    setCertificateOpen(true);
  };

  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all your ISO 30415 academy progress?")) {
      const fresh: UserProgress = {
        completedModules: [],
        quizScores: {},
        auditCompleted: false,
        notes: "",
        examPassed: false,
      };
      setProgress(fresh);
      setCurrentView('dashboard');
    }
  };

  const currentModuleData = MODULES_DATA.find(m => m.id === selectedModuleId) || MODULES_DATA[0];

  return (
    <div className="min-h-screen bg-amber-50/30 text-slate-900 font-sans selection:bg-amber-300">
      
      <Navbar
        currentView={currentView}
        setCurrentView={(v) => { playSound(493.88); setCurrentView(v); }}
        progress={progress}
        onOpenGlossary={() => { playSound(587.33); setGlossaryOpen(true); }}
        onOpenNotepad={() => { playSound(587.33); setNotepadOpen(true); }}
        onResetProgress={handleResetProgress}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      <main className="pb-16">
        {currentView === 'dashboard' && (
          <DashboardView
            progress={progress}
            onSelectModule={handleSelectModule}
            onStartAudit={() => { playSound(523.25); setCurrentView('audit'); }}
            onStartExam={() => { playSound(523.25); setCurrentView('exam'); }}
            onOpenCertificate={() => { playSound(659.25); setCertificateOpen(true); }}
          />
        )}

        {currentView === 'module' && (
          <ModuleView
            module={currentModuleData}
            onBackToDashboard={() => setCurrentView('dashboard')}
            onCompleteModule={handleCompleteModule}
            onNextModule={handleNextModule}
            totalModules={MODULES_DATA.length}
          />
        )}

        {currentView === 'audit' && (
          <DepartmentAuditModal
            onBackToDashboard={() => setCurrentView('dashboard')}
            onAuditComplete={handleAuditComplete}
          />
        )}

        {currentView === 'exam' && (
          <ExamView
            onBackToDashboard={() => setCurrentView('dashboard')}
            onPassExam={handlePassExam}
          />
        )}
      </main>

      {/* Modals */}
      {glossaryOpen && (
        <GlossaryModal onClose={() => setGlossaryOpen(false)} />
      )}

      {notepadOpen && (
        <NotepadModal
          notes={progress.notes}
          setNotes={(newNotes) => setProgress(prev => ({ ...prev, notes: newNotes }))}
          onClose={() => setNotepadOpen(false)}
        />
      )}

      {certificateOpen && (
        <CertificateModal
          progress={progress}
          onClose={() => setCertificateOpen(false)}
        />
      )}

    </div>
  );
}

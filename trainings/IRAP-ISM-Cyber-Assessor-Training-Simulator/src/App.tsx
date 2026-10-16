import React, { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { ALL_BADGES } from './data/badgesData';
import { Header } from './components/Header';
import { ChaptersView } from './components/ChaptersView';
import { AuditWorkbench } from './components/AuditWorkbench';
import { E8Calculator } from './components/E8Calculator';
import { IsmExplorer } from './components/IsmExplorer';
import { CasesSimulator } from './components/CasesSimulator';
import { ExamView } from './components/ExamView';
import { CertificateModal } from './components/CertificateModal';
import { GlossaryModal } from './components/GlossaryModal';
import { NotesDrawer } from './components/NotesDrawer';
import { CharacterSelectModal } from './components/CharacterSelectModal';
import { ReportGeneratorModal } from './components/ReportGeneratorModal';
import { FlashcardsModal } from './components/FlashcardsModal';
import { ThreatModelingModal } from './components/ThreatModelingModal';
import { EvidenceGameModal } from './components/EvidenceGameModal';
import { AnalyticsModal } from './components/AnalyticsModal';
import { IncidentPlaybookModal } from './components/IncidentPlaybookModal';
import { ISM_CONTROLS_DATABASE } from './data/ismControlsData';
import { X, FileText } from 'lucide-react';

const STORAGE_KEY = 'irap_ism_simulation_progress_v2';

const DEFAULT_PROGRESS: UserProgress = {
  characterId: 'jack',
  userName: 'Candidate Assessor',
  userRole: 'Infosec Registered Assessor Candidate',
  activeChapterId: 1,
  completedChapters: [],
  unlockedBadges: [],
  totalScore: 0,
  timeSpentSeconds: 0,
  comicChoicesMade: {},
  notes: [
    'ISM Control ISM-0580: MFA is mandatory for all remote access and administrative tasks.',
    'Essential Eight ML3 requires patching critical vulnerabilities within 48 hours.'
  ],
  bookmarks: [],
  e8Scores: {
    'Application Control': 'ML1',
    'Patch Applications': 'ML2',
    'Configure Microsoft Office Macro Settings': 'ML2',
    'User Application Hardening': 'ML1',
    'Restrict Administrative Privileges': 'ML2',
    'Patch Operating Systems': 'ML2',
    'Multi-Factor Authentication': 'ML2',
    'Regular Backups': 'ML3'
  }
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved progress', e);
    }
    return DEFAULT_PROGRESS;
  });

  const [activeTab, setActiveTab] = useState<'chapters' | 'workbench' | 'e8' | 'ism' | 'cases' | 'exam'>('chapters');
  const [showGlossary, setShowGlossary] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [showFlashcardsModal, setShowFlashcardsModal] = useState<boolean>(false);
  const [showThreatModal, setShowThreatModal] = useState<boolean>(false);
  const [showEvidenceModal, setShowEvidenceModal] = useState<boolean>(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState<boolean>(false);
  const [showIncidentModal, setShowIncidentModal] = useState<boolean>(false);
  const [showCharacterSelect, setShowCharacterSelect] = useState<boolean>(!progress.userName || progress.userName === 'Candidate Assessor');
  const [inspectedIsmId, setInspectedIsmId] = useState<string | null>(null);

  // Active Timer for tracking user training time towards 45+ minutes
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = { ...prev, timeSpentSeconds: prev.timeSpentSeconds + 1 };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Save progress changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const handleSelectCharacter = (characterId: string, userName: string, userRole: string) => {
    setProgress(prev => ({
      ...prev,
      characterId,
      userName,
      userRole
    }));
    setShowCharacterSelect(false);
  };

  const handleSelectChoice = (panelId: string, choiceId: string, scoreDelta: number, isCorrect: boolean) => {
    // Only grant score points if this choice hasn't been made yet
    const alreadyAnswered = !!progress.comicChoicesMade[panelId];

    setProgress(prev => ({
      ...prev,
      totalScore: alreadyAnswered ? prev.totalScore : prev.totalScore + scoreDelta,
      comicChoicesMade: {
        ...prev.comicChoicesMade,
        [panelId]: choiceId
      }
    }));
  };

  const handleCompleteChapter = (chapterId: number, badgeReward: string) => {
    setProgress(prev => {
      const completed = prev.completedChapters.includes(chapterId)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterId];

      const badges = prev.unlockedBadges.includes(badgeReward)
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, badgeReward];

      return {
        ...prev,
        completedChapters: completed,
        unlockedBadges: badges,
        activeChapterId: Math.min(6, chapterId + 1)
      };
    });
  };

  const handleAddScore = (points: number) => {
    setProgress(prev => ({
      ...prev,
      totalScore: prev.totalScore + points
    }));
  };

  const handlePassExam = (scorePercentage: number) => {
    setProgress(prev => {
      const badges = prev.unlockedBadges.includes('IRAP Certified Assessor')
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, 'IRAP Certified Assessor'];

      return {
        ...prev,
        examCompleted: true,
        examScore: scorePercentage,
        unlockedBadges: badges,
        totalScore: prev.totalScore + 500
      };
    });
    setShowCertificate(true);
  };

  const handleAddNote = (note: string) => {
    setProgress(prev => ({
      ...prev,
      notes: [note, ...prev.notes]
    }));
  };

  const handleDeleteNote = (index: number) => {
    setProgress(prev => ({
      ...prev,
      notes: prev.notes.filter((_, i) => i !== index)
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset your training simulation progress?')) {
      localStorage.removeItem(STORAGE_KEY);
      setProgress(DEFAULT_PROGRESS);
      setShowCharacterSelect(true);
      setActiveTab('chapters');
    }
  };

  const inspectedIsmControl = inspectedIsmId ? ISM_CONTROLS_DATABASE.find(c => c.id === inspectedIsmId) : null;

  return (
    <div className="min-h-screen bg-halftone text-slate-900 font-sans flex flex-col antialiased selection:bg-amber-300 selection:text-slate-950">
      {/* App Header Bar */}
      <Header
        progress={progress}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenGlossary={() => setShowGlossary(true)}
        onOpenNotes={() => setShowNotes(true)}
        onOpenReport={() => setShowReportModal(true)}
        onOpenFlashcards={() => setShowFlashcardsModal(true)}
        onOpenThreatCanvas={() => setShowThreatModal(true)}
        onOpenEvidenceGame={() => setShowEvidenceModal(true)}
        onOpenAnalytics={() => setShowAnalyticsModal(true)}
        onOpenIncidentPlaybook={() => setShowIncidentModal(true)}
        onResetProgress={handleResetProgress}
      />

      {/* Main Container */}
      <main className="flex-1 pb-16">
        {activeTab === 'chapters' && (
          <ChaptersView
            progress={progress}
            onSelectChoice={handleSelectChoice}
            onCompleteChapter={handleCompleteChapter}
            onOpenIsmModal={(ismId) => setInspectedIsmId(ismId)}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'workbench' && <AuditWorkbench />}

        {activeTab === 'e8' && <E8Calculator />}

        {activeTab === 'ism' && <IsmExplorer />}

        {activeTab === 'cases' && <CasesSimulator onAddScore={handleAddScore} />}

        {activeTab === 'exam' && (
          <ExamView
            onPassExam={handlePassExam}
            onOpenCertificate={() => setShowCertificate(true)}
          />
        )}
      </main>

      {/* Character Selection Modal */}
      {showCharacterSelect && (
        <CharacterSelectModal onSelectCharacter={handleSelectCharacter} />
      )}

      {/* Glossary Modal */}
      {showGlossary && <GlossaryModal onClose={() => setShowGlossary(false)} />}

      {/* Notes Drawer */}
      {showNotes && (
        <NotesDrawer
          notes={progress.notes}
          onAddNote={handleAddNote}
          onDeleteNote={handleDeleteNote}
          onClose={() => setShowNotes(false)}
        />
      )}

      {/* Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          progress={progress}
          onClose={() => setShowCertificate(false)}
        />
      )}

      {/* SAR Report Generator Modal */}
      {showReportModal && (
        <ReportGeneratorModal
          progress={progress}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {/* Flashcards Modal */}
      {showFlashcardsModal && (
        <FlashcardsModal onClose={() => setShowFlashcardsModal(false)} />
      )}

      {/* Threat Modeling Canvas Modal */}
      {showThreatModal && (
        <ThreatModelingModal onClose={() => setShowThreatModal(false)} />
      )}

      {/* Evidence Matcher Game Modal */}
      {showEvidenceModal && (
        <EvidenceGameModal
          onAddScore={handleAddScore}
          onClose={() => setShowEvidenceModal(false)}
        />
      )}

      {/* Analytics Competency Radar Modal */}
      {showAnalyticsModal && (
        <AnalyticsModal
          progress={progress}
          onClose={() => setShowAnalyticsModal(false)}
        />
      )}

      {/* Incident Response Playbook Modal */}
      {showIncidentModal && (
        <IncidentPlaybookModal onClose={() => setShowIncidentModal(false)} />
      )}

      {/* ISM Control Inspector Modal */}
      {inspectedIsmControl && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white comic-border-lg rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setInspectedIsmId(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="bg-slate-900 text-amber-400 font-mono text-xs font-black px-2.5 py-0.5 rounded comic-border">
                {inspectedIsmControl.id}
              </span>
              <span className="text-xs font-bold text-slate-500">Revision {inspectedIsmControl.revision}</span>
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-2">{inspectedIsmControl.title}</h3>
            <p className="text-xs font-semibold text-slate-500 mb-3">{inspectedIsmControl.guideline}</p>

            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-slate-800 font-medium mb-4">
              {inspectedIsmControl.description}
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-300 text-xs text-emerald-950 font-medium mb-4">
              <strong className="block text-emerald-900 uppercase text-[10px] mb-1">Audit Evidence Requirement:</strong>
              {inspectedIsmControl.auditEvidence}
            </div>

            <button
              onClick={() => {
                setInspectedIsmId(null);
                setActiveTab('ism');
              }}
              className="w-full py-2 bg-slate-900 text-amber-400 font-black rounded-xl text-xs comic-border hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Open in ISM Control Matrix Explorer 🔍
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


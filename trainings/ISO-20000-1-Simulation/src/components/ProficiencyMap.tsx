import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { UserProgress, AppMode } from '../types';
import { EXAM_QUESTIONS } from '../data/examData';
import { AUDIT_CASES } from '../data/auditData';
import { FLASHCARDS_DATA } from '../data/flashcardsData';
import { CHAPTERS_DATA } from '../data/chaptersData';
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  Award,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Layers,
  FileCheck,
  ArrowRight,
  TrendingUp,
  RotateCcw,
  HelpCircle,
  X,
} from 'lucide-react';

interface ClauseMapInfo {
  number: string;
  title: string;
  description: string;
  chapterId: number;
  subTopics: string[];
  keyAuditRisk: string;
  examQuestionClauseMatch: string;
}

const CLAUSES_DEFINITION: ClauseMapInfo[] = [
  {
    number: 'Clause 4',
    title: 'Context of the Organization',
    description: 'Determine internal/external context, interested parties requirements, and formal SMS scope boundary.',
    chapterId: 1,
    subTopics: ['Internal & External Issues', 'Interested Parties', 'SMS Scope Definition', 'Process Interfaces'],
    keyAuditRisk: 'Undefined scope boundaries leading to unmonitored critical third-party dependencies.',
    examQuestionClauseMatch: 'Clause 4',
  },
  {
    number: 'Clause 5',
    title: 'Leadership & Governance',
    description: 'Top management commitment, Service Management Policy, organizational roles, and authority delegation.',
    chapterId: 2,
    subTopics: ['Management Commitment', 'SMS Policy Approval', 'Roles & Responsibilities', 'Resource Allocation'],
    keyAuditRisk: 'Lack of top management evidence in management reviews or policy authorization.',
    examQuestionClauseMatch: 'Clause 5',
  },
  {
    number: 'Clause 6',
    title: 'Planning & Risk Management',
    description: 'Addressing risks and opportunities, establishing SMART service management objectives and plans.',
    chapterId: 3,
    subTopics: ['Risk Assessment', 'Opportunity Tracking', 'SMART Objectives', 'SMS Plan Execution'],
    keyAuditRisk: 'Unquantified risks without documented risk treatment actions or assigned risk owners.',
    examQuestionClauseMatch: 'Clause 6',
  },
  {
    number: 'Clause 7',
    title: 'Support of the SMS',
    description: 'Provisioning human/technical resources, competence, awareness, internal/external communications, and document control.',
    chapterId: 4,
    subTopics: ['Resource Provisioning', 'Staff Competence', 'Awareness', 'Document Control & Versioning'],
    keyAuditRisk: 'Uncontrolled process documentation, outdated procedures, or missing competence records.',
    examQuestionClauseMatch: 'Clause 7',
  },
  {
    number: 'Clause 8',
    title: 'Operation of the SMS (ITSM Core)',
    description: 'Service Portfolio, SLAs, Capacity, Budgeting, Change, Release, Incident, Problem, Security & Continuity.',
    chapterId: 5,
    subTopics: ['Portfolio & Catalog', 'SLAs & Contracts', 'Capacity & Demand', 'Change & Release', 'Incident & Problem', 'Security & BCM'],
    keyAuditRisk: 'Emergency changes bypassing CAB review or misaligned underpinning supplier agreements.',
    examQuestionClauseMatch: 'Clause 8',
  },
  {
    number: 'Clause 9',
    title: 'Performance Evaluation',
    description: 'Monitoring KPIs, satisfaction measurement, objective internal auditing, and executive management reviews.',
    chapterId: 9,
    subTopics: ['KPI Monitoring', 'Customer Satisfaction', 'Internal Auditing', 'Management Review'],
    keyAuditRisk: 'Self-auditing by process owners or failure to conduct annual executive management reviews.',
    examQuestionClauseMatch: 'Clause 9',
  },
  {
    number: 'Clause 10',
    title: 'Continual Improvement',
    description: 'Managing non-conformities, root-cause corrective action, and maintaining the Continual Improvement Register (CIR).',
    chapterId: 10,
    subTopics: ['Non-conformity Handling', 'Corrective Action', 'Improvement Opportunities', 'CIR Governance'],
    keyAuditRisk: 'Recurring incidents without logged corrective actions or empty Continual Improvement Register.',
    examQuestionClauseMatch: 'Clause 10',
  },
];

// Targeted practice quiz questions for each clause
const CLAUSE_PRACTICE_QUESTIONS: Record<string, { question: string; options: string[]; answer: number; explanation: string }[]> = {
  'Clause 4': [
    {
      question: 'When establishing the scope of an SMS under Clause 4.3, what must be considered?',
      options: [
        'Only internal IT department employee headcounts.',
        'Internal/external issues, interested parties requirements, and service boundaries.',
        'Exclusively the hardware inventory in the primary data center.',
      ],
      answer: 1,
      explanation: 'Clause 4.3 requires considering internal and external context, requirements of interested parties, and service boundaries.',
    },
    {
      question: 'Why must process interfaces with external suppliers be documented in Clause 4?',
      options: [
        'To shift 100% legal liability to the supplier during outages.',
        'To ensure clear boundary handoffs and responsibility alignment across service delivery.',
        'Process interfaces do not need documentation under ISO 20000-1.',
      ],
      answer: 1,
      explanation: 'Interfaces specify where responsibilities transition between internal teams and external providers.',
    },
  ],
  'Clause 5': [
    {
      question: 'Which responsibility belongs strictly to Top Management under Clause 5.1?',
      options: [
        'Resetting user domain passwords.',
        'Ensuring the Service Management Policy and SMS objectives are established and compatible with strategy.',
        'Writing shell scripts for backup automation.',
      ],
      answer: 1,
      explanation: 'Top Management must demonstrate leadership by establishing policy, objectives, and allocating resources.',
    },
    {
      question: 'Who must authorize the Service Management Policy?',
      options: ['The Service Desk Lead Analyst.', 'Top Management.', 'An external software vendor.'],
      answer: 1,
      explanation: 'Top Management is accountable for approving and endorsing the Service Management Policy.',
    },
  ],
  'Clause 6': [
    {
      question: 'What is required when planning Service Management Objectives under Clause 6.2?',
      options: [
        'Objectives must be vague to allow flexible interpretation.',
        'Objectives must be measurable, monitored, communicated, and aligned with policy.',
        'Objectives are optional if incident rates are low.',
      ],
      answer: 1,
      explanation: 'Clause 6.2 mandates SMART, measurable objectives with defined responsibilities and target deadlines.',
    },
    {
      question: 'How should risks to the SMS be handled under Clause 6.1?',
      options: [
        'Ignore low probability risks completely.',
        'Identify, analyze, evaluate risks, and define actionable risk treatment plans.',
        'Risks are only evaluated during external certification audits.',
      ],
      answer: 1,
      explanation: 'Risk management requires proactive identification, evaluation, and documented risk treatment actions.',
    },
  ],
  'Clause 7': [
    {
      question: 'What requirement applies to Documented Information under Clause 7.5?',
      options: [
        'Documents can be stored anywhere without version control.',
        'Documents must be controlled for identification, format, review, approval, and access protection.',
        'Only printed hard copies are accepted during audits.',
      ],
      answer: 1,
      explanation: 'Clause 7.5 requires strict document control, including version history, approval signatures, and security controls.',
    },
    {
      question: 'How must staff competence be assured under Clause 7.2?',
      options: [
        'Based solely on self-declared resumes without verification.',
        'Determine required competence, provide training or education, and retain documented evidence.',
        'Competence applies only to team managers.',
      ],
      answer: 1,
      explanation: 'Clause 7.2 requires identifying competence requirements and keeping records of training and qualifications.',
    },
  ],
  'Clause 8': [
    {
      question: 'What is mandatory for emergency changes under Clause 8.5.1?',
      options: [
        'Emergency changes require no post-implementation review or record.',
        'A defined emergency change procedure with post-implementation verification.',
        'Emergency changes must wait for the monthly CAB meeting.',
      ],
      answer: 1,
      explanation: 'Emergency changes must follow expedited procedures and be thoroughly reviewed after execution.',
    },
    {
      question: 'What is the purpose of Problem Management under Clause 8.6.3?',
      options: [
        'To close incidents quickly using workarounds without investigating root causes.',
        'To identify root causes, prevent recurring incidents, and log known errors.',
        'To order new hardware replacement parts.',
      ],
      answer: 1,
      explanation: 'Problem Management analyzes root cause to eliminate recurring service disruptions.',
    },
  ],
  'Clause 9': [
    {
      question: 'What rule governs Internal Auditors under Clause 9.2?',
      options: [
        'Auditors must audit their own daily work to ensure high accuracy.',
        'Auditors must be independent and objective, and not audit their own work.',
        'Internal audits are only performed once every 5 years.',
      ],
      answer: 1,
      explanation: 'Auditor objectivity is vital; auditors cannot audit their own process or operations.',
    },
    {
      question: 'What is an output of Management Review under Clause 9.3?',
      options: [
        'Decisions on improvement opportunities, SMS changes, and resource needs.',
        'Instant cancellation of all active vendor contracts.',
        'Daily incident ticket stats.',
      ],
      answer: 0,
      explanation: 'Management review outputs include decisions regarding improvements, SMS updates, and resource adjustments.',
    },
  ],
  'Clause 10': [
    {
      question: 'What should happen when a Non-conformity is identified under Clause 10.1?',
      options: [
        'Conceal the non-conformity until the auditor leaves.',
        'React to non-conformity, take action to control it, evaluate root cause, and implement corrective action.',
        'Delete the affected process document.',
      ],
      answer: 1,
      explanation: 'Clause 10.1 requires taking corrective action to eliminate root causes and prevent recurrence.',
    },
    {
      question: 'What tool is used to record and prioritize improvement initiatives under Clause 10.2?',
      options: ['Emergency RFC Log.', 'Continual Improvement Register (CIR).', 'Personal notebook.'],
      answer: 1,
      explanation: 'The CIR centrally tracks, evaluates, and manages opportunities for service improvement.',
    },
  ],
};

interface Props {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  setMode: (mode: AppMode) => void;
}

export const ProficiencyMap: React.FC<Props> = ({
  progress,
  onUpdateProgress,
  setMode,
}) => {
  const [filter, setFilter] = useState<'all' | 'needs_review' | 'mastered'>('all');
  const [activeQuizClause, setActiveQuizClause] = useState<string | null>(null);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);

  // Helper to compute Clause Proficiency %
  const calculateClauseProficiency = (clause: ClauseMapInfo): number => {
    let score = 0;

    // 1. Saved score boost if user practiced specifically
    const savedScore = progress.clauseScores?.[clause.number];
    if (savedScore !== undefined) {
      return savedScore;
    }

    // 2. Quest Chapter Completion (40 pts)
    if (progress.completedChapters.includes(clause.chapterId)) {
      score += 40;
    }

    // 3. Audit Cases solved for this clause (25 pts)
    const auditCasesForClause = AUDIT_CASES.filter((c) =>
      c.clauseRef.toLowerCase().includes(clause.number.toLowerCase())
    );
    const solvedAuditCases = auditCasesForClause.filter((c) =>
      progress.auditCasesCompleted.includes(c.id)
    );
    if (auditCasesForClause.length > 0) {
      score += Math.round((solvedAuditCases.length / auditCasesForClause.length) * 25);
    } else if (progress.auditCasesCompleted.length > 0) {
      score += 15;
    }

    // 4. Exam performance / general exam score (20 pts)
    if (progress.examScore !== null) {
      score += Math.round((progress.examScore / 100) * 20);
    } else {
      // Default baseline based on overall SMS Health
      score += Math.round((progress.smsHealth / 100) * 10);
    }

    // 5. Flashcards mastered (15 pts)
    const flashcardsCount = progress.flashcardsMastered.length;
    score += Math.min(15, flashcardsCount * 2);

    return Math.min(100, Math.max(15, score)); // baseline floor 15%
  };

  // Get status metadata
  const getStatus = (score: number) => {
    if (score >= 80) {
      return {
        label: 'MASTERED',
        badgeBg: 'bg-emerald-400 text-black',
        border: 'border-emerald-600',
        bgCard: 'bg-emerald-50',
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-700" />,
        recommendation: 'Audit-ready! You possess strong standard mastery.',
      };
    } else if (score >= 50) {
      return {
        label: 'PROFICIENT',
        badgeBg: 'bg-amber-300 text-black',
        border: 'border-amber-500',
        bgCard: 'bg-yellow-50',
        icon: <TrendingUp className="w-5 h-5 text-amber-700" />,
        recommendation: 'Good grasp! Solve an audit scenario to lock in 80%+',
      };
    } else {
      return {
        label: 'NEEDS REVIEW',
        badgeBg: 'bg-red-400 text-black',
        border: 'border-red-500',
        bgCard: 'bg-red-50',
        icon: <AlertTriangle className="w-5 h-5 text-red-700" />,
        recommendation: 'Priority review needed. Play Quest Chapter or Practice Quiz.',
      };
    }
  };

  // Compute clause statistics
  const clauseScoresList = CLAUSES_DEFINITION.map((clause) => ({
    clause,
    score: calculateClauseProficiency(clause),
    status: getStatus(calculateClauseProficiency(clause)),
  }));

  const totalScoreSum = clauseScoresList.reduce((acc, curr) => acc + curr.score, 0);
  const overallReadiness = Math.round(totalScoreSum / CLAUSES_DEFINITION.length);

  const masteredCount = clauseScoresList.filter((c) => c.score >= 80).length;
  const proficientCount = clauseScoresList.filter((c) => c.score >= 50 && c.score < 80).length;
  const needsReviewCount = clauseScoresList.filter((c) => c.score < 50).length;

  const filteredList = clauseScoresList.filter(({ score }) => {
    if (filter === 'mastered') return score >= 80;
    if (filter === 'needs_review') return score < 50;
    return true;
  });

  // Practice Quiz Handlers
  const handleStartPracticeQuiz = (clauseNumber: string) => {
    setActiveQuizClause(clauseNumber);
    setQuizQuestionIndex(0);
    setSelectedAnswer(null);
    setHasSubmittedAnswer(false);
  };

  const handleAnswerPractice = (index: number) => {
    if (hasSubmittedAnswer) return;
    setSelectedAnswer(index);
    setHasSubmittedAnswer(true);

    if (!activeQuizClause) return;
    const questions = CLAUSE_PRACTICE_QUESTIONS[activeQuizClause];
    const currentQ = questions[quizQuestionIndex];

    if (index === currentQ.answer) {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });

      // Boost clause score by +15%
      onUpdateProgress((prev) => {
        const currentClauseScore = prev.clauseScores?.[activeQuizClause] ?? calculateClauseProficiency(
          CLAUSES_DEFINITION.find((c) => c.number === activeQuizClause)!
        );
        const updatedScore = Math.min(100, currentClauseScore + 20);

        return {
          ...prev,
          smsHealth: Math.min(100, prev.smsHealth + 5),
          auditReadiness: Math.min(100, prev.auditReadiness + 3),
          clauseScores: {
            ...(prev.clauseScores || {}),
            [activeQuizClause]: updatedScore,
          },
        };
      });
    }
  };

  const handleNextQuizQuestion = () => {
    if (!activeQuizClause) return;
    const questions = CLAUSE_PRACTICE_QUESTIONS[activeQuizClause];
    if (quizQuestionIndex < questions.length - 1) {
      setQuizQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setHasSubmittedAnswer(false);
    } else {
      // Finish quiz
      setActiveQuizClause(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner & Standard Proficiency Score Dashboard */}
      <div className="bg-yellow-300 border-4 border-black rounded-2xl p-6 shadow-pop bg-theme-yellow space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-400 p-3 rounded-2xl border-2 border-white shadow-pop-sm">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <div className="inline-block bg-black text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded uppercase mb-1">
                DYNAMIC PERFORMANCE MAP
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-black tracking-tight">
                ISO 20000-1 Proficiency Map
              </h2>
              <p className="text-xs font-bold text-black/80">
                Real-time clause mastery tracked across Graphic Quests, Audit Scenarios, Exam & Flashcards.
              </p>
            </div>
          </div>

          {/* Overall Standard Readiness Meter */}
          <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-pop text-center min-w-[200px]">
            <span className="text-[10px] font-black uppercase text-gray-500 block">
              Overall Standard Readiness
            </span>
            <div className="text-3xl font-black text-black my-1">
              {overallReadiness}%
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full border border-black overflow-hidden mx-auto max-w-[150px]">
              <div
                className={`h-full transition-all duration-500 ${
                  overallReadiness >= 80 ? 'bg-emerald-500' : overallReadiness >= 50 ? 'bg-amber-400' : 'bg-red-500'
                }`}
                style={{ width: `${overallReadiness}%` }}
              />
            </div>
          </div>
        </div>

        {/* Clause Summary Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-emerald-100 border-3 border-black p-4 rounded-xl shadow-pop-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-emerald-900 block">Mastered Clauses</span>
              <span className="text-2xl font-black text-emerald-950">{masteredCount} / 7 Clauses</span>
            </div>
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>

          <div className="bg-amber-100 border-3 border-black p-4 rounded-xl shadow-pop-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-amber-900 block">In Progress</span>
              <span className="text-2xl font-black text-amber-950">{proficientCount} / 7 Clauses</span>
            </div>
            <TrendingUp className="w-8 h-8 text-amber-600" />
          </div>

          <div className="bg-red-100 border-3 border-black p-4 rounded-xl shadow-pop-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-red-900 block">Needs Review</span>
              <span className="text-2xl font-black text-red-950">{needsReviewCount} / 7 Clauses</span>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filter Tabs Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-3 border-black p-3 rounded-xl shadow-pop-sm">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase text-gray-600 mr-2">Filter Clauses:</span>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg border-2 border-black font-black text-xs transition-all ${
              filter === 'all' ? 'bg-black text-yellow-400' : 'bg-white hover:bg-gray-100 text-black'
            }`}
          >
            All Clauses ({CLAUSES_DEFINITION.length})
          </button>
          <button
            onClick={() => setFilter('needs_review')}
            className={`px-3 py-1.5 rounded-lg border-2 border-black font-black text-xs transition-all ${
              filter === 'needs_review' ? 'bg-red-400 text-black' : 'bg-white hover:bg-gray-100 text-black'
            }`}
          >
            ⚠️ Needs Review ({needsReviewCount})
          </button>
          <button
            onClick={() => setFilter('mastered')}
            className={`px-3 py-1.5 rounded-lg border-2 border-black font-black text-xs transition-all ${
              filter === 'mastered' ? 'bg-emerald-400 text-black' : 'bg-white hover:bg-gray-100 text-black'
            }`}
          >
            ✅ Mastered ({masteredCount})
          </button>
        </div>

        <div className="text-xs font-bold text-gray-600">
          Click "Practice Quiz" or "Chapter Quest" to improve clause mastery!
        </div>
      </div>

      {/* Interactive Proficiency Map Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredList.map(({ clause, score, status }) => {
          const isQuestDone = progress.completedChapters.includes(clause.chapterId);

          return (
            <div
              key={clause.number}
              className={`border-4 border-black rounded-2xl p-6 shadow-pop bg-dots relative flex flex-col justify-between space-y-4 transition-all hover:scale-[1.005] ${status.bgCard}`}
            >
              <div>
                {/* Clause Header & Mastery Badge */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="bg-black text-yellow-300 font-black text-xs px-2.5 py-0.5 rounded border border-white uppercase">
                      {clause.number}
                    </span>
                    <h3 className="text-lg font-black text-black mt-1">{clause.title}</h3>
                  </div>

                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full border-2 border-black shadow-pop-sm flex items-center gap-1 ${status.badgeBg}`}
                  >
                    {status.icon}
                    <span>{status.label}</span>
                  </span>
                </div>

                <p className="text-xs font-bold text-gray-800 leading-relaxed">
                  {clause.description}
                </p>

                {/* Score Progress Bar */}
                <div className="my-4 space-y-1">
                  <div className="flex items-center justify-between text-xs font-black text-black">
                    <span>Mastery Progress</span>
                    <span>{score}%</span>
                  </div>
                  <div className="w-full bg-white h-4 rounded-full border-2 border-black overflow-hidden shadow-pop-sm">
                    <div
                      className={`h-full transition-all duration-500 ${
                        score >= 80 ? 'bg-emerald-400' : score >= 50 ? 'bg-amber-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>

                {/* Subtopics Pills */}
                <div className="space-y-1.5 py-1">
                  <span className="text-[10px] font-black uppercase text-gray-500 block">
                    Core Clause Sub-topics:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {clause.subTopics.map((topic, i) => (
                      <span
                        key={i}
                        className="bg-white/90 border border-black text-[11px] font-bold text-black px-2 py-0.5 rounded-md shadow-[1px_1px_0px_0px_#000]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Audit Risk Warning */}
                <div className="mt-3 bg-white/80 border-2 border-black p-3 rounded-xl text-xs font-bold text-gray-900 shadow-pop-sm flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black text-orange-950 uppercase block text-[10px]">
                      Key Audit Risk:
                    </span>
                    <span>{clause.keyAuditRisk}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="pt-3 border-t-2 border-black flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => handleStartPracticeQuiz(clause.number)}
                  className="bg-emerald-400 hover:bg-emerald-300 text-black font-black border-2 border-black px-3 py-1.5 rounded-xl shadow-pop-sm text-xs flex items-center gap-1.5 transition-transform active:translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Practice Quiz</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setMode('quest')}
                    title="Launch Chapter Quest"
                    className="bg-yellow-300 hover:bg-yellow-200 text-black font-black border-2 border-black px-2.5 py-1.5 rounded-xl shadow-pop-sm text-xs flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Chapter {clause.chapterId}</span>
                  </button>

                  <button
                    onClick={() => setMode('audit')}
                    title="Solve Audit Scenario"
                    className="bg-cyan-200 hover:bg-cyan-300 text-black font-black border-2 border-black px-2.5 py-1.5 rounded-xl shadow-pop-sm text-xs flex items-center gap-1"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Audit</span>
                  </button>

                  <button
                    onClick={() => setMode('clauses')}
                    title="Read ISO Standard Text"
                    className="bg-purple-200 hover:bg-purple-300 text-black font-black border-2 border-black px-2 py-1.5 rounded-xl shadow-pop-sm text-xs"
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clause Targeted Practice Quiz Modal */}
      {activeQuizClause && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border-4 border-black rounded-3xl max-w-xl w-full p-6 shadow-pop-xl relative bg-dots space-y-5">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b-3 border-black pb-3">
              <div className="flex items-center gap-2">
                <span className="bg-black text-yellow-300 font-black text-xs px-2.5 py-1 rounded">
                  {activeQuizClause}
                </span>
                <h3 className="text-xl font-black text-black uppercase">
                  Targeted Clause Mastery Practice
                </h3>
              </div>

              <button
                onClick={() => setActiveQuizClause(null)}
                className="bg-red-400 hover:bg-red-500 text-black border-2 border-black p-1.5 rounded-xl shadow-pop-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Question Display */}
            {(() => {
              const questions = CLAUSE_PRACTICE_QUESTIONS[activeQuizClause];
              if (!questions || questions.length === 0) return null;
              const currentQ = questions[quizQuestionIndex];

              return (
                <div className="space-y-4">
                  <div className="text-xs font-black text-gray-500 uppercase">
                    Question {quizQuestionIndex + 1} of {questions.length}
                  </div>

                  <div className="bg-yellow-100 border-3 border-black p-4 rounded-xl shadow-pop-sm">
                    <p className="text-sm font-black text-black leading-relaxed">
                      {currentQ.question}
                    </p>
                  </div>

                  {/* Options */}
                  <div className="space-y-2">
                    {currentQ.options.map((option, idx) => {
                      const isSelected = selectedAnswer === idx;
                      let btnStyle = 'bg-white hover:bg-yellow-50 border-black';

                      if (isSelected) {
                        btnStyle = 'bg-black text-yellow-300 border-black';
                      }

                      if (hasSubmittedAnswer) {
                        if (idx === currentQ.answer) {
                          btnStyle = 'bg-emerald-200 border-emerald-700 text-black font-black';
                        } else if (isSelected && idx !== currentQ.answer) {
                          btnStyle = 'bg-red-200 border-red-700 text-black';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={hasSubmittedAnswer}
                          onClick={() => handleAnswerPractice(idx)}
                          className={`w-full text-left p-3 rounded-xl border-3 font-bold text-xs transition-all flex items-center justify-between shadow-pop-sm ${btnStyle}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="font-black text-xs px-2 py-0.5 bg-black/10 rounded">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{option}</span>
                          </div>

                          {hasSubmittedAnswer && idx === currentQ.answer && (
                            <span className="text-[10px] font-black text-emerald-800 uppercase">
                              Correct
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {hasSubmittedAnswer && (
                    <div className="bg-cyan-50 border-2 border-black p-3.5 rounded-xl text-xs font-bold text-black space-y-1 shadow-pop-sm">
                      <span className="font-black uppercase text-cyan-900 block">
                        💡 ISO Standard Explanation:
                      </span>
                      <p>{currentQ.explanation}</p>
                    </div>
                  )}

                  {/* Footer Next Button */}
                  <div className="pt-2 flex justify-end">
                    {hasSubmittedAnswer && (
                      <button
                        onClick={handleNextQuizQuestion}
                        className="bg-emerald-400 hover:bg-emerald-300 text-black font-black border-3 border-black rounded-xl px-5 py-2 shadow-pop text-xs uppercase flex items-center gap-1"
                      >
                        <span>
                          {quizQuestionIndex < questions.length - 1 ? 'Next Question' : 'Complete Practice'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  BarChart3,
  BookOpen,
  Target,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Filter,
  Check,
  Compass,
  FileText,
} from 'lucide-react';

interface Props {
  userAnswers: Record<number, number>;
  onAnswerQuestion: (questionId: number, answerIndex: number) => void;
  onExamSubmitted: (score: number, total: number) => void;
  onViewCertificate?: () => void;
  onNavigateTab?: (tab: string) => void;
}

interface DomainAnalysis {
  domain: string;
  total: number;
  correct: number;
  percentage: number;
  status: 'passed' | 'review' | 'critical';
  controls: string[];
  recommendation: string;
}

const DOMAIN_RECOMMENDATIONS: Record<string, string> = {
  'Management Controls':
    'Focus on M1.1 Governance Strategy, M1.2 Segregation of Duties, M2.2 Risk Treatment Plans, M4.2 Offboarding SLAs, and M5.1 Annual Compliance Audit requirements.',
  'Technical Controls':
    'Focus on T1.1 Asset CMDB, T2.1 Multi-Factor Authentication, T2.2 PAM Vaulting, T4.1 Patch SLAs (7-14 days), T5.1 DMZ Isolation, and T8.1 Immutable 3-2-1 Backups.',
  'Governance & Tiering':
    'Focus on NESA Applicability Tiers (T1 Critical CNI to T4 Baseline), Critical National Infrastructure scope, and Executive Board sign-off mandates.',
  'Framework Structure':
    'Focus on the fundamental distinction between Management Governance (M1-M6) and Technical Security Architecture (T1-T8).',
  'National Vision':
    'Focus on UAE Cyber Security Council national priorities, mandatory aeCERT incident notification SLAs, and sovereign CNI resilience.',
};

export const FinalExamView: React.FC<Props> = ({
  userAnswers,
  onAnswerQuestion,
  onExamSubmitted,
  onViewCertificate,
  onNavigateTab,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isExamCompleted, setIsExamCompleted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<string>('ALL');

  const totalQuestions = EXAM_QUESTIONS.length;
  const activeQuestion = EXAM_QUESTIONS[currentQuestionIndex];
  const selectedOptionIndex = userAnswers[activeQuestion.id];

  const answeredCount = Object.keys(userAnswers).length;

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    EXAM_QUESTIONS.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const handleSubmitExam = () => {
    setIsExamCompleted(true);
    const score = calculateScore();
    onExamSubmitted(score, totalQuestions);
  };

  const handleRetakeExam = () => {
    setIsExamCompleted(false);
    setCurrentQuestionIndex(0);
  };

  const finalScore = calculateScore();
  const percentage = Math.round((finalScore / totalQuestions) * 100);
  const isPassed = percentage >= 80;

  // Domain Performance Breakdown Calculation
  const domainAnalysis: DomainAnalysis[] = useMemo(() => {
    const map: Record<string, { total: number; correct: number; controls: Set<string> }> = {};

    EXAM_QUESTIONS.forEach((q) => {
      const domain = q.domain || 'General NESA IAS';
      if (!map[domain]) {
        map[domain] = { total: 0, correct: 0, controls: new Set() };
      }
      map[domain].total += 1;
      if (userAnswers[q.id] === q.correctIndex) {
        map[domain].correct += 1;
      }
      if (q.nesaControlRef) {
        // extract control ref prefix e.g., M1.1, T2.1, T5.1
        const match = q.nesaControlRef.match(/([MT]\d+\.\d+|NESA \w+)/i);
        if (match) {
          map[domain].controls.add(match[1]);
        }
      }
    });

    return Object.entries(map).map(([domain, data]) => {
      const pct = Math.round((data.correct / data.total) * 100);
      let status: 'passed' | 'review' | 'critical' = 'passed';
      if (pct < 60) status = 'critical';
      else if (pct < 80) status = 'review';

      return {
        domain,
        total: data.total,
        correct: data.correct,
        percentage: pct,
        status,
        controls: Array.from(data.controls),
        recommendation:
          DOMAIN_RECOMMENDATIONS[domain] ||
          'Review the corresponding NESA IAS control specifications in the Quick Reference Library.',
      };
    });
  }, [userAnswers]);

  // Identify weak domains (< 80%)
  const weakDomains = useMemo(() => {
    return domainAnalysis.filter((d) => d.percentage < 80);
  }, [domainAnalysis]);

  // Incorrect question count
  const incorrectCount = totalQuestions - finalScore;

  // Filtered review questions
  const filteredQuestions = useMemo(() => {
    return EXAM_QUESTIONS.filter((q) => {
      if (reviewFilter === 'INCORRECT') {
        return userAnswers[q.id] !== q.correctIndex;
      }
      if (reviewFilter !== 'ALL') {
        return q.domain === reviewFilter;
      }
      return true;
    });
  }, [userAnswers, reviewFilter]);

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Exam Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-8 h-8 text-yellow-500 fill-yellow-400" />
          <div>
            <h2 className="font-app-header text-2xl text-black">
              OFFICIAL NESA UAE CERTIFICATION EXAM
            </h2>
            <p className="font-sans-ui text-xs font-bold text-gray-600">
              25 COMPREHENSIVE QUESTIONS TESTING T1-T4 IAS CONTROLS (PASSING GRADE: 80%)
            </p>
          </div>
        </div>

        {/* Answer Progress */}
        <div className="bg-black text-yellow-300 border-2 border-yellow-400 font-app-header px-4 py-2 rounded-xl text-lg shadow">
          {answeredCount} / {totalQuestions} ANSWERED
        </div>
      </div>

      {/* Question Index Grid */}
      <div className="flex flex-wrap gap-1.5 p-3 bg-yellow-50 rounded-xl border-2 border-black">
        {EXAM_QUESTIONS.map((q, idx) => {
          const isAnswered = userAnswers[q.id] !== undefined;
          const isCurrent = idx === currentQuestionIndex;

          let badgeStyle = 'bg-white text-black border-black';
          if (isCurrent) {
            badgeStyle = 'bg-yellow-400 text-black border-black ring-2 ring-black font-bold scale-110';
          } else if (isAnswered) {
            badgeStyle = 'bg-black text-yellow-300 border-black';
          }

          return (
            <button
              key={q.id}
              onClick={() => setCurrentQuestionIndex(idx)}
              className={`w-8 h-8 rounded-lg border-2 font-app-header text-sm flex items-center justify-center transition ${badgeStyle}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      {!isExamCompleted ? (
        /* Active Question Display */
        <div className="space-y-6">
          <div className="app-panel bg-cyan-50 p-5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <div className="flex items-center justify-between text-xs font-app-header">
              <span className="bg-black text-yellow-300 px-2.5 py-0.5 rounded">
                QUESTION #{activeQuestion.id} OF {totalQuestions}
              </span>
              <span className="bg-cyan-400 text-black px-2.5 py-0.5 rounded border border-black">
                DOMAIN: {activeQuestion.domain}
              </span>
            </div>

            <h3 className="font-app-body text-xl font-bold text-black pt-2">
              {activeQuestion.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {activeQuestion.options.map((opt, optIdx) => {
              const isSelected = selectedOptionIndex === optIdx;

              return (
                <button
                  key={optIdx}
                  onClick={() => onAnswerQuestion(activeQuestion.id, optIdx)}
                  className={`w-full text-left p-4 rounded-xl transition app-panel font-sans-ui text-sm font-semibold flex items-center gap-3 ${
                    isSelected
                      ? 'bg-black text-yellow-300 border-3 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-yellow-100 text-black border-2 border-black'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full border-2 border-black flex items-center justify-center shrink-0 font-app-header text-sm ${
                      isSelected ? 'bg-yellow-400 text-black' : 'bg-gray-100 text-black'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </div>
                  <span className="flex-1 font-app-body text-lg font-bold">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black/20">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className={`app-btn px-5 py-2 rounded-xl text-sm flex items-center gap-1 ${
                currentQuestionIndex === 0
                  ? 'opacity-40 cursor-not-allowed bg-gray-200 text-gray-500'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Previous Question
            </button>

            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={handleNext}
                className="app-btn px-6 py-2 rounded-xl text-black bg-yellow-400 hover:bg-yellow-300 text-base font-bold flex items-center gap-2"
              >
                Next Question <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={answeredCount < totalQuestions}
                className={`app-btn px-8 py-3 rounded-xl text-black font-bold text-lg flex items-center gap-2 ${
                  answeredCount === totalQuestions
                    ? 'bg-emerald-400 hover:bg-emerald-300'
                    : 'bg-gray-200 opacity-60 cursor-not-allowed'
                }`}
              >
                Submit Exam & Get Grade <CheckCircle2 className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Exam Completion & Review Mode */
        <div className="space-y-8">
          {/* Main Completion Banner */}
          <div
            className={`app-panel p-6 rounded-2xl text-center space-y-3 border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] app-pop ${
              isPassed ? 'bg-emerald-100' : 'bg-rose-100'
            }`}
          >
            <Sparkles
              className={`w-12 h-12 mx-auto ${isPassed ? 'text-emerald-600' : 'text-rose-600'}`}
            />
            <h3 className="font-app-header text-3xl text-black">
              {isPassed ? '🎉 CERTIFICATION EXAM PASSED!' : '⚠️ COMPLIANCE RETAKE RECOMMENDED'}
            </h3>
            <p className="font-app-header text-2xl text-black">
              FINAL SCORE: {finalScore} / {totalQuestions} ({percentage}%)
            </p>
            <p className="font-sans-ui text-sm text-black font-semibold max-w-xl mx-auto">
              {isPassed
                ? 'Congratulations! You have demonstrated comprehensive mastery of NESA UAE Information Assurance Standards across Management and Technical controls.'
                : 'You need at least 80% (20/25 correct) to qualify for official NESA Cyber Guardian Certification. Review your domain breakdown and answer key below to target study areas.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {isPassed && onViewCertificate && (
                <button
                  onClick={onViewCertificate}
                  className="app-btn bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-2.5 rounded-xl text-lg font-bold flex items-center gap-2 shadow"
                >
                  <Award className="w-5 h-5 fill-black" />
                  VIEW OFFICIAL NESA CERTIFICATE
                </button>
              )}
              <button
                onClick={handleRetakeExam}
                className="app-btn bg-white hover:bg-gray-100 text-black px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 border-2 border-black"
              >
                <RefreshCw className="w-4 h-4" />
                Retake Exam
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* NESA DOMAIN PERFORMANCE BREAKDOWN CARD */}
          {/* ========================================================= */}
          <div className="app-panel bg-gradient-to-br from-amber-50 to-yellow-100 p-6 rounded-2xl border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black/30 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="bg-yellow-400 p-2 rounded-xl border-2 border-black">
                  <BarChart3 className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="font-app-header text-2xl text-black">
                    NESA DOMAIN PERFORMANCE & GAP ANALYSIS
                  </h3>
                  <p className="font-sans-ui text-xs font-semibold text-gray-700">
                    Evaluation of competence across specific NESA IAS domains to guide your study strategy.
                  </p>
                </div>
              </div>

              {/* High-level status summary badge */}
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border-2 border-black font-app-header text-sm">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>
                  DOMAINS PASSED: {domainAnalysis.filter((d) => d.percentage >= 80).length} / {domainAnalysis.length}
                </span>
              </div>
            </div>

            {/* Domain Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {domainAnalysis.map((item) => {
                let badgeBg = 'bg-emerald-400 text-black border-black';
                let badgeText = '✓ STRONG MASTERY';
                let barColor = 'bg-emerald-500';
                let containerBorder = 'border-emerald-700';

                if (item.status === 'review') {
                  badgeBg = 'bg-amber-400 text-black border-black';
                  badgeText = '⚠️ NEEDS REVIEW';
                  barColor = 'bg-amber-500';
                  containerBorder = 'border-amber-700';
                } else if (item.status === 'critical') {
                  badgeBg = 'bg-rose-500 text-white border-black';
                  badgeText = '🚨 CRITICAL GAP';
                  barColor = 'bg-rose-500';
                  containerBorder = 'border-rose-700';
                }

                return (
                  <div
                    key={item.domain}
                    className={`app-panel bg-white p-4 rounded-xl border-2 ${containerBorder} space-y-3 relative shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-app-header text-lg text-black">{item.domain}</h4>
                        <div className="text-xs font-sans-ui font-semibold text-gray-600">
                          {item.correct} / {item.total} Questions Correct ({item.percentage}%)
                        </div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-md font-app-header text-xs border ${badgeBg}`}>
                        {badgeText}
                      </span>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="w-full bg-gray-100 rounded-full h-4 border-2 border-black overflow-hidden relative">
                      <div
                        className={`h-full ${barColor} transition-all duration-500`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>

                    {/* NESA Controls Covered */}
                    {item.controls.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 text-[11px] font-sans-ui text-gray-700 pt-1">
                        <span className="font-bold text-black">Tested Controls:</span>
                        {item.controls.map((ctrl) => (
                          <span
                            key={ctrl}
                            className="bg-gray-100 border border-gray-400 px-1.5 py-0.2 rounded font-mono text-[10px]"
                          >
                            {ctrl}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Domain Filter Button Shortcut */}
                    <div className="pt-1 flex items-center justify-between border-t border-gray-200 text-xs">
                      <span className="text-gray-500 italic font-sans-ui text-[11px]">
                        {item.percentage >= 80
                          ? 'Demonstrated strong domain knowledge'
                          : 'Specific study review recommended'}
                      </span>
                      <button
                        onClick={() => setReviewFilter(item.domain)}
                        className="font-app-header text-xs bg-yellow-300 hover:bg-yellow-400 text-black px-2.5 py-1 rounded border border-black flex items-center gap-1"
                      >
                        <Filter className="w-3 h-3" />
                        Filter Questions
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Targeted Recommendations & Action Plan */}
            {weakDomains.length > 0 ? (
              <div className="app-panel bg-rose-50 p-5 rounded-xl border-2 border-rose-600 space-y-3">
                <div className="flex items-center gap-2 text-rose-800">
                  <ShieldAlert className="w-6 h-6 shrink-0" />
                  <h4 className="font-app-header text-xl">RECOMMENDED STUDY FOCUS AREAS</h4>
                </div>
                <p className="font-sans-ui text-xs text-gray-800 font-semibold">
                  To improve your score and ensure readiness for official audit compliance, focus on these specific NESA control domains:
                </p>

                <div className="space-y-2">
                  {weakDomains.map((wd) => (
                    <div
                      key={wd.domain}
                      className="bg-white p-3 rounded-lg border border-rose-300 space-y-1 text-xs font-sans-ui"
                    >
                      <div className="flex items-center justify-between font-app-header text-sm text-black">
                        <span className="flex items-center gap-1">
                          <Target className="w-4 h-4 text-rose-600" />
                          {wd.domain} ({wd.percentage}% Score)
                        </span>
                        <span className="text-rose-700 font-bold">
                          {wd.total - wd.correct} missed
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed pl-5">{wd.recommendation}</p>
                    </div>
                  ))}
                </div>

                {/* Direct Action Buttons for Study */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {onNavigateTab && (
                    <>
                      <button
                        onClick={() => onNavigateTab('quick_ref')}
                        className="app-btn bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow"
                      >
                        <BookOpen className="w-4 h-4" />
                        Study in Quick Reference Library
                      </button>
                      <button
                        onClick={() => onNavigateTab('career_paths')}
                        className="app-btn bg-cyan-400 hover:bg-cyan-300 text-black px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow"
                      >
                        <Compass className="w-4 h-4" />
                        Explore Career Tracks & Electives
                      </button>
                    </>
                  )}
                  <button
                    onClick={handleRetakeExam}
                    className="app-btn bg-emerald-400 hover:bg-emerald-300 text-black px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Retake Certification Exam
                  </button>
                </div>
              </div>
            ) : (
              <div className="app-panel bg-emerald-50 p-5 rounded-xl border-2 border-emerald-600 space-y-2 text-center">
                <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-app-header text-xl text-black">
                  EXCEPTIONAL MASTERY ACROSS ALL NESA DOMAINS!
                </h4>
                <p className="font-sans-ui text-xs font-semibold text-gray-700 max-w-xl mx-auto">
                  You scored 80% or higher across every NESA IAS domain category. You are fully equipped to audit, architect, and defend UAE Critical National Infrastructure systems.
                </p>
              </div>
            )}
          </div>

          {/* ========================================================= */}
          {/* FULL EXAM ANSWER KEY & DETAILED EXPLANATIONS */}
          {/* ========================================================= */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-3">
              <h3 className="font-app-header text-2xl text-black flex items-center gap-2">
                <FileText className="w-6 h-6 text-yellow-500" />
                EXAM ANSWER KEY & DETAILED EXPLANATIONS
              </h3>

              {/* Review Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => setReviewFilter('ALL')}
                  className={`px-3 py-1 rounded-lg font-app-header text-xs border transition ${
                    reviewFilter === 'ALL'
                      ? 'bg-black text-yellow-300 border-black'
                      : 'bg-white text-black border-black hover:bg-gray-100'
                  }`}
                >
                  ALL ({totalQuestions})
                </button>
                <button
                  onClick={() => setReviewFilter('INCORRECT')}
                  className={`px-3 py-1 rounded-lg font-app-header text-xs border transition ${
                    reviewFilter === 'INCORRECT'
                      ? 'bg-rose-600 text-white border-black'
                      : 'bg-rose-100 text-rose-800 border-rose-300 hover:bg-rose-200'
                  }`}
                >
                  INCORRECT ONLY ({incorrectCount})
                </button>
                {domainAnalysis.map((d) => (
                  <button
                    key={d.domain}
                    onClick={() => setReviewFilter(d.domain)}
                    className={`px-2.5 py-1 rounded-lg font-app-header text-xs border transition ${
                      reviewFilter === d.domain
                        ? 'bg-yellow-400 text-black border-black font-bold'
                        : 'bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200'
                    }`}
                  >
                    {d.domain}
                  </button>
                ))}
              </div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 font-app-header text-gray-500">
                {reviewFilter === 'INCORRECT'
                  ? '🎉 No incorrect answers! Perfect score!'
                  : 'No questions match the selected filter.'}
              </div>
            ) : (
              filteredQuestions.map((q) => {
                const uAns = userAnswers[q.id];
                const isCorrect = uAns === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`app-panel p-5 rounded-xl space-y-2 border-2 ${
                      isCorrect ? 'bg-emerald-50 border-emerald-600' : 'bg-rose-50 border-rose-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-app-header">
                      <div className="flex items-center gap-2">
                        <span className="bg-black text-yellow-300 px-2.5 py-0.5 rounded">
                          QUESTION #{q.id}
                        </span>
                        <span className="bg-cyan-100 text-black border border-cyan-400 px-2 py-0.5 rounded text-[11px]">
                          {q.domain}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded border ${
                          isCorrect ? 'bg-emerald-400 text-black font-bold' : 'bg-rose-500 text-white font-bold'
                        }`}
                      >
                        {isCorrect ? '✓ CORRECT' : '❌ INCORRECT'}
                      </span>
                    </div>

                    <p className="font-app-body text-lg font-bold text-black">{q.question}</p>

                    <div className="bg-white p-3 rounded-lg border border-black/20 text-xs font-sans-ui space-y-1">
                      <div>
                        <strong className="text-emerald-700">Correct Answer:</strong>{' '}
                        {q.options[q.correctIndex]}
                      </div>
                      {uAns !== undefined && uAns !== q.correctIndex && (
                        <div className="text-rose-700">
                          <strong>Your Choice:</strong> {q.options[uAns]}
                        </div>
                      )}
                      <div className="text-gray-700 pt-1">
                        <strong>NESA Ref ({q.nesaControlRef}):</strong> {q.explanation}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

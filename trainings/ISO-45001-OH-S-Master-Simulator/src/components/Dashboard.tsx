import React, { useState } from 'react';
import { ModuleData, UserProgress } from '../types';
import { Building2, Users, ShieldAlert, BookOpen, Settings, BarChart3, TrendingUp, CheckCircle, Award, Clock, ArrowRight, Calculator, Network, Scale, MessageSquare, ClipboardList, BookMarked, GraduationCap, Wrench } from 'lucide-react';
import { RiskCalculatorModal } from './RiskCalculatorModal';
import { CrossReferenceMatrixModal } from './CrossReferenceMatrixModal';
import { RegulatoryComparatorModal } from './RegulatoryComparatorModal';
import { ToolboxTalkSimulatorModal } from './ToolboxTalkSimulatorModal';
import { AuditChecklistGeneratorModal } from './AuditChecklistGeneratorModal';
import { PocketHandbookModal } from './PocketHandbookModal';
import { FinalExamModal } from './FinalExamModal';
import { IncidentInvestigationModal } from './IncidentInvestigationModal';

interface DashboardProps {
  modules: ModuleData[];
  progress: UserProgress;
  onSelectModule: (module: ModuleData) => void;
  onOpenCertificate: () => void;
  onPassExam: (score: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  modules,
  progress,
  onSelectModule,
  onOpenCertificate,
  onPassExam,
}) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const completedSet = new Set(progress.completedModules);
  const allCompleted = completedSet.size === modules.length;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-8 h-8" />;
      case 'Users': return <Users className="w-8 h-8" />;
      case 'ShieldAlert': return <ShieldAlert className="w-8 h-8" />;
      case 'BookOpen': return <BookOpen className="w-8 h-8" />;
      case 'Settings': return <Settings className="w-8 h-8" />;
      case 'BarChart3': return <BarChart3 className="w-8 h-8" />;
      default: return <TrendingUp className="w-8 h-8" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="bg-amber-100 border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 md:p-12 mb-10 relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-10 pointer-events-none">
          🛡️
        </div>
        <div className="max-w-3xl">
          <span className="bg-black text-amber-400 font-black px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border-2 border-black inline-block mb-4 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            ZERO AI DEPENDENCY • 45+ MINUTES TRAINING CURRICULUM
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tight mb-4 uppercase">
            ISO 45001 OH&S Master Simulator
          </h2>
          <p className="text-gray-800 text-base md:text-lg font-medium leading-relaxed mb-6">
            Master Occupational Health & Safety (OH&S) management systems from Clause 4 to Clause 10. Dive into illustrated storylines, hazard spotter simulations, internal audit checklists, risk matrix calculators, and certification exams!
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white px-4 py-2 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Clock className="w-5 h-5" /> 45+ Minutes Curriculum
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Award className="w-5 h-5 text-amber-600" /> Official Printable Certificate
            </div>
          </div>
        </div>
      </div>

      {/* Professional Interactive Tools Toolbar */}
      <div className="mb-10 bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
        <h3 className="text-lg font-black text-black mb-4 uppercase tracking-tight flex items-center gap-2">
          <span>🛠️</span> Professional Safety Tools & Enhancement Suite
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <button
            onClick={() => setActiveModal('risk')}
            className="flex flex-col items-center justify-center p-4 bg-amber-50 hover:bg-amber-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <Calculator className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">Risk Matrix Calculator</span>
          </button>

          <button
            onClick={() => setActiveModal('matrix')}
            className="flex flex-col items-center justify-center p-4 bg-sky-50 hover:bg-sky-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <Network className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">Cross-Ref Matrix</span>
          </button>

          <button
            onClick={() => setActiveModal('comparator')}
            className="flex flex-col items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <Scale className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">OSHA vs ISO Comparator</span>
          </button>

          <button
            onClick={() => setActiveModal('toolbox')}
            className="flex flex-col items-center justify-center p-4 bg-emerald-50 hover:bg-emerald-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <MessageSquare className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">Toolbox Talk Builder</span>
          </button>

          <button
            onClick={() => setActiveModal('audit')}
            className="flex flex-col items-center justify-center p-4 bg-yellow-50 hover:bg-yellow-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <ClipboardList className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">Audit Checklist Gen</span>
          </button>

          <button
            onClick={() => setActiveModal('handbook')}
            className="flex flex-col items-center justify-center p-4 bg-rose-50 hover:bg-rose-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <BookMarked className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">Pocket Handbook</span>
          </button>

          <button
            onClick={() => setActiveModal('incident')}
            className="flex flex-col items-center justify-center p-4 bg-orange-50 hover:bg-orange-100 border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-1 active:translate-y-1 text-center"
          >
            <Wrench className="w-6 h-6 mb-2 text-black" />
            <span className="font-black text-xs">5 Whys RCA Tool</span>
          </button>
        </div>

        <div className="mt-4 pt-4 border-t-2 border-dashed border-black flex justify-between items-center flex-wrap gap-4">
          <p className="text-xs font-bold text-gray-700">Ready to take the comprehensive 30-question final certification exam?</p>
          <button
            onClick={() => setActiveModal('exam')}
            className="px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 active:translate-x-1 active:translate-y-1"
          >
            <GraduationCap className="w-5 h-5" /> Start Timed Certification Exam 🏆
          </button>
        </div>
      </div>

      {/* Certificate Banner if completed */}
      {allCompleted && (
        <div className="bg-emerald-300 border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 mb-10 flex flex-col md:flex-row items-center justify-between gap-6 animate-pulse">
          <div>
            <span className="bg-black text-white px-3 py-1 rounded font-black text-xs uppercase">
              CONGRATULATIONS SAFETY CHAMPION!
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-black mt-2">
              All 7 Clauses Mastered Successfully!
            </h3>
            <p className="text-gray-900 font-bold mt-1">
              You have completed the entire ISO 45001 simulation and earned your official professional certificate.
            </p>
          </div>
          <button
            onClick={onOpenCertificate}
            className="px-8 py-4 bg-black text-amber-400 font-black border-3 border-black rounded-2xl shadow-[5px_5px_0px_0px_rgba(255,255,255,1)] hover:bg-gray-800 flex items-center gap-3 text-lg whitespace-nowrap"
          >
            <Award className="w-6 h-6" /> VIEW & PRINT CERTIFICATE
          </button>
        </div>
      )}

      {/* Modules Grid */}
      <div className="mb-6">
        <h3 className="text-2xl font-black text-black mb-6 uppercase tracking-tight flex items-center gap-2">
          <span>📚</span> ISO 45001 Training Modules (Clauses 4 - 10)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => {
            const isCompleted = completedSet.has(mod.id);
            const score = progress.moduleScores[mod.id] || 0;

            return (
              <div
                key={mod.id}
                onClick={() => onSelectModule(mod)}
                className={`bg-white border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 flex flex-col justify-between cursor-pointer transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all relative overflow-hidden group`}
              >
                {/* Completed Badge */}
                {isCompleted && (
                  <div className="absolute top-4 right-4 bg-emerald-400 border-2 border-black rounded-full p-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <CheckCircle className="w-5 h-5 text-black stroke-[3]" />
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 bg-amber-200 border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-black">
                      {getIcon(mod.iconName)}
                    </div>
                    <div>
                      <span className="bg-black text-amber-400 font-black px-2.5 py-0.5 rounded text-xs uppercase">
                        {mod.clauseNumber}
                      </span>
                      <p className="text-xs font-bold text-gray-500 mt-1 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> ~{mod.estimatedMinutes} Mins
                      </p>
                    </div>
                  </div>

                  <h4 className="text-xl font-black text-black mb-2 group-hover:text-amber-600 transition-colors">
                    {mod.title}
                  </h4>
                  <p className="text-sm font-medium text-gray-700 mb-6">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-dashed border-black flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-gray-600">
                    {isCompleted ? `Score: ${score}%` : 'Not Started'}
                  </span>
                  <span className="flex items-center gap-1 font-black text-sm text-black group-hover:translate-x-1 transition-transform">
                    {isCompleted ? 'Review' : 'Start'} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'risk' && <RiskCalculatorModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'matrix' && <CrossReferenceMatrixModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'comparator' && <RegulatoryComparatorModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'toolbox' && <ToolboxTalkSimulatorModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'audit' && <AuditChecklistGeneratorModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'handbook' && <PocketHandbookModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'incident' && <IncidentInvestigationModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'exam' && (
        <FinalExamModal
          onClose={() => setActiveModal(null)}
          onPassExam={(score) => {
            onPassExam(score);
          }}
        />
      )}
    </div>
  );
};


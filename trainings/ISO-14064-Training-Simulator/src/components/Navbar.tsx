import React from 'react';
import { BookOpen, ShieldCheck, Award, HelpCircle, RotateCcw, Volume2, VolumeX, BarChart2 } from 'lucide-react';

interface NavbarProps {
  completedCount: number;
  totalChapters: number;
  inventoryPassed: boolean;
  auditPassed: boolean;
  examPassed: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGlossary: () => void;
  onOpenExam: () => void;
  onOpenCertificate: () => void;
  onResetProgress: () => void;
  activeView: 'dashboard' | 'chapter' | 'inventory' | 'audit';
  onNavigate: (view: 'dashboard' | 'chapter' | 'inventory' | 'audit') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  completedCount,
  totalChapters,
  inventoryPassed,
  auditPassed,
  examPassed,
  soundEnabled,
  onToggleSound,
  onOpenGlossary,
  onOpenExam,
  onOpenCertificate,
  onResetProgress,
  activeView,
  onNavigate
}) => {
  return (
    <header className="bg-amber-50 border-b-4 border-black px-4 py-3 sticky top-0 z-40 shadow-[0_4px_0_0_#000]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Logo / Brand */}
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0_0_#000] group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[5px_5px_0_0_#000] transition-all">
            <ShieldCheck className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-black text-yellow-300 font-black text-xs px-2 py-0.5 uppercase tracking-wider transform -rotate-1">
                ISO 14064
              </span>
              <span className="bg-emerald-600 text-white font-black text-xs px-2 py-0.5 uppercase tracking-wider">
                TRAINING SIMULATOR
              </span>
            </div>
            <h1 className="text-xl font-black tracking-tight text-black font-sans uppercase">
              Carbon Hero Academy
            </h1>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`px-3 py-1.5 font-bold text-sm border-2 border-black rounded-md transition-all ${
              activeView === 'dashboard'
                ? 'bg-yellow-400 shadow-[2px_2px_0_0_#000] translate-x-[-1px] translate-y-[-1px]'
                : 'bg-white hover:bg-yellow-100 shadow-[2px_2px_0_0_#000]'
            }`}
          >
            📚 Curriculum
          </button>
          <button
            onClick={() => onNavigate('inventory')}
            className={`px-3 py-1.5 font-bold text-sm border-2 border-black rounded-md flex items-center gap-1.5 transition-all ${
              activeView === 'inventory'
                ? 'bg-yellow-400 shadow-[2px_2px_0_0_#000] translate-x-[-1px] translate-y-[-1px]'
                : 'bg-white hover:bg-yellow-100 shadow-[2px_2px_0_0_#000]'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            Inventory Lab {inventoryPassed && '✅'}
          </button>
          <button
            onClick={() => onNavigate('audit')}
            className={`px-3 py-1.5 font-bold text-sm border-2 border-black rounded-md flex items-center gap-1.5 transition-all ${
              activeView === 'audit'
                ? 'bg-yellow-400 shadow-[2px_2px_0_0_#000] translate-x-[-1px] translate-y-[-1px]'
                : 'bg-white hover:bg-yellow-100 shadow-[2px_2px_0_0_#000]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Audit Game {auditPassed && '✅'}
          </button>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3">
          {/* Progress pill */}
          <div className="bg-white border-2 border-black px-3 py-1 rounded-md shadow-[2px_2px_0_0_#000] flex items-center gap-2 text-xs font-black">
            <span>CH: {completedCount}/{totalChapters}</span>
            <div className="w-16 bg-gray-200 h-3 border border-black rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${(completedCount / totalChapters) * 100}%` }}
              />
            </div>
          </div>

          {/* Exam Button */}
          <button
            onClick={onOpenExam}
            className="bg-purple-500 hover:bg-purple-600 text-white font-black text-xs px-3 py-2 border-2 border-black rounded-md shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center gap-1 uppercase tracking-wider"
          >
            <Award className="w-4 h-4" />
            {examPassed ? 'Exam Passed! 🏆' : 'Final Exam'}
          </button>

          {/* Certificate Button (if passed) */}
          {examPassed && (
            <button
              onClick={onOpenCertificate}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs px-3 py-2 border-2 border-black rounded-md shadow-[2px_2px_0_0_#000] animate-bounce flex items-center gap-1 uppercase"
            >
              📜 Certificate
            </button>
          )}

          {/* Glossary button */}
          <button
            onClick={onOpenGlossary}
            title="ISO 14064 Glossary"
            className="p-2 bg-sky-200 hover:bg-sky-300 border-2 border-black rounded-md shadow-[2px_2px_0_0_#000] transition-all"
          >
            <HelpCircle className="w-5 h-5 text-black" />
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={onToggleSound}
            title={soundEnabled ? 'Disable Sound FX' : 'Enable Sound FX'}
            className="p-2 bg-yellow-200 hover:bg-yellow-300 border-2 border-black rounded-md shadow-[2px_2px_0_0_#000] transition-all"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-black" /> : <VolumeX className="w-5 h-5 text-gray-500" />}
          </button>

          {/* Reset progress */}
          <button
            onClick={onResetProgress}
            title="Reset Simulation Progress"
            className="p-2 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-md shadow-[2px_2px_0_0_#000] transition-all"
          >
            <RotateCcw className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>
    </header>
  );
};

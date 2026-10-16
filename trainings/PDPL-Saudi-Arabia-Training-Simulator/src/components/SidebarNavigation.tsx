import React from 'react';
import { ALL_MODULES } from '../data/modules';
import { BookOpen, CheckCircle2, Award, ShieldCheck, PlayCircle, Menu, X, Clock } from 'lucide-react';

interface SidebarNavigationProps {
  currentModuleId: number;
  completedModules: number[];
  onSelectModule: (id: number) => void;
  isOpen: boolean;
  onToggle: () => void;
  onOpenCodex: () => void;
  onOpenAchievements: () => void;
  onOpenCertificate: () => void;
  isCertified: boolean;
}

export const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  currentModuleId,
  completedModules,
  onSelectModule,
  isOpen,
  onToggle,
  onOpenCodex,
  onOpenAchievements,
  onOpenCertificate,
  isCertified,
}) => {
  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onToggle}
          className="fixed inset-0 bg-slate-950/70 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* Drawer Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-80 bg-slate-900 text-white app-border-sm border-r-4 border-slate-950 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 bg-slate-950 border-b-2 border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl">📚</span>
            <div>
              <h2 className="font-extrabold text-sm text-amber-300 font-mono uppercase">PDPL COURSE MAP</h2>
              <p className="text-[10px] text-slate-400">9 Deep Training Modules (45+ Mins)</p>
            </div>
          </div>

          <button
            onClick={onToggle}
            className="lg:hidden p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Module List Scroll Area */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {ALL_MODULES.map((mod) => {
            const isCurrent = mod.id === currentModuleId;
            const isCompleted = completedModules.includes(mod.id);

            return (
              <button
                key={mod.id}
                onClick={() => {
                  onSelectModule(mod.id);
                  if (window.innerWidth < 1024) onToggle();
                }}
                className={`w-full text-left p-3 rounded-xl app-border-sm transition-all duration-150 relative ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 app-shadow-sm font-extrabold'
                    : isCompleted
                    ? 'bg-slate-800 hover:bg-slate-750 text-emerald-300 border-emerald-600'
                    : 'bg-slate-850 hover:bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-black text-xs ${
                        isCurrent
                          ? 'bg-slate-950 text-amber-300'
                          : isCompleted
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {mod.id}
                    </span>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-bold leading-tight">{mod.title}</span>
                      </div>
                      <span className="text-[10px] opacity-75 font-mono flex items-center space-x-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>~{mod.estimatedMinutes} Mins</span>
                        {mod.hasMiniGame && <span className="text-amber-400 font-extrabold ml-1">• Mini-Game</span>}
                      </span>
                    </div>
                  </div>

                  <div className="flex-shrink-0 mt-0.5">
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : isCurrent ? (
                      <PlayCircle className="w-5 h-5 text-slate-950 animate-pulse" />
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Certificate Unlock Banner */}
        <div className="p-3 bg-slate-950 border-t-2 border-slate-800">
          <button
            onClick={() => {
              onOpenCertificate();
              if (window.innerWidth < 1024) onToggle();
            }}
            className={`w-full p-3 rounded-xl app-border-sm font-black text-xs flex items-center justify-center space-x-2 uppercase transition-all ${
              isCertified
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 app-shadow-sm'
                : 'bg-slate-800 hover:bg-slate-750 text-amber-300 border-slate-700'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{isCertified ? 'View Official Certificate 🎓' : 'Complete Capstone for Certificate'}</span>
          </button>
        </div>

      </aside>
    </>
  );
};

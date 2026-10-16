import React from 'react';
import { 
  LayoutDashboard, 
  Target, 
  ShieldAlert, 
  ClipboardCheck, 
  Settings, 
  BrainCircuit,
  BookOpen,
  Library,
  PieChart,
  Activity,
  FileCheck,
  FolderLock,
  FileText,
  CheckCircle2,
  Users,
  Calendar,
  Lock,
  Zap
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { User, GameState } from '../../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  auditCompleted: boolean;
  gameState?: GameState;
  onOpenSettings?: () => void;
  onOpenHowToPlay?: () => void;
}

export const Sidebar = ({ activeTab, setActiveTab, user, auditCompleted, gameState, onOpenSettings, onOpenHowToPlay }: SidebarProps) => {
  
  const menuItems = [
    ...(auditCompleted ? [{ id: 'dashboard', label: 'Overview', icon: LayoutDashboard, minLevel: 1 }] : []),
    { id: 'context', label: 'Context of Org', icon: Target, minLevel: 1 },
    { id: 'leadership', label: 'Leadership', icon: BrainCircuit, minLevel: 1 },
    { id: 'support', label: 'Support', icon: BookOpen, minLevel: 1 },
    { id: 'encyclopedia', label: 'ISO 42001 Archive', icon: Library, minLevel: 1 },

    { id: 'planning', label: 'AI Risk Assessment', icon: ShieldAlert, minLevel: 2 },
    { id: 'stakeholders', label: 'Stakeholder Mgmt', icon: Users, minLevel: 2 },

    { id: 'operation', label: 'Operation', icon: Activity, minLevel: 3 },
    { id: 'training', label: 'Training', icon: BookOpen, minLevel: 3 },
    { id: 'quizzes', label: 'Quizzes', icon: CheckCircle2, minLevel: 3 },

    { id: 'performance', label: 'Performance Eval.', icon: PieChart, minLevel: 4 },
    { id: 'calendar', label: 'Audit Calendar', icon: Calendar, minLevel: 4 },
    { id: 'ethics', label: 'AI Ethics Policy', icon: FileText, minLevel: 4 },

    { id: 'improvement', label: 'Improvement', icon: Settings, minLevel: 5 },
    { id: 'annexa', label: 'Annex A Controls', icon: ClipboardCheck, minLevel: 5 },
    { id: 'documents', label: 'Document Vault', icon: FolderLock, minLevel: 5 },
    { id: 'audit', label: 'External Audit', icon: FileCheck, minLevel: 5 },
  ];

  return (
    <aside className="w-64 bg-[#fffdf2] text-[#0f172a] flex-shrink-0 hidden lg:flex flex-col h-screen border-r-[3px] border-[#0f172a] shadow-[4px_0px_0px_#0f172a] relative z-20">
      {/* Comic Header Logo */}
      <div className="p-5 border-b-[3px] border-[#0f172a] bg-[#facc15] flex items-center justify-between shadow-[0_2px_0_#0f172a]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#06b6d4] text-[#0f172a] border-[3px] border-[#0f172a] rounded-xl flex items-center justify-center font-bold shadow-[2px_2px_0px_#0f172a]">
            <BrainCircuit className="w-6 h-6 text-[#0f172a]" />
          </div>
          <div className="leading-none">
            <h1 className="text-xl font-bold font-heading uppercase tracking-wide text-[#0f172a] drop-shadow-[1px_1px_0px_#fff]">
              Certif-AI-ed
            </h1>
            <span className="inline-block bg-[#ef4444] text-white text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 border border-[#0f172a] rounded mt-0.5">
              ISSUE #42001
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="py-4 flex-1 overflow-y-auto px-3 space-y-1">
        <div className="text-xs font-bold font-heading text-[#0f172a] uppercase tracking-wider mb-2 px-3 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-[#f97316]" />
          <span>CHAPTER MODULES</span>
        </div>
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const isLocked = gameState ? gameState.level < item.minLevel : false;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                disabled={isLocked}
                onClick={() => setActiveTab(item.id)}
                title={isLocked ? `Unlocks at Level ${item.minLevel}` : ''}
                className={cn(
                  "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all duration-150 border-[2px] text-left",
                  isActive
                    ? "bg-[#06b6d4] text-[#0f172a] border-[#0f172a] shadow-[3px_3px_0px_#0f172a] font-heading text-base tracking-wide"
                    : isLocked
                      ? "opacity-40 cursor-not-allowed bg-slate-200/60 border-slate-400 text-slate-500"
                      : "bg-white text-[#0f172a] border-[#0f172a] hover:bg-[#fde047] hover:shadow-[3px_3px_0px_#0f172a] hover:-translate-y-0.5 cursor-pointer"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-[#0f172a]" : "text-[#0f172a]")} />
                  <span className="truncate">{item.label}</span>
                </div>
                {isLocked && <Lock className="w-3.5 h-3.5 text-[#ef4444] flex-shrink-0" />}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Hero ID Card Footer */}
      <div className="p-4 border-t-[3px] border-[#0f172a] bg-[#a855f7]/10">
        <div className="bg-white border-[2px] border-[#0f172a] shadow-[3px_3px_0px_#0f172a] rounded-xl p-3 mb-3 relative">
          <div className="absolute -top-2.5 right-2 bg-[#ef4444] text-white text-[9px] font-bold font-heading px-2 py-0.5 rounded border border-[#0f172a] uppercase">
            AGENT CARD
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#facc15] border-[2px] border-[#0f172a] text-[#0f172a] flex items-center justify-center text-sm uppercase font-bold font-heading shadow-[1px_1px_0px_#0f172a]">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-[#0f172a] truncate font-heading uppercase" title={`${user.firstName} ${user.lastName}`}>
                {user.firstName} {user.lastName}
              </p>
              <p className="text-[10px] text-slate-700 font-bold truncate" title={user.role}>
                {user.role}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={onOpenHowToPlay} 
            className="comic-btn-primary text-xs py-1.5 px-2 justify-center text-[0.85rem]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            RULES
          </button>
          <button 
            onClick={onOpenSettings} 
            className="comic-btn-secondary text-xs py-1.5 px-2 justify-center text-[0.85rem]"
          >
            <Settings className="w-3.5 h-3.5" />
            CONFIG
          </button>
        </div>
      </div>
    </aside>
  );
};


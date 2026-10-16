import React from 'react';
import { AppView } from '../types';
import { BookOpen, Wrench, Award, Layers, Search, LayoutDashboard, Trophy } from 'lucide-react';

interface NavbarProps {
  currentView: AppView;
  onSelectView: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onSelectView }) => {
  const navItems = [
    { id: 'dashboard' as AppView, label: 'COMMAND CENTER', icon: LayoutDashboard, color: 'bg-amber-300' },
    { id: 'chapters' as AppView, label: 'STORY MISSIONS', icon: BookOpen, color: 'bg-cyan-300' },
    { id: 'labs' as AppView, label: 'HANDS-ON LABS', icon: Wrench, color: 'bg-emerald-300' },
    { id: 'exam' as AppView, label: 'EXAM SIMULATOR', icon: Award, color: 'bg-red-400' },
    { id: 'achievements' as AppView, label: 'ACHIEVEMENTS', icon: Trophy, color: 'bg-yellow-300' },
    { id: 'flashcards' as AppView, label: 'FLASHCARDS', icon: Layers, color: 'bg-purple-300' },
    { id: 'glossary' as AppView, label: 'CHEAT SHEET', icon: Search, color: 'bg-blue-300' },
  ];

  return (
    <nav className="bg-slate-900 border-b-4 border-black px-2 py-2 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-start lg:justify-center overflow-x-auto gap-2 no-scrollbar px-1 py-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectView(item.id)}
              className={`flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl border-2 border-black font-black text-xs sm:text-sm uppercase whitespace-nowrap transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:scale-95 shrink-0 ${
                isActive
                  ? `${item.color} text-black transform -translate-y-0.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ring-2 ring-white`
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-slate-300'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

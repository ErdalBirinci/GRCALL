import React, { useState } from 'react';
import { BADGE_DEFINITIONS, BadgeDefinition } from '../data/badges';
import { UserProgress } from '../types';
import { Award, Lock, CheckCircle2, Shield, FileText, Activity, Zap, Cpu, Compass, Filter, X, Sparkles, Star } from 'lucide-react';

interface Props {
  isOpen: boolean;
  progress: UserProgress;
  onClose: () => void;
}

export const BadgesModal: React.FC<Props> = ({ isOpen, progress, onClose }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const unlockedIds = new Set(progress.badges);

  const getBadgeIcon = (iconType: BadgeDefinition['iconType']) => {
    switch (iconType) {
      case 'shield':
        return <Shield className="w-8 h-8 text-black" />;
      case 'file-text':
        return <FileText className="w-8 h-8 text-black" />;
      case 'activity':
        return <Activity className="w-8 h-8 text-black" />;
      case 'zap':
        return <Zap className="w-8 h-8 text-black" />;
      case 'award':
        return <Award className="w-8 h-8 text-black" />;
      case 'cpu':
        return <Cpu className="w-8 h-8 text-black" />;
      case 'compass':
        return <Compass className="w-8 h-8 text-black" />;
      case 'check':
        return <CheckCircle2 className="w-8 h-8 text-black" />;
      default:
        return <Award className="w-8 h-8 text-black" />;
    }
  };

  const filteredBadges = BADGE_DEFINITIONS.filter(badge => {
    const isUnlocked = unlockedIds.has(badge.id);
    if (activeFilter === 'unlocked' && !isUnlocked) return false;
    if (activeFilter === 'locked' && isUnlocked) return false;
    if (selectedCategory !== 'All' && badge.category !== selectedCategory) return false;
    return true;
  });

  const unlockedCount = BADGE_DEFINITIONS.filter(b => unlockedIds.has(b.id)).length;
  const totalCount = BADGE_DEFINITIONS.length;
  const progressPct = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-amber-50 w-full max-w-4xl max-h-[90vh] rounded-2xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="bg-yellow-400 border-b-3 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-rose-500 text-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-comic text-2xl md:text-3xl text-slate-900 tracking-wide">
                  FEDRAMP GUARDIAN TROPHY HALL
                </h3>
                <span className="bg-black text-yellow-300 font-mono text-xs px-2.5 py-0.5 rounded-full font-extrabold uppercase border border-black">
                  {unlockedCount} / {totalCount} UNLOCKED
                </span>
              </div>
              <p className="text-xs font-bold text-slate-800">
                Earn specialized badges by completing comic story chapters, interactive labs, and high-score security audits!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-rose-500 hover:bg-rose-400 text-white rounded-lg border-2 border-black font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PROGRESS BAR STRIP */}
        <div className="bg-white px-6 py-3 border-b-2 border-black flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-display text-sm text-slate-900 font-bold">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>TOTAL ACHIEVEMENT PROGRESS:</span>
            <span className="font-mono text-base text-emerald-700 font-extrabold">{progressPct}%</span>
          </div>

          <div className="w-full sm:w-64 h-4 bg-slate-100 rounded-full border-2 border-black p-0.5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* FILTERS & CATEGORIES */}
        <div className="p-4 bg-amber-100/60 border-b-2 border-black flex flex-wrap items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`comic-btn px-3.5 py-1.5 rounded-lg text-xs font-bold border-2 border-black ${
                activeFilter === 'all' ? 'bg-cyan-400 text-black' : 'bg-white text-slate-700'
              }`}
            >
              ALL ({totalCount})
            </button>
            <button
              onClick={() => setActiveFilter('unlocked')}
              className={`comic-btn px-3.5 py-1.5 rounded-lg text-xs font-bold border-2 border-black ${
                activeFilter === 'unlocked' ? 'bg-emerald-400 text-black' : 'bg-white text-slate-700'
              }`}
            >
              UNLOCKED ({unlockedCount})
            </button>
            <button
              onClick={() => setActiveFilter('locked')}
              className={`comic-btn px-3.5 py-1.5 rounded-lg text-xs font-bold border-2 border-black ${
                activeFilter === 'locked' ? 'bg-rose-400 text-black' : 'bg-white text-slate-700'
              }`}
            >
              LOCKED ({totalCount - unlockedCount})
            </button>
          </div>

          {/* Category Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-600" />
            {['All', 'Chapter Milestone', 'Lab Mastery', 'Security Stance', 'Codex Scholar'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-full font-bold border border-black ${
                  selectedCategory === cat ? 'bg-black text-yellow-300' : 'bg-white text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* BADGES GRID */}
        <div className="p-4 md:p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBadges.map(badge => {
            const isUnlocked = unlockedIds.has(badge.id);

            return (
              <div
                key={badge.id}
                className={`relative rounded-2xl border-3 border-black p-4 flex flex-col justify-between transition-all ${
                  isUnlocked
                    ? `${badge.badgeBg} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px]`
                    : 'bg-slate-100 border-dashed border-slate-400 opacity-75'
                }`}
              >
                {/* COMIC TAG BURST */}
                <div className="flex items-center justify-between pb-2 border-b-2 border-black/20">
                  <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded border border-black ${
                    isUnlocked ? 'bg-black text-yellow-300' : 'bg-slate-300 text-slate-700'
                  }`}>
                    {badge.comicTag}
                  </span>

                  {isUnlocked ? (
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-black flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> UNLOCKED
                    </span>
                  ) : (
                    <span className="bg-slate-300 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-black flex items-center gap-1">
                      <Lock className="w-3 h-3" /> LOCKED
                    </span>
                  )}
                </div>

                {/* BADGE ICON & CONTENT */}
                <div className="py-4 flex items-start gap-3">
                  <div className={`w-16 h-16 rounded-2xl border-3 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    isUnlocked ? 'bg-white' : 'bg-slate-200 opacity-50'
                  }`}>
                    {isUnlocked ? (
                      getBadgeIcon(badge.iconType)
                    ) : (
                      <Lock className="w-7 h-7 text-slate-500" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-comic text-xl text-slate-900 leading-tight">
                      {badge.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-800 leading-snug">
                      {badge.description}
                    </p>
                  </div>
                </div>

                {/* REQUIREMENTS FOOTER */}
                <div className={`pt-2 border-t border-black/20 text-[11px] font-bold ${
                  isUnlocked ? 'text-slate-900' : 'text-slate-600'
                }`}>
                  <span className="font-display uppercase text-[10px] tracking-wider block text-slate-500">
                    REQUIREMENT:
                  </span>
                  {badge.requirements}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

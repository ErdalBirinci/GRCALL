import React, { useState } from 'react';
import { Achievement, ChapterId } from '../types';
import { ACHIEVEMENTS, SUBDOMAIN_MASTERIES } from '../data/iecCoreData';
import { CHAPTERS } from '../data/storyChapters';
import { soundFx } from '../utils/soundEffects';
import { X, Award, CheckCircle2, Lock, Sparkles, Layers, ShieldCheck, Grid, Calculator, Wrench, Cpu, Zap, Target, BookOpen } from 'lucide-react';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedIds: string[];
  completedChapters: ChapterId[];
  totalScore: number;
  correctKnowledgeCheckIds?: string[];
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  unlockedIds,
  completedChapters,
  totalScore,
  correctKnowledgeCheckIds = [],
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'chapter' | 'mastery'>('all');

  if (!isOpen) return null;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-black" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-black" />;
      case 'Grid': return <Grid className="w-6 h-6 text-black" />;
      case 'Calculator': return <Calculator className="w-6 h-6 text-black" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-black" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-black" />;
      case 'Zap': return <Zap className="w-6 h-6 text-black" />;
      case 'Target': return <Target className="w-6 h-6 text-black" />;
      default: return <Award className="w-6 h-6 text-black" />;
    }
  };

  const chapterAchievements = ACHIEVEMENTS.filter(a => a.type === 'chapter' || a.type === 'exam' || !a.type);
  const masteryAchievements = ACHIEVEMENTS.filter(a => a.type === 'mastery');

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-yellow-50 border-4 border-black rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[12px_12px_0px_#000] overflow-hidden">
        {/* Header */}
        <div className="bg-purple-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-7 h-7 text-black" />
            <h2 className="font-black text-xl text-black uppercase italic">
              GUARDIAN ACHIEVEMENTS & MASTERY BADGES
            </h2>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 bg-black text-yellow-400 rounded-lg border-2 border-black hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview Stats Bar */}
        <div className="bg-white border-b-4 border-black p-4 grid grid-cols-3 gap-3 text-center">
          <div className="bg-yellow-100 border-2 border-black p-2 rounded shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-black uppercase text-slate-700">TOTAL SCORE</span>
            <span className="font-black text-xl text-black">{totalScore} PTS</span>
          </div>
          <div className="bg-purple-100 border-2 border-black p-2 rounded shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-black uppercase text-slate-700">UNLOCKED BADGES</span>
            <span className="font-black text-xl text-purple-950">{unlockedIds.length} / {ACHIEVEMENTS.length}</span>
          </div>
          <div className="bg-emerald-100 border-2 border-black p-2 rounded shadow-[2px_2px_0px_#000]">
            <span className="block text-[10px] font-black uppercase text-slate-700">CHAPTERS DONE</span>
            <span className="font-black text-xl text-emerald-950">{completedChapters.length} / {CHAPTERS.length}</span>
          </div>
        </div>

        {/* Tabs Filter Bar */}
        <div className="bg-yellow-200 border-b-4 border-black p-2 flex items-center justify-center gap-2">
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('all'); }}
            className={`px-3 py-1.5 rounded-lg border-2 border-black text-xs font-black uppercase transition-all ${
              activeTab === 'all' ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_#fff]' : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            ALL BADGES ({ACHIEVEMENTS.length})
          </button>
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('mastery'); }}
            className={`px-3 py-1.5 rounded-lg border-2 border-black text-xs font-black uppercase flex items-center gap-1 transition-all ${
              activeTab === 'mastery' ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_#fff]' : 'bg-cyan-300 text-black hover:bg-cyan-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            SUB-DOMAIN MASTERY ({masteryAchievements.length})
          </button>
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('chapter'); }}
            className={`px-3 py-1.5 rounded-lg border-2 border-black text-xs font-black uppercase transition-all ${
              activeTab === 'chapter' ? 'bg-black text-yellow-300 shadow-[2px_2px_0px_#fff]' : 'bg-white text-black hover:bg-yellow-100'
            }`}
          >
            CHAPTER MILESTONES ({chapterAchievements.length})
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-5 overflow-y-auto flex-1 space-y-6">
          {/* Sub-Domain Mastery Section */}
          {(activeTab === 'all' || activeTab === 'mastery') && (
            <div>
              <div className="flex items-center gap-2 mb-3 border-b-2 border-black pb-1.5">
                <Target className="w-5 h-5 text-purple-900" />
                <h3 className="font-black text-sm uppercase text-purple-950 italic">
                  IEC 62443 SUB-DOMAIN MASTERY BADGES
                </h3>
                <span className="text-[10px] font-mono bg-purple-900 text-yellow-300 px-2 py-0.5 rounded font-black ml-auto">
                  100% ACCURACY REQUIRED
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SUBDOMAIN_MASTERIES.map((sub) => {
                  const isUnlocked = unlockedIds.includes(sub.achievementId);
                  const correctCount = sub.questionIds.filter(qId => correctKnowledgeCheckIds.includes(qId)).length;
                  const totalCount = sub.questionIds.length;
                  const percent = Math.round((correctCount / totalCount) * 100);

                  return (
                    <div
                      key={sub.id}
                      className={`border-3 border-black p-4 rounded-xl flex flex-col justify-between transition-all shadow-[4px_4px_0px_#000] ${
                        isUnlocked ? 'bg-amber-300 text-black ring-2 ring-amber-500' : 'bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <div className={`p-3 rounded-lg border-2 border-black flex-shrink-0 ${isUnlocked ? 'bg-yellow-400' : 'bg-slate-200'}`}>
                          {renderIcon(sub.icon)}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-black bg-black text-yellow-300 px-1.5 py-0.5 rounded uppercase">
                              {sub.iecClause}
                            </span>
                            {isUnlocked ? (
                              <span className="bg-emerald-800 text-emerald-100 font-black text-[9px] px-2 py-0.5 rounded border border-black uppercase flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-300" />
                                MASTERED
                              </span>
                            ) : (
                              <span className="bg-slate-200 text-slate-700 font-black text-[9px] px-2 py-0.5 rounded border border-slate-400 uppercase flex items-center gap-1">
                                <Lock className="w-3 h-3 text-slate-600" />
                                {percent}% COMPLETE
                              </span>
                            )}
                          </div>

                          <h4 className="font-black text-sm uppercase mt-1 text-black">
                            {sub.title}
                          </h4>
                          <p className="text-[11px] font-semibold text-slate-800 leading-tight mt-0.5">
                            {sub.subDomainName}
                          </p>
                        </div>
                      </div>

                      {/* Accuracy Progress Bar */}
                      <div className="mt-2 pt-2 border-t-2 border-black/10">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase mb-1">
                          <span>KNOWLEDGE CHECKS (100% ACCURACY)</span>
                          <span>{correctCount} / {totalCount} ({percent}%)</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full border border-black overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${
                              isUnlocked ? 'bg-emerald-600' : 'bg-amber-500'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <p className="text-[10px] font-medium text-slate-600 mt-1 italic">
                          {sub.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Chapter & Exam Milestones Section */}
          {(activeTab === 'all' || activeTab === 'chapter') && (
            <div>
              <div className="flex items-center gap-2 mb-3 border-b-2 border-black pb-1.5">
                <Award className="w-5 h-5 text-purple-900" />
                <h3 className="font-black text-sm uppercase text-purple-950 italic">
                  CHAPTER & CERTIFICATION MILESTONES
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapterAchievements.map((ach) => {
                  const isUnlocked = unlockedIds.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`border-3 border-black p-4 rounded-xl flex items-start gap-3 transition-all shadow-[4px_4px_0px_#000] ${
                        isUnlocked ? 'bg-yellow-300 text-black' : 'bg-slate-100 text-slate-500 opacity-70'
                      }`}
                    >
                      <div className={`p-3 rounded-lg border-2 border-black ${isUnlocked ? 'bg-white' : 'bg-slate-300'}`}>
                        {renderIcon(ach.icon)}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 font-black text-sm uppercase">
                          <span>{ach.title}</span>
                          {isUnlocked ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                          ) : (
                            <Lock className="w-3.5 h-3.5 text-slate-500" />
                          )}
                        </div>
                        <p className="text-xs font-semibold mt-1 leading-snug">{ach.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

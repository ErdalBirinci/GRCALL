import React from 'react';
import { UserProgress, AppView } from '../types';
import { CHAPTERS_DATA } from '../data/chaptersData';
import { evaluateAchievements } from '../data/achievementsData';
import { LearningPathsSection } from './LearningPathsSection';
import { 
  ShieldCheck, 
  Award, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  Play, 
  Sparkles, 
  Key, 
  Lock, 
  Layers, 
  FileText,
  Flame,
  Trophy
} from 'lucide-react';

interface DashboardViewProps {
  progress: UserProgress;
  onSelectView: (view: AppView) => void;
  onSelectChapter: (chapterId: number) => void;
  onSelectLabTab?: (labTab: 'ca' | 'dlp' | 'xdr' | 'kql' | 'score') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onSelectView,
  onSelectChapter,
  onSelectLabTab = () => onSelectView('labs'),
}) => {
  const completedCount = progress.completedChapterIds.length;
  const totalChapters = CHAPTERS_DATA.length;
  const chapterPercentage = Math.round((completedCount / totalChapters) * 100);

  const labAverage = Object.values(progress.labScores).length > 0
    ? Math.round((Object.values(progress.labScores) as number[]).reduce((a: number, b: number) => a + b, 0) / Object.values(progress.labScores).length)
    : 0;

  const examScore = progress.examHighScore ?? 0;

  // Weighted Readiness Score
  const readinessScore = Math.min(100, Math.round(
    (chapterPercentage * 0.4) + (labAverage * 0.3) + (examScore * 0.3)
  ));

  const formatMinutes = (secs: number) => {
    const mins = Math.floor(secs / 60);
    return `${mins} Mins`;
  };

  const evaluatedAchievements = evaluateAchievements(progress);
  const unlockedBadgesCount = evaluatedAchievements.filter(a => a.isUnlocked).length;

  const domainCards = [
    {
      title: 'Domain 1: Concepts',
      weight: '10-15%',
      desc: 'Zero Trust, Shared Responsibility, Defense in Depth, CIA Triad',
      icon: Layers,
      color: 'bg-amber-300',
      status: progress.completedChapterIds.includes(1) ? 'COMPLETED' : 'INCOMPLETE'
    },
    {
      title: 'Domain 2: Entra ID',
      weight: '25-30%',
      desc: 'Identities, Conditional Access, PIM, MFA, Passwordless, B2B/B2C',
      icon: Key,
      color: 'bg-cyan-300',
      status: progress.completedChapterIds.includes(2) ? 'COMPLETED' : 'INCOMPLETE'
    },
    {
      title: 'Domain 3: Defender & Security',
      weight: '25-30%',
      desc: 'Defender XDR, Defender for Cloud, Sentinel SIEM/SOAR, NSG, Firewall',
      icon: Lock,
      color: 'bg-red-400',
      status: progress.completedChapterIds.includes(3) ? 'COMPLETED' : 'INCOMPLETE'
    },
    {
      title: 'Domain 4: Purview & Compliance',
      weight: '25-30%',
      desc: 'SITs, Sensitivity Labels, DLP, Insider Risk, eDiscovery, Audit, Policy',
      icon: FileText,
      color: 'bg-purple-300',
      status: (progress.completedChapterIds.includes(4) && progress.completedChapterIds.includes(5) && progress.completedChapterIds.includes(6)) ? 'COMPLETED' : 'IN PROGRESS'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
      {/* Hero Banner: Cert Readiness */}
      <div className="bg-amber-300 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #000 2px, transparent 2.5px)`,
            backgroundSize: '16px 16px'
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 bg-black text-amber-300 font-black text-xs px-3 py-1 rounded-lg uppercase tracking-wider">
              <Sparkles className="w-4 h-4 fill-amber-300" />
              <span>COMMENCE SC-900 CERTIFICATION TRAINING</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-black uppercase tracking-tight leading-none">
              BECOME A MICROSOFT SC-900 CYBER DEFENDER HERO
            </h2>
            <p className="font-bold text-black/90 text-sm sm:text-base leading-relaxed">
              Step into the shoes of Agent Nova & Commander Apex! Complete 6 deep comic story arcs, master 5 interactive security labs, and pass the final exam simulator to achieve 100% Microsoft SC-900 certification readiness.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onSelectView('chapters')}
                className="px-6 py-3 bg-cyan-400 hover:bg-cyan-300 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-black" />
                <span>START STORY MISSIONS</span>
              </button>
              <button
                onClick={() => onSelectView('exam')}
                className="px-6 py-3 bg-white hover:bg-slate-100 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <Award className="w-5 h-5 text-black" />
                <span>PRACTICE EXAM SIMULATOR</span>
              </button>
            </div>
          </div>

          {/* Readiness Score Gauge Dial */}
          <div className="lg:col-span-4 bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center space-y-3">
            <span className="font-black text-xs text-slate-500 uppercase tracking-wider block">
              SC-900 CERTIFICATION READINESS
            </span>
            <div className="relative inline-flex items-center justify-center">
              <div className="text-5xl font-black text-black tracking-tight">
                {readinessScore}%
              </div>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-200 border-2 border-black rounded-full h-4 overflow-hidden shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              <div 
                className="bg-emerald-400 h-full transition-all duration-500 border-r-2 border-black"
                style={{ width: `${readinessScore}%` }}
              />
            </div>

            {/* Streak & Active Info */}
            <div className="pt-2 border-t-2 border-slate-200 flex items-center justify-between bg-orange-50 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-1.5 font-black text-xs text-black">
                <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
                <span>DAILY STREAK: {progress.dailyStreak} {progress.dailyStreak === 1 ? 'DAY' : 'DAYS'}</span>
              </div>
              <span className="text-[10px] font-extrabold text-slate-600 uppercase">
                ACTIVE TODAY!
              </span>
            </div>

            <p className="text-xs font-black text-black uppercase">
              {readinessScore >= 80 ? '🔥 EXAM-READY HERO status!' : readinessScore >= 40 ? '⚡ PROGRESSING WELL!' : '🚀 RECRUIT LEVEL - START CHAPTERS!'}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Exam Domains Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-xl text-black uppercase tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-black" />
            <span>SC-900 EXAM DOMAIN BREAKDOWN</span>
          </h3>
          <span className="text-xs font-bold text-slate-600 uppercase">
            TARGET EXAM TIME: 45+ MINS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {domainCards.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <div 
                key={idx}
                className="bg-white border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-xl border-2 border-black ${domain.color}`}>
                      <Icon className="w-5 h-5 text-black" />
                    </div>
                    <span className="font-black text-xs bg-black text-white px-2 py-0.5 rounded">
                      {domain.weight}
                    </span>
                  </div>
                  <h4 className="font-black text-base text-black">{domain.title}</h4>
                  <p className="text-xs font-bold text-slate-600 mt-1">{domain.desc}</p>
                </div>

                <div className="pt-3 border-t-2 border-slate-200 flex items-center justify-between text-xs font-black">
                  <span className="uppercase text-slate-500">STATUS:</span>
                  <span className={domain.status === 'COMPLETED' ? 'text-emerald-600' : 'text-amber-600'}>
                    {domain.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guided Domain Learning Paths Section */}
      <LearningPathsSection
        progress={progress}
        onSelectView={onSelectView}
        onSelectChapter={onSelectChapter}
        onSelectLabTab={onSelectLabTab}
      />

      {/* Hero Accomplishments & Badges Showcase */}
      <div className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-2 border-black pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-black text-yellow-300 rounded-xl border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Trophy className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h3 className="font-black text-xl text-black uppercase tracking-tight">
                HERO ACCOMPLISHMENTS ({unlockedBadgesCount}/{evaluatedAchievements.length} BADGES)
              </h3>
              <p className="text-xs font-bold text-black">Earn milestone badges for story completion, lab scores, and daily streaks.</p>
            </div>
          </div>

          <button
            onClick={() => onSelectView('achievements')}
            className="px-4 py-2 bg-black hover:bg-slate-800 text-yellow-300 font-black text-xs uppercase border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-y-0.5 shrink-0"
          >
            HALL OF ACHIEVEMENTS →
          </button>
        </div>

        {/* Badge Grid Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {evaluatedAchievements.slice(0, 5).map(badge => (
            <div
              key={badge.id}
              onClick={() => onSelectView('achievements')}
              className={`p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center cursor-pointer transition-all ${
                badge.isUnlocked ? 'bg-white hover:bg-yellow-50' : 'bg-slate-200/80 opacity-70'
              }`}
            >
              <div className="text-xl mb-1 flex justify-center">
                {badge.isUnlocked ? '🏆' : '🔒'}
              </div>
              <span className="font-black text-xs text-black block truncate">{badge.title}</span>
              <span className={`text-[10px] font-black uppercase block mt-0.5 ${badge.isUnlocked ? 'text-emerald-700' : 'text-slate-500'}`}>
                {badge.isUnlocked ? 'UNLOCKED' : 'LOCKED'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chapters / Story Mission Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-xl text-black uppercase tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-black" />
            <span>COMIC STORY MISSIONS ({completedCount}/{totalChapters})</span>
          </h3>
          <button
            onClick={() => onSelectView('chapters')}
            className="text-xs font-black text-cyan-800 underline uppercase"
          >
            VIEW ALL MISSIONS →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHAPTERS_DATA.map((chapter) => {
            const isCompleted = progress.completedChapterIds.includes(chapter.id);
            return (
              <div
                key={chapter.id}
                onClick={() => onSelectChapter(chapter.id)}
                className="bg-white border-3 border-black rounded-2xl p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs bg-yellow-300 text-black border-2 border-black px-2.5 py-0.5 rounded-md shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] uppercase">
                      CHAPTER {chapter.id}
                    </span>
                    {isCompleted ? (
                      <span className="flex items-center gap-1 font-black text-xs bg-emerald-400 text-black px-2 py-0.5 rounded border-2 border-black uppercase">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>MASTERED</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 font-black text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-black uppercase">
                        <Clock className="w-3.5 h-3.5" />
                        <span>~{chapter.estimatedMinutes} MINS</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="font-black text-lg text-black group-hover:text-cyan-600 transition-colors">
                      {chapter.title}
                    </h4>
                    <p className="text-xs font-bold text-slate-500 uppercase mt-0.5">
                      {chapter.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-700 font-bold line-clamp-2">
                    {chapter.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t-2 border-black flex items-center justify-between">
                  <span className="text-xs font-black text-black uppercase">
                    DOMAIN: {chapter.sc900Domain.toUpperCase()} ({chapter.domainPercentage})
                  </span>
                  <span className="bg-black text-white p-1.5 rounded-lg group-hover:bg-cyan-400 group-hover:text-black transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Access to Labs & Tools */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => onSelectView('labs')}
          className="bg-emerald-300 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-[1.01] transition-transform cursor-pointer space-y-2"
        >
          <span className="bg-black text-white font-black text-xs px-2.5 py-0.5 rounded uppercase">
            SIMULATORS
          </span>
          <h4 className="font-black text-xl text-black">HANDS-ON SECURITY LABS</h4>
          <p className="text-xs font-bold text-emerald-950">
            Practice with Conditional Access policy builders, Purview DLP rules, Sentinel KQL queries & Compliance Score actions.
          </p>
        </div>

        <div 
          onClick={() => onSelectView('flashcards')}
          className="bg-purple-300 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-[1.01] transition-transform cursor-pointer space-y-2"
        >
          <span className="bg-black text-white font-black text-xs px-2.5 py-0.5 rounded uppercase">
            3D FLIP CARDS
          </span>
          <h4 className="font-black text-xl text-black">50+ SC-900 FLASHCARDS</h4>
          <p className="text-xs font-bold text-purple-950">
            Review key Microsoft security terms, SITs, DLP rules, Entra identity types, and Purview capabilities.
          </p>
        </div>

        <div 
          onClick={() => onSelectView('glossary')}
          className="bg-cyan-300 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-[1.01] transition-transform cursor-pointer space-y-2"
        >
          <span className="bg-black text-white font-black text-xs px-2.5 py-0.5 rounded uppercase">
            EXAM CHEAT SHEET
          </span>
          <h4 className="font-black text-xl text-black">COMPARISON & GLOSSARY</h4>
          <p className="text-xs font-bold text-cyan-950">
            Clear comparison tables: AuthN vs AuthZ, B2B vs B2C, Retention Policy vs Label, eDiscovery Standard vs Premium.
          </p>
        </div>
      </div>
    </div>
  );
};

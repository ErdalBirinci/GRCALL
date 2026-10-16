import React from 'react';
import { Episode, UserProgress } from '../types';
import { EPISODES } from '../data/episodes';
import { Flame, Calendar, Award, CheckCircle2, Play, Sparkles, RefreshCw } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onStartMission: (episodeId: number) => void;
}

export function getTodayDateString(): string {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export function getDailyEpisodeId(dateStr: string): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i);
    hash |= 0;
  }
  return (Math.abs(hash) % EPISODES.length) + 1;
}

export function calculateNewStreak(lastDateStr?: string, currentStreak: number = 0): number {
  const todayStr = getTodayDateString();
  if (!lastDateStr) return 1;
  if (lastDateStr === todayStr) return currentStreak || 1;

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (lastDateStr === yesterdayStr) {
    return (currentStreak || 0) + 1;
  }

  return 1;
}

export const DailyMissionCard: React.FC<Props> = ({ progress, onStartMission }) => {
  const todayStr = getTodayDateString();
  const dailyEpisodeId = getDailyEpisodeId(todayStr);
  const targetEpisode = EPISODES.find(e => e.id === dailyEpisodeId) || EPISODES[0];

  const isCompletedToday = progress.dailyMissionCompletedDate === todayStr;
  const todayScore = progress.dailyMissionHistory?.[todayStr];
  const streak = progress.dailyMissionStreak || 0;

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400 rounded-xl border-3 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 font-sans relative overflow-hidden">
      {/* BACKGROUND DECORATIVE HALPTONE / BURST */}
      <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 pointer-events-none opacity-20">
        <Flame className="w-28 h-28 text-amber-900" />
      </div>

      {/* HEADER ROW */}
      <div className="flex items-center justify-between border-b-2 border-black/30 pb-2 relative z-10">
        <div className="flex items-center gap-1.5 font-display text-sm text-slate-900 font-bold uppercase">
          <Flame className="w-5 h-5 text-rose-600 fill-rose-500 animate-pulse" />
          <span>DAILY SECURITY MISSION</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-black text-yellow-300 px-2.5 py-0.5 rounded-full font-mono text-xs font-extrabold border border-black flex items-center gap-1">
            🔥 {streak} DAY STREAK
          </div>
        </div>
      </div>

      {/* MISSION CONTENT */}
      <div className="space-y-2 relative z-10">
        <div className="flex items-center justify-between text-xs font-bold text-slate-800">
          <span className="flex items-center gap-1 font-mono">
            <Calendar className="w-3.5 h-3.5 text-slate-700" /> {formattedDate}
          </span>
          <span className="bg-rose-500 text-white font-mono text-[10px] px-2 py-0.5 rounded font-bold uppercase border border-black">
            RE-AUDIT CHALLENGE
          </span>
        </div>

        <div className="bg-white/90 rounded-lg p-3 border-2 border-black space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-comic text-xs text-rose-700 font-bold uppercase">
              {targetEpisode.issueNumber}: ASSIGNED TODAY
            </span>
            <span className="text-[10px] font-mono font-bold bg-amber-200 px-1.5 py-0.5 rounded border border-black">
              +{isCompletedToday ? 'BONUS CLAIMED' : '250-300 PTS'}
            </span>
          </div>

          <h4 className="font-comic text-lg text-slate-900 leading-tight">
            {targetEpisode.title}
          </h4>

          <p className="text-xs text-slate-700 font-medium line-clamp-2">
            "{targetEpisode.subtitle}" — Re-audit this chapter quiz to verify your baseline knowledge and claim daily bonus stance points!
          </p>
        </div>
      </div>

      {/* ACTION BUTTON / COMPLETED BADGE */}
      <div className="relative z-10 pt-1">
        {isCompletedToday ? (
          <div className="bg-emerald-400 border-2 border-black p-2.5 rounded-lg flex items-center justify-between shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-black" />
              <div>
                <span className="font-display font-bold text-xs text-black block">
                  MISSION COMPLETED TODAY!
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-900">
                  Score Achieved: {todayScore ?? 100}% (+250 PTS Earned)
                </span>
              </div>
            </div>

            <button
              onClick={() => onStartMission(targetEpisode.id)}
              className="text-xs bg-black text-white hover:bg-slate-800 px-2.5 py-1 rounded font-bold flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Replay
            </button>
          </div>
        ) : (
          <button
            onClick={() => onStartMission(targetEpisode.id)}
            className="comic-btn bg-black hover:bg-slate-800 text-yellow-300 w-full py-2.5 rounded-lg font-comic text-base flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-[1.01]"
          >
            <Play className="w-4 h-4 fill-yellow-300" /> START TODAY'S RE-AUDIT <Sparkles className="w-4 h-4 text-amber-400" />
          </button>
        )}
      </div>
    </div>
  );
};

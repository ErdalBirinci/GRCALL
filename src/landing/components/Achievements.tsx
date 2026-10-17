import { motion } from 'motion/react';
import { Award, BarChart3, BookOpen, CheckCircle2, Lock, Search, Star } from 'lucide-react';
import { navigate } from '../../lib/router';
import { useProgress } from '../../lib/progress';

/**
 * Milestones, computed from what the reader has actually done in this browser.
 *
 * This section used to show six badges with `earned: true` hardcoded into the source, so a
 * first-time visitor was told they had already "aced the final GDPR and CCPA compliance exam"
 * — on a site about compliance. The badges are now derived from the local store: every one of
 * them is either genuinely reached or shows exactly how far away it is.
 *
 * Nothing here is a qualification. A milestone records a count in this browser, and the copy
 * says so rather than implying an assessment result.
 */

interface Milestone {
  title: string;
  /** Counted noun phrase, rendered as "3 of 5 trainings opened". */
  metric: string;
  value: number;
  target: number;
  icon: typeof Search;
  color: string;
}

export function Achievements() {
  const progress = useProgress();

  const milestones: Milestone[] = [
    {
      title: 'First Look',
      metric: 'training opened',
      value: progress.visitedCount,
      target: 1,
      icon: Search,
      color: 'bg-[#ffdc58]',
    },
    {
      title: 'Studying',
      metric: 'trainings opened',
      value: progress.visitedCount,
      target: 3,
      icon: BookOpen,
      color: 'bg-[#2dd4bf]',
    },
    {
      title: 'First Completion',
      metric: 'training marked complete',
      value: progress.completedCount,
      target: 1,
      icon: CheckCircle2,
      color: 'bg-[#ff6b6b]',
    },
    {
      title: 'Five Completed',
      metric: 'trainings marked complete',
      value: progress.completedCount,
      target: 5,
      icon: Award,
      color: 'bg-[#7c3aed]',
    },
    {
      title: 'Explorer',
      metric: 'categories opened',
      value: progress.categoriesTouched,
      target: 3,
      icon: BarChart3,
      color: 'bg-white',
    },
    {
      title: 'Collector',
      metric: 'trainings favourited',
      value: progress.favouriteCount,
      target: 3,
      icon: Star,
      color: 'bg-[#2dd4bf]',
    },
  ];

  const achieved = milestones.filter((m) => m.value >= m.target).length;

  return (
    <section id="achievements" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Your Milestones
        </h2>
        <p className="text-black font-bold text-xl bg-[#2dd4bf] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Six milestones, counted from the trainings you open and finish in this browser. Your
          progress is never uploaded, so this is the only place it exists.
        </p>

        {/* The reader's real position, in words as well as in the bar. */}
        <p className="mt-6 font-black uppercase tracking-widest text-sm text-black/70">
          {achieved} of {milestones.length} milestones reached
          <span className="text-black/40"> · </span>
          {progress.completedCount} of {progress.total} trainings marked complete
          <span className="text-black/40"> · </span>
          {progress.visitedCount} opened
        </p>

        <div className="mt-3 h-4 max-w-md mx-auto bg-white border-4 border-black rounded-full overflow-hidden">
          <div
            aria-hidden="true"
            className="h-full bg-[#7c3aed]"
            style={{ width: `${(progress.completedCount / Math.max(1, progress.total)) * 100}%` }}
          />
        </div>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full px-4 list-none">
        {milestones.map((badge, index) => {
          const earned = badge.value >= badge.target;
          const filled = Math.min(100, Math.round((badge.value / badge.target) * 100));
          const Icon = badge.icon;

          return (
            <motion.li
              key={badge.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border-4 border-black rounded-2xl p-6 flex flex-col items-center text-center transition-all ${
                earned
                  ? `${badge.color} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]`
                  : 'bg-gray-100'
              }`}
            >
              <div
                className={`w-20 h-20 rounded-full border-4 border-black flex items-center justify-center mb-4 ${
                  earned ? 'bg-white' : 'bg-white/70'
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`w-10 h-10 ${earned ? 'text-black' : 'text-gray-500'}`}
                />
              </div>

              <h3
                className={`font-black text-lg uppercase leading-tight mb-2 ${
                  earned ? 'text-black' : 'text-gray-600'
                }`}
              >
                {badge.title}
              </h3>

              {/* The evidence, always as readable text: a count, not a colour. */}
              <p
                className={`text-sm font-bold mb-4 flex-grow ${
                  earned ? 'text-black/70' : 'text-gray-600'
                }`}
              >
                {earned
                  ? `Reached — ${badge.value} ${badge.metric}`
                  : `${badge.value} of ${badge.target} ${badge.metric}`}
              </p>

              <span
                className={`mt-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-wider ${
                  earned ? 'bg-black text-white' : 'bg-white text-gray-600'
                }`}
              >
                {earned ? (
                  <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5" />
                ) : (
                  <Lock aria-hidden="true" className="w-3.5 h-3.5" />
                )}
                {earned ? 'Reached' : `Locked · ${filled}%`}
              </span>
            </motion.li>
          );
        })}
      </ul>

      <div className="flex justify-center px-4">
        <button
          type="button"
          onClick={() => navigate('/trainings')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#7c3aed] text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] font-black uppercase text-lg hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <BookOpen aria-hidden="true" className="w-5 h-5" />
          Open the training library
        </button>
      </div>
    </section>
  );
}

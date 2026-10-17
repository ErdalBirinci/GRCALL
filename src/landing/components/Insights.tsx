import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, HardDrive, WifiOff } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS } from '../../data/catalog';
import { navigate } from '../../lib/router';

/**
 * Three facts about the running system, not editorial.
 *
 * This section used to publish three dated articles with an "AI Summary" badge and a "Read
 * Full Article" button that led nowhere — invented titles, invented dates and a summary that
 * no model produced. There is no CMS behind this page, so nothing can be made true about them.
 *
 * What replaces them is content that a reader can verify from the page itself: how many
 * trainings exist (counted from the catalog, not typed in), where their progress is actually
 * stored, and why no request leaves this origin. Every action offered here does real work.
 */

/** Standards the library's own trainings cover — counted, never hard-coded. */
const namedStandards = new Set(TRAININGS.flatMap((t) => t.landingTerms));
const glossaryTerms = CATALOG_SUMMARY.landingGlossaryAcronyms.length;

const notes = [
  {
    label: 'The library',
    figure: `${CATALOG_SUMMARY.trainingCount}`,
    figureCaption: 'trainings',
    icon: <BookOpen className="w-5 h-5" />,
    title: 'What is actually in here',
    body:
      `${CATALOG_SUMMARY.trainingCount} interactive simulations across ` +
      `${CATALOG_SUMMARY.categoryCount} categories, covering ${namedStandards.size} named ` +
      `frameworks and laws — ${glossaryTerms} of them defined in the glossary further down this ` +
      `page. Every count is read from the catalog the site is built with, so it cannot drift ` +
      `from what the hub actually lists.`,
    action: { label: 'Open the training hub', kind: 'hub' as const },
    accent: 'bg-[#2dd4bf]',
  },
  {
    label: 'Your data',
    figure: '0',
    figureCaption: 'accounts',
    icon: <HardDrive className="w-5 h-5" />,
    title: 'Where your progress lives',
    body:
      'There is no sign-up, no account and no server: which trainings you opened, marked ' +
      'complete or favourited is kept in this browser under a single storage key. Nothing is ' +
      'sent anywhere, and nothing follows you to another device. Clearing this site\u2019s data ' +
      'erases that record — which is also why the report below is generated locally.',
    action: { label: 'Print your progress report', kind: 'print' as const },
    accent: 'bg-[#ffdc58]',
  },
  {
    label: 'Offline',
    figure: '0',
    figureCaption: 'third-party requests',
    icon: <WifiOff className="w-5 h-5" />,
    title: 'Why it works without a network',
    body:
      'Typefaces, avatars, scripts, sounds and photographs are served from this origin, and the ' +
      'build rewrites every third-party URL to its local copy. A reader\u2019s address therefore ' +
      'reaches no other host, and a training room with no connectivity loses nothing. That is ' +
      'checked on every build, not just claimed here.',
    action: { label: 'Ask about an offline deployment', kind: 'email' as const },
    accent: 'bg-[#7c3aed]',
  },
];

export function Insights() {
  return (
    <section id="insights" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          How This Platform Works
        </h2>
        <p className="text-black font-bold text-xl bg-[#ffdc58] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Three facts about this system — each one checkable from this page.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full px-4">
        {notes.map((note, index) => (
          <motion.div
            key={note.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all overflow-hidden"
          >
            <div className="p-6 flex flex-col flex-grow border-b-4 border-black">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-black px-3 py-1 bg-black text-white rounded-full uppercase tracking-wider">
                  {note.label}
                </span>
                <span className="flex items-baseline gap-1.5 text-black">
                  <span className="text-2xl font-black leading-none">{note.figure}</span>
                  <span className="text-[11px] font-black uppercase tracking-wider text-black/60">
                    {note.figureCaption}
                  </span>
                </span>
              </div>

              <h3 className="text-2xl font-black uppercase mb-4 leading-tight">{note.title}</h3>

              <div className="bg-[#Fdfbf7] p-5 rounded-xl border-2 border-black/10 flex-grow">
                <div className="flex items-center gap-2 mb-3 text-[#7c3aed]">
                  {note.icon}
                  <span className="text-sm font-black uppercase tracking-wider">{note.label}</span>
                </div>
                <p className="text-gray-700 font-medium text-sm leading-relaxed">{note.body}</p>
              </div>
            </div>

            {note.action.kind === 'hub' && (
              <button
                type="button"
                onClick={() => navigate('/trainings')}
                className={`flex items-center justify-center gap-2 w-full py-4 text-black font-black uppercase transition-colors hover:bg-[#ffdc58] ${note.accent}`}
              >
                {note.action.label}
                <ArrowUpRight className="w-5 h-5" />
              </button>
            )}

            {note.action.kind === 'print' && (
              <button
                type="button"
                onClick={() => window.print()}
                className={`flex items-center justify-center gap-2 w-full py-4 text-black font-black uppercase transition-colors hover:bg-[#ffdc58] ${note.accent}`}
              >
                {note.action.label}
                <ArrowUpRight className="w-5 h-5" />
              </button>
            )}

            {note.action.kind === 'email' && (
              <a
                href="mailto:hello@grchub.eu?subject=Offline%20GRC%20training%20deployment"
                className={`flex items-center justify-center gap-2 w-full py-4 text-white font-black uppercase transition-colors hover:bg-[#ffdc58] hover:text-black ${note.accent}`}
              >
                {note.action.label}
                <ArrowUpRight className="w-5 h-5" />
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

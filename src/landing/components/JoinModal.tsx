import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ArrowRight, Printer, Mail, ShieldCheck } from 'lucide-react';
import { CATALOG_SUMMARY } from '../../data/catalog';
import { useProgress } from '../../lib/progress';
import { navigate } from '../../lib/router';

/**
 * "How this works".
 *
 * This dialog used to be a join flow: name, e-mail, phone and LinkedIn, a "verification code"
 * of 123456, then Monthly / Annual plans with prices and a payment step, ending in a success
 * screen that called `onSuccess()` so the header would render a signed-in profile. None of it
 * existed — there is no server, no account store, no billing, and the profile it revealed was
 * hardcoded to "Jane Doe, Lvl 1 Analyst, 450 / 1000 XP".
 *
 * On a compliance platform a fake checkout is worse than a missing one: it trains people to
 * type real personal data into a form that goes nowhere. So the funnel is gone, and what is
 * left says only what is true and offers only what actually happens:
 *
 *   - there are no accounts, so nothing here asks for one;
 *   - progress is stored in this browser, so the dialog points at the controls that read it;
 *   - every action below is wired to real behaviour (route, print, mail client).
 */

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const progress = useProgress();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape closes, and focus moves into the dialog so keyboard users are not left behind it.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  const goToHub = () => {
    onClose();
    navigate('/trainings');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="grcall-how-title"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col max-h-[90vh]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close this dialog"
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white border-2 border-black rounded-full hover:bg-gray-100 transition-colors shrink-0"
            >
              <X className="w-5 h-5 text-black" />
            </button>

            <div className="p-8 overflow-y-auto">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#ffdc58] border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <ShieldCheck className="w-6 h-6 text-black" />
                </div>
                <h3
                  id="grcall-how-title"
                  className="text-2xl sm:text-3xl font-black text-black uppercase font-heading"
                >
                  How this works
                </h3>
              </div>

              <p className="text-black font-bold mb-6 leading-relaxed">
                No account, no sign-up and no payment step — there is no server behind this
                site to hold one. Everything below is already available to you.
              </p>

              <ul className="space-y-3 mb-7">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-black/80">
                    All {CATALOG_SUMMARY.trainingCount} trainings across{' '}
                    {CATALOG_SUMMARY.categoryCount} categories are open to everyone.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-black/80">
                    Your progress stays in this browser
                    {progress.hasProgress
                      ? ` — ${progress.visitedCount} opened, ${progress.completedCount} marked complete.`
                      : ' — nothing is recorded until you open a training.'}{' '}
                    Clearing site data erases it.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2dd4bf] shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-black/80">
                    Every training runs offline: the fonts, avatars, scripts and images are served
                    from this site, so no request reaches a third party.
                  </span>
                </li>
              </ul>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={goToHub}
                  className="w-full py-4 bg-[#7c3aed] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-2"
                >
                  Open the training library
                  <ArrowRight className="w-5 h-5" />
                </button>

                {progress.hasProgress && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full py-3 bg-white text-black font-black uppercase rounded-xl border-2 border-black hover:bg-[#ffdc58] transition-colors flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" />
                    Print or save my progress record
                  </button>
                )}

                <a
                  href="mailto:hello@grchub.eu?subject=GRCHub%20enquiry"
                  className="w-full py-3 bg-white text-black font-black uppercase rounded-xl border-2 border-black hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Ask a question by email
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

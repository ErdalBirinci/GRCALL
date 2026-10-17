import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { TRAININGS } from '../../data/catalog';

/**
 * What the strip above the challenge says.
 *
 * It used to be "Trusted by Industry Leaders" over eight invented companies — ShieldGuard,
 * SecureCorp, TrustBank, RiskZero, AuditFlow, Compliancy, VaultTech, DefendIt — each drawn
 * as a grey logo-like mark. No such organizations exist and none of them endorsed, bought or
 * used anything here; the logos were icons from an icon set.
 *
 * What can honestly be shown in the same place is the work itself: the regulations, standards
 * and frameworks the library's trainings actually cover, taken from the catalog rather than
 * typed in. The heading says so in the same breath, so the strip cannot be read as a client
 * list; the catalog below is where each name can be searched for and opened.
 *
 * The strip is decorative motion over real text, so it is built as two lists — the second
 * marked `aria-hidden` — and it collapses to a single wrapping list when the reader has asked
 * for reduced motion, rather than sliding text past at a fixed speed either way.
 */
export function TrustedBy() {
  const reduceMotion = useReducedMotion();

  const frameworks = [
    ...new Set(TRAININGS.filter((t) => t.available).flatMap((t) => t.landingTerms)),
  ].sort((a, b) => a.localeCompare(b));

  if (frameworks.length === 0) return null;

  const strip = (ariaHidden: boolean) => (
    <ul aria-hidden={ariaHidden || undefined} className="flex shrink-0">
      {frameworks.map((name, index) => (
        <li key={`${name}-${index}`} className="flex items-center gap-3 pr-12">
          <ShieldCheck className="w-7 h-7 text-black" aria-hidden="true" />
          <span className="text-xl md:text-2xl font-black text-black uppercase whitespace-nowrap">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="py-10 border-4 border-black relative overflow-hidden bg-[#ffdc58] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-2xl mx-4 sm:mx-0">
      <div className="text-center mb-6 px-4">
        <h2 className="text-sm font-black uppercase tracking-widest text-black">
          Covered by the trainings in this library — not by any sponsor
        </h2>
        <p className="mt-2 text-sm font-bold text-black/70 max-w-2xl mx-auto">
          {frameworks.length} frameworks, regulations and standards appear in the catalog itself.
          Each one is a subject a training teaches, not a customer, partner or endorsement.
        </p>
      </div>

      <div className="flex overflow-hidden relative">
        <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-[#ffdc58] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-[#ffdc58] to-transparent z-10 pointer-events-none" />

        {reduceMotion ? (
          /* Motion off: one readable row that wraps instead of a strip that slides past. */
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 px-6">
            {frameworks.map((name) => (
              <li key={name} className="flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-black" aria-hidden="true" />
                <span className="text-xl md:text-2xl font-black text-black uppercase">{name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 30 }}
            className="flex w-max"
          >
            {/* The second copy is what makes the loop seamless; assistive tech reads the first. */}
            {strip(false)}
            {strip(true)}
          </motion.div>
        )}
      </div>
    </section>
  );
}

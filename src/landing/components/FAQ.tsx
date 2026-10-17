import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { CATALOG_SUMMARY } from '../../data/catalog';

/**
 * Questions a reader can actually get answers to.
 *
 * Three of the previous answers were not true of this project: that it monitors regulatory
 * bodies "continuously" and reflects changes "in real-time", that enterprise plans with
 * dedicated support and custom integrations were available, and — by omission — that
 * finishing a training earns something. There is no crawler, no subscription, no sales team
 * and nothing to award, so those answers are replaced with what the repository actually
 * does. The numbers below are read from the catalog rather than typed in.
 */
const faqs = [
  {
    question: 'What is GRC?',
    answer:
      'Governance, Risk and Compliance: how an organization is directed and held to account, how it finds and weighs the risks it faces, and how it demonstrates that it meets the rules and standards that apply to it.',
  },
  {
    question: "Who are the trainings for?",
    answer: `The catalog runs from entry-level introductions to executive scenarios, across ${CATALOG_SUMMARY.categoryCount} categories. Compliance officers, risk managers, auditors, security teams and executives are all represented in it, and where the upstream project supplied a seniority tag (intern, specialist, manager, lead auditor and similar) the catalog shows it, so you can filter by the role you are preparing for.`
  },
  {
    question: "Are the regulations updated as they change?",
    answer: "No, and nothing here pretends otherwise. Each training is a fixed bundle built from the source in this repository, so it reflects the regulation as it read when that training was last built — it does not monitor regulators and will not update itself. Treat the date of the last build as the currency of the content and check the regulator's own text before relying on a detail."
  },
  {
    question: "Do I get a certificate when I finish a training?",
    answer: "No. A training you have finished can be marked complete by you, and for some simulations the shell records the finish when that simulation's own state says it was completed — either way the record is stored in your own browser and the printable version states on its face that it is not an accredited certificate. There is no invigilation, no score kept by GRCALL and nobody to verify it."
  },
  {
    question: "Do I need an account or a subscription?",
    answer: `No. All ${CATALOG_SUMMARY.trainingCount} trainings are open, there is no sign-up, no payment and no plan to choose, and none of your activity is sent anywhere. Everything is served from this site, so no page loads a CDN, a font host, an analytics script or a tracking pixel. What you mark as complete is kept in this browser under a single local storage key: the reset button on the hub clears it, clearing site data in your browser deletes it, and no copy is kept anywhere. The hub can export that record to a JSON file and merge a file back, which is the only way it moves between browsers — the file stays on your device.`
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-800 font-bold text-xl bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Straight answers about how the trainings, the progress record and the data work.
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
            >
              <h3>
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors focus-visible:outline-4 focus-visible:outline-black ${isOpen ? 'bg-[#ffdc58]' : 'bg-white hover:bg-gray-50'}`}
                >
                  <span className="font-black text-xl text-black uppercase pr-8">
                    {faq.question}
                  </span>
                  <span aria-hidden="true" className={`shrink-0 w-10 h-10 border-2 border-black rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'bg-white rotate-180' : 'bg-[#2dd4bf]'}`}>
                    {isOpen ? <Minus className="w-6 h-6 text-black" /> : <Plus className="w-6 h-6 text-black" />}
                  </span>
                </button>
              </h3>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t-4 border-black bg-white"
                  >
                    <div className="p-6 text-lg font-medium text-black/80 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

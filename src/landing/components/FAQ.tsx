import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "What is GRC?",
    answer: "GRC stands for Governance, Risk, and Compliance. It's a strategy for managing an organization's overall governance, enterprise risk management, and compliance with regulations."
  },
  {
    question: "Who can benefit from this platform?",
    answer: "Our platform is designed for GRC professionals, compliance officers, risk managers, and corporate executives who want to streamline their processes and stay updated with the latest regulations."
  },
  {
    question: "Are the training modules suitable for beginners?",
    answer: "Yes! We offer comprehensive training modules that start from the basics and progress to advanced scenarios, making it suitable for both beginners and experienced professionals."
  },
  {
    question: "How often are the regulations updated?",
    answer: "Our platform monitors global and local regulatory bodies continuously. Updates regarding GDPR, CCPA, ISO standards, and other regulations are reflected in our system in real-time."
  },
  {
    question: "Do you offer enterprise plans?",
    answer: "Absolutely. We provide custom enterprise solutions tailored to your organization's specific needs, including dedicated support and custom integrations."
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
          Everything you need to know about our platform and GRC processes.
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
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`w-full flex items-center justify-between p-6 text-left transition-colors ${isOpen ? 'bg-[#ffdc58]' : 'bg-white hover:bg-gray-50'}`}
              >
                <span className="font-black text-xl text-black uppercase pr-8">
                  {faq.question}
                </span>
                <div className={`shrink-0 w-10 h-10 border-2 border-black rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'bg-white rotate-180' : 'bg-[#2dd4bf]'}`}>
                  {isOpen ? <Minus className="w-6 h-6 text-black" /> : <Plus className="w-6 h-6 text-black" />}
                </div>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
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

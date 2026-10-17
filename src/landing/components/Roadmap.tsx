import { motion } from 'motion/react';
import { BookOpen, Shield, Target, Trophy } from 'lucide-react';
import { Link } from '../../lib/router';
import { CATALOG_SUMMARY } from '../../data/catalog';

const steps = [
  {
    title: "1. GRC Fundamentals",
    description: "Start with the concept trainings in the library: what governance, risk and compliance mean before any specific framework gets involved.",
    icon: <BookOpen className="w-8 h-8 text-black" />,
    color: "bg-[#2dd4bf]",
  },
  {
    title: "2. Risk Assessment",
    description: "Work through the risk-assessment simulations, where you build the register and score likelihood and impact yourself.",
    icon: <Shield className="w-8 h-8 text-black" />,
    color: "bg-[#ffdc58]",
  },
  {
    title: "3. Compliance Frameworks",
    description: "Practise the standards the catalog actually covers — GDPR, CCPA, ISO 27001, PCI DSS and the rest — each in its own scenario.",
    icon: <Target className="w-8 h-8 text-white" />,
    color: "bg-[#ff6b6b]",
  },
  {
    title: "4. Advanced Governance",
    description: "Finish with the executive scenarios and the certification-exam preparation trainings. They prepare you for an exam sat elsewhere; nothing on this site issues a certificate or records a result.",
    icon: <Trophy className="w-8 h-8 text-white" />,
    color: "bg-[#7c3aed]",
  }
];

export function Roadmap() {
  return (
    <section id="roadmap" className="flex flex-col gap-16 pt-16 pb-20 relative">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Your Learning Journey
        </h2>
        <p className="text-gray-800 font-bold text-xl bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          A suggested order to work through the library, from fundamentals to executive
          scenarios — {CATALOG_SUMMARY.trainingCount} trainings, none of which requires another
          first.
        </p>
      </div>

      <div className="max-w-4xl mx-auto w-full relative">
        {/* Connecting line */}
        <div className="absolute left-[39px] md:left-1/2 top-4 bottom-4 w-2 bg-black -translate-x-1/2 rounded-full hidden sm:block"></div>
        
        <div className="flex flex-col gap-12 px-4 sm:px-0">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex flex-col sm:flex-row items-center gap-8 sm:gap-12 ${isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className={`w-full sm:w-1/2 flex ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                  <div className={`w-full max-w-sm ${step.color} border-4 border-black p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all relative z-20`}>
                    <h3 className={`text-2xl font-black uppercase mb-3 ${step.color === 'bg-[#7c3aed]' || step.color === 'bg-[#ff6b6b]' ? 'text-white' : 'text-black'}`}>
                      {step.title}
                    </h3>
                    <p className={`font-medium text-lg leading-relaxed ${step.color === 'bg-[#7c3aed]' || step.color === 'bg-[#ff6b6b]' ? 'text-white/90' : 'text-black/80'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Node */}
                <div className="absolute sm:relative left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 flex-shrink-0 w-20 h-20 bg-white border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] items-center justify-center z-10 hidden sm:flex">
                  <div className={`w-12 h-12 rounded-full ${step.color} border-2 border-black flex items-center justify-center`}>
                     {step.icon}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="max-w-3xl mx-auto w-full px-4 text-center">
        <p className="text-black font-bold text-lg mb-6">
          Each step above is a real training in this library, and the progress you make is kept in your
          browser only. The certificate exams those trainings prepare you for are sat elsewhere — this
          site does not run them.
        </p>
        <Link
          to="/trainings"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-4 border-black bg-[#7c3aed] text-white font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          Open the training hub
        </Link>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { BookOpen, Shield, Target, Trophy } from 'lucide-react';

const steps = [
  {
    title: "1. GRC Fundamentals",
    description: "Understand the core concepts of Governance, Risk Management, and Compliance.",
    icon: <BookOpen className="w-8 h-8 text-black" />,
    color: "bg-[#2dd4bf]",
  },
  {
    title: "2. Risk Assessment",
    description: "Learn to identify, evaluate, and mitigate risks in a corporate environment.",
    icon: <Shield className="w-8 h-8 text-black" />,
    color: "bg-[#ffdc58]",
  },
  {
    title: "3. Compliance Frameworks",
    description: "Master global standards like GDPR, ISO, and CCPA through hands-on scenarios.",
    icon: <Target className="w-8 h-8 text-white" />,
    color: "bg-[#ff6b6b]",
  },
  {
    title: "4. Advanced Governance",
    description: "Lead enterprise-wide GRC strategies and become a certified professional.",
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
          From beginner to advanced, follow our structured roadmap to master GRC.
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
    </section>
  );
}

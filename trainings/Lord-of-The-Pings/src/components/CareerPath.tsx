import { Shield, Briefcase, Award, CheckCircle, Lock, ArrowRight } from 'lucide-react';
import * as motion from 'motion/react-client';

interface Props {
  completedModules: string[];
}

export default function CareerPath({ completedModules }: Props) {
  const isModuleCompleted = (id: string) => {
    return completedModules.includes(id);
  };

  const careers = [
    {
      role: 'Cloud Security Analyst',
      reqModule: 'midnight_leak',
      moduleName: 'M365 Security',
      icon: Shield,
      bgColor: 'bg-cyan-300'
    },
    {
      role: 'Compliance Officer',
      reqModule: 'iso_27001',
      moduleName: 'ISO 27001 Series',
      icon: Briefcase,
      bgColor: 'bg-purple-300'
    },
    {
      role: 'Security Architect',
      reqModule: 'nis2_gap',
      moduleName: 'NIS2 Gap Analysis',
      icon: Award,
      bgColor: 'bg-yellow-300'
    }
  ];

  return (
    <div className="bg-cyan-100 border-4 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_#000] overflow-hidden flex flex-col md:flex-row gap-5 justify-between relative font-comic">
      {careers.map((career, i) => {
        const completed = isModuleCompleted(career.reqModule);
        const Icon = career.icon;

        return (
          <div key={career.role} className="flex-1 flex flex-col relative">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className={`flex flex-col h-full border-3 border-black rounded-2xl p-5 transition-all z-10 ${
                completed 
                  ? `${career.bgColor} shadow-[4px_4px_0px_0px_#000]` 
                  : 'bg-slate-200 opacity-60 grayscale shadow-[2px_2px_0px_0px_#000]'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_#000] bg-white`}>
                  <Icon className="w-6 h-6 text-black" />
                </div>
                {completed ? (
                  <div className="bg-emerald-400 border-2 border-black p-1 rounded-lg shadow-[2px_2px_0px_0px_#000]">
                    <CheckCircle className="w-5 h-5 text-black" />
                  </div>
                ) : (
                  <div className="bg-slate-300 border-2 border-black p-1 rounded-lg">
                    <Lock className="w-4 h-4 text-black" />
                  </div>
                )}
              </div>
              
              <h3 className="font-black text-xl mb-1 text-black font-bangers uppercase tracking-wide">
                {career.role}
              </h3>
              
              <div className="mt-auto pt-3 flex items-center gap-2">
                <div className={`text-xs font-black uppercase font-bangers px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_#000] ${
                  completed ? 'bg-white text-black' : 'bg-slate-300 text-slate-700'
                }`}>
                  REQUIRES: {career.moduleName}
                </div>
              </div>
            </motion.div>
            
            {i < careers.length - 1 && (
              <div className="hidden md:flex absolute top-1/2 -right-5 -translate-y-1/2 z-20 w-8 justify-center">
                <ArrowRight className="w-7 h-7 text-black stroke-[3]" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

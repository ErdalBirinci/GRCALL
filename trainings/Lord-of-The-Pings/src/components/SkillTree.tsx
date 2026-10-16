import { CheckCircle, Lock, Globe, FileWarning, ShieldAlert } from 'lucide-react';
import * as motion from 'motion/react-client';

interface Props {
  unlockedModules: string[];
  completedModules: string[];
}

export default function SkillTree({ unlockedModules, completedModules }: Props) {
  const isModuleUnlocked = (id: string) => {
    if (id === 'm365') return true;
    if (id === 'iso27001') return unlockedModules.includes('iso_27001');
    if (id === 'nis2') return unlockedModules.includes('nis2_gap');
    return false;
  };

  const isModuleCompleted = (id: string) => {
    if (id === 'm365') return completedModules.includes('midnight_leak');
    if (id === 'iso27001') return completedModules.includes('iso_27001');
    if (id === 'nis2') return completedModules.includes('nis2_gap');
    return false;
  };

  const nodes = [
    { id: 'm365', label: 'M365 HERO', icon: Globe },
    { id: 'iso27001', label: 'ISO AUDITOR', icon: FileWarning },
    { id: 'nis2', label: 'NIS2 DEFENDER', icon: ShieldAlert },
  ];

  return (
    <div className="bg-yellow-200 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden flex items-center justify-center font-comic">
      <div className="flex items-center w-full justify-between">
        {nodes.map((node, i) => {
          const unlocked = isModuleUnlocked(node.id);
          const completed = isModuleCompleted(node.id);
          const Icon = node.icon;
          
          return (
            <div key={node.id} className={`flex items-center ${i < nodes.length - 1 ? 'w-full' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className={`relative flex flex-col items-center justify-center p-3 border-3 border-black rounded-2xl transition-all z-10 shrink-0 min-w-[75px] ${
                  completed 
                    ? 'bg-emerald-300 text-black shadow-[3px_3px_0px_0px_#000]' 
                    : unlocked 
                      ? 'bg-cyan-300 text-black shadow-[3px_3px_0px_0px_#000]' 
                      : 'bg-slate-200 text-slate-500 grayscale opacity-70 shadow-[2px_2px_0px_0px_#000]'
                }`}
              >
                {completed && (
                  <div className="absolute -top-2 -right-2 bg-yellow-300 border-2 border-black rounded-full p-0.5 shadow-[2px_2px_0px_0px_#000]">
                    <CheckCircle className="w-4 h-4 text-black fill-emerald-400" />
                  </div>
                )}
                {!unlocked && (
                  <div className="absolute -top-2 -right-2 bg-slate-100 rounded-full p-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                    <Lock className="w-3.5 h-3.5 text-black" />
                  </div>
                )}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-1 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000]`}>
                  <Icon className="w-5 h-5 text-black" />
                </div>
                <span className="text-[10px] font-black uppercase font-bangers tracking-wider text-black">{node.label}</span>
              </motion.div>
              
              {i < nodes.length - 1 && (
                <div className="flex-1 px-1 relative h-10 w-full flex items-center">
                  <div className={`h-2 w-full rounded-full border-2 border-black transition-all ${
                    isModuleUnlocked(nodes[i+1].id) ? 'bg-cyan-400 shadow-[1px_1px_0px_0px_#000]' : 'bg-slate-300'
                  }`}></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

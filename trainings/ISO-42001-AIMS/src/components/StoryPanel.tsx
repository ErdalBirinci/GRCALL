import React from 'react';
import { Panel } from '../types';
import { User, Briefcase, Bot, Flame, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { playSound } from '../utils/audio';

interface StoryPanelProps {
  panels: Panel[];
  onComplete: () => void;
}

const getCharacterInfo = (character: string) => {
  switch (character) {
    case 'Alex': return { icon: User, color: 'bg-cyan-400', name: 'Alex' };
    case 'CEO': return { icon: Briefcase, color: 'bg-yellow-400', name: 'CEO' };
    case 'ISO-Bot': return { icon: Bot, color: 'bg-green-400', name: 'ISO-Bot' };
    case 'Chaos': return { icon: Flame, color: 'bg-red-500', name: 'Chaos' };
    case 'Narrator': return { icon: BookOpen, color: 'bg-white', name: 'Narrator' };
    case 'DevLead': return { icon: User, color: 'bg-purple-400', name: 'Dev Lead' };
    case 'Legal': return { icon: Briefcase, color: 'bg-slate-300', name: 'Legal Counsel' };
    case 'Auditor': return { icon: User, color: 'bg-orange-400', name: 'Internal Auditor' };
    default: return { icon: User, color: 'bg-white', name: 'Unknown' };
  }
};

export const StoryPanel: React.FC<StoryPanelProps> = ({ panels, onComplete }) => {
  const [currentPanel, setCurrentPanel] = React.useState(0);

  const handleNext = () => {
    playSound('click');
    if (currentPanel < panels.length - 1) {
      setCurrentPanel(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 my-auto">
      {panels.slice(0, currentPanel + 1).map((panel, idx) => {
        const { icon: Icon, color, name } = getCharacterInfo(panel.character);
        
        return (
          <motion.div
            key={panel.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full border-4 border-black bg-white p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row gap-4 items-center relative"
          >
            <div className={`bg-black text-white text-[10px] font-bold uppercase px-2 py-1 absolute -top-3 -left-3 border-2 border-black transform ${idx % 2 === 0 ? '-rotate-3' : 'rotate-3'}`}>
              Log: {name}
            </div>

            <div className={`shrink-0 w-20 h-20 border-4 border-black flex items-center justify-center overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${color}`}>
              <Icon size={40} className="text-black" />
            </div>

            <div className="flex-1 w-full bg-gray-50 border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
              {panel.character === 'Narrator' && (
                <div className="absolute -top-3 left-2 bg-black text-white text-[8px] px-1 font-bold">INFO</div>
              )}
              <p className="font-bold text-sm md:text-base leading-tight italic text-black">
                "{panel.text}"
              </p>
            </div>
          </motion.div>
        );
      })}

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-end mt-4"
      >
        <button
          onClick={handleNext}
          className="bg-red-600 text-white font-black uppercase text-sm md:text-base px-8 py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer"
        >
          {currentPanel < panels.length - 1 ? 'NEXT DIALOGUE' : 'CONTINUE'}
        </button>
      </motion.div>
    </div>
  );
};

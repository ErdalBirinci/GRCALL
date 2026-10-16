import React from 'react';
import { Shield, Skull, BookOpen, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';
import { ComicPanelData } from '../types';
import { motion } from 'motion/react';

interface ComicPanelProps {
  data: ComicPanelData;
  index: number;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ data, index }) => {
  const getCharacterIcon = () => {
    switch (data.character) {
      case 'hero': return <Shield className="w-12 h-12 text-blue-600" />;
      case 'villain': return <Skull className="w-12 h-12 text-red-600" />;
      case 'boss': return <AlertTriangle className="w-12 h-12 text-yellow-500" />;
      case 'narrator': return <BookOpen className="w-10 h-10 text-gray-700" />;
      default: return null;
    }
  };

  const getPanelStyle = () => {
    switch (data.character) {
      case 'hero': return "border-blue-600 bg-blue-50";
      case 'villain': return "border-red-600 bg-red-50";
      case 'boss': return "border-yellow-500 bg-yellow-50";
      case 'narrator': return "border-gray-800 bg-white col-span-full";
      default: return "border-black bg-white";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.2 }}
      className={cn(
        "comic-panel p-6 flex flex-col md:flex-row items-center gap-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all",
        getPanelStyle()
      )}
    >
      {data.character !== 'narrator' && (
        <div className="flex-shrink-0 bg-white border-4 border-black p-4 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {getCharacterIcon()}
        </div>
      )}
      <div className={cn("flex-grow", data.character === 'narrator' && "text-center")}>
        {data.character === 'narrator' ? (
          <div className="bg-yellow-200 border-4 border-black p-4 text-xl font-bold uppercase italic">
            {data.text}
          </div>
        ) : (
          <div className="speech-bubble text-lg md:text-xl font-bold">
            "{data.text}"
          </div>
        )}
      </div>
    </motion.div>
  );
};

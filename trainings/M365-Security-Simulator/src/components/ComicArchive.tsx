import React, { useState } from 'react';
import { CourseData } from '../types';
import { ShieldCheck, Target, Lock, FileKey, ArrowLeft, BookOpen, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ComicArchiveProps {
  data: CourseData;
  progress: Record<string, boolean>;
  onBack: () => void;
}

export const ComicArchive: React.FC<ComicArchiveProps> = ({ data, progress, onBack }) => {
  const completedModules = data.modules.filter(m => progress[m.id]);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(completedModules.length > 0 ? completedModules[0].id : null);

  const getModuleIcon = (index: number) => {
    switch (index) {
      case 0: return <ShieldCheck size={24} />;
      case 1: return <Target size={24} />;
      case 2: return <Lock size={24} />;
      case 3: return <FileKey size={24} />;
      case 4: return <Award size={24} className="text-yellow-500" />;
      default: return <ShieldCheck size={24} />;
    }
  };

  const selectedModule = data.modules.find(m => m.id === selectedModuleId);
  // Only show story and conclusion panels for archive reading
  const readablePanels = selectedModule?.panels.filter(p => p.type === 'story' || p.type === 'conclusion') || [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-5xl mx-auto p-4 md:p-8 flex flex-col gap-6 h-screen overflow-hidden"
    >
      <header className="flex justify-between items-center bg-white border-[4px] border-black p-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="border-[3px] border-black bg-white px-3 py-2 hover:bg-gray-100 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="bg-[#F25022] border-[3px] border-black p-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-white font-black italic md:text-xl uppercase flex items-center gap-2">
            <BookOpen size={24} /> Comic Archive
          </div>
        </div>
      </header>

      {completedModules.length === 0 ? (
        <div className="bg-white border-[4px] border-black p-8 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] shrink-0">
          <h2 className="text-2xl font-black uppercase italic mb-2 text-gray-500">No Archives Unlocked</h2>
          <p className="font-bold">Complete at least one episode to unlock the comic archive.</p>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-6 h-full min-h-0">
          {/* Sidebar */}
          <div className="md:w-1/3 flex flex-col gap-3 overflow-y-auto shrink-0 pb-4">
            <h3 className="font-black uppercase text-sm border-b-4 border-black pb-1 mb-2">Unlocked Episodes</h3>
            {completedModules.map((mod) => {
              const originalIndex = data.modules.findIndex(m => m.id === mod.id);
              const isSelected = selectedModuleId === mod.id;
              
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`border-[4px] border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-left transition-all ${isSelected ? mod.color + ' text-white -translate-y-1' : 'bg-white hover:bg-gray-100'}`}
                >
                  <div className="flex items-center gap-3">
                    {getModuleIcon(originalIndex)}
                    <h2 className="text-lg font-black uppercase italic leading-tight">{mod.title}</h2>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Reading Area */}
          <div className="md:w-2/3 bg-white border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col min-h-0 bg-[radial-gradient(#ccc_1px,transparent_0)] bg-[length:12px_12px] bg-gray-50 relative">
            <div className="absolute -top-4 -left-4 bg-black text-white px-4 py-1 font-black skew-x-[-12deg] z-10 uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black text-sm">
              READING LOG
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 md:p-8 pt-12 flex flex-col gap-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedModuleId}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-8"
                >
                  {readablePanels.map((panel, idx) => (
                    <div key={panel.id} className="bg-white border-[3px] border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-2">
                      <div className="flex justify-between items-start mb-2 border-b-2 border-black pb-2">
                        <span className="font-black uppercase text-sm">{panel.character}</span>
                        <span className="font-black uppercase italic text-xs bg-gray-200 px-2 py-1">{panel.title}</span>
                      </div>
                      <p className="font-bold text-gray-800 leading-relaxed text-sm md:text-base">
                        "{panel.content}"
                      </p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

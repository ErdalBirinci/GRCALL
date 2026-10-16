import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Map, CheckCircle, Lock, PlayCircle } from 'lucide-react';
import { Chapter, EmployeeRole } from '../types';

interface StoryMapOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  storyData: Chapter[];
  currentChapterId: string;
  employeeRole: EmployeeRole | null;
  earnedBadges: string[];
}

export const StoryMapOverlay: React.FC<StoryMapOverlayProps> = ({ isOpen, onClose, storyData, currentChapterId, employeeRole, earnedBadges }) => {
  if (!isOpen) return null;

  // Group chapters by sequence or logic
  // For a linear/branching map, we can just iterate through storyData
  // If a chapter has no roles, it's main path. If it has roles, we can show them side by side.

  const mainPath: (Chapter | Chapter[])[] = [];
  
  let tempBranches: Chapter[] = [];

  storyData.forEach((chapter, index) => {
    if (chapter.roles && chapter.roles.length > 0) {
      tempBranches.push(chapter);
      // Look ahead to see if the next chapter is also a branch
      const nextChapter = storyData[index + 1];
      if (!nextChapter || !nextChapter.roles) {
        mainPath.push([...tempBranches]);
        tempBranches = [];
      }
    } else {
      mainPath.push(chapter);
    }
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#FFFBEB] comic-border-lg w-full max-w-4xl max-h-[90vh] flex flex-col relative"
          >
            <button
              onClick={onClose}
              className="absolute -top-4 -right-4 bg-red-500 text-white p-2 comic-border hover:bg-red-600 hover:scale-110 transition-all z-10"
            >
              <X size={24} />
            </button>

            <div className="bg-black text-white p-6 comic-border-b flex items-center gap-4">
              <Map size={32} className="text-[#FFF100]" />
              <h2 className="impact-text text-3xl md:text-4xl tracking-wider uppercase">Journey Map</h2>
              {employeeRole && (
                <div className="ml-auto bg-[#FF6600] text-black px-4 py-1 impact-text text-xl uppercase comic-border transform rotate-2">
                  Path: {employeeRole}
                </div>
              )}
            </div>

            <div className="p-6 overflow-y-auto flex-1 relative">
              <div className="absolute left-1/2 top-6 bottom-6 w-2 bg-black -translate-x-1/2 rounded z-0 hidden md:block"></div>
              
              <div className="flex flex-col gap-6 md:gap-12 relative z-10">
                {mainPath.map((item, index) => {
                  if (Array.isArray(item)) {
                    // Render branches
                    return (
                      <div key={`branch-${index}`} className="flex flex-col md:flex-row justify-center gap-4 w-full">
                        {item.map(branch => {
                          const isCurrent = branch.id === currentChapterId;
                          const isCompleted = earnedBadges.includes(branch.id) || (employeeRole && branch.roles?.includes(employeeRole) && storyData.findIndex(c => c.id === currentChapterId) > storyData.findIndex(c => c.id === branch.id));
                          const isLocked = !isCurrent && !isCompleted && (!employeeRole || !branch.roles?.includes(employeeRole));
                          const isActivePath = employeeRole && branch.roles?.includes(employeeRole);

                          return (
                            <ChapterNode 
                              key={branch.id} 
                              chapter={branch} 
                              isCurrent={isCurrent} 
                              isCompleted={isCompleted} 
                              isLocked={isLocked || !isActivePath} 
                              isBranch={true}
                            />
                          );
                        })}
                      </div>
                    );
                  } else {
                    // Render main node
                    const isCurrent = item.id === currentChapterId;
                    const chapterIndex = storyData.findIndex(c => c.id === item.id);
                    const currentIndex = storyData.findIndex(c => c.id === currentChapterId);
                    
                    const isCompleted = earnedBadges.includes(item.id) || chapterIndex < currentIndex;
                    const isLocked = chapterIndex > currentIndex && !isCurrent;

                    return (
                      <div key={item.id} className="flex justify-center w-full">
                        <ChapterNode 
                          chapter={item} 
                          isCurrent={isCurrent} 
                          isCompleted={isCompleted} 
                          isLocked={isLocked} 
                        />
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ChapterNode: React.FC<{ chapter: Chapter, isCurrent: boolean, isCompleted: boolean, isLocked: boolean, isBranch?: boolean }> = ({ chapter, isCurrent, isCompleted, isLocked, isBranch }) => {
  return (
    <div className={`relative comic-border p-4 bg-white w-full md:w-[400px] transition-all duration-300 ${isCurrent ? 'ring-4 ring-[#FF6600] scale-105 z-20 shadow-[8px_8px_0_0_#FF6600]' : isLocked ? 'opacity-60 grayscale' : 'shadow-[4px_4px_0_0_#000]'} ${isBranch ? 'border-dashed' : ''}`}>
      {isCurrent && (
        <div className="absolute -top-3 -right-3 bg-[#FF6600] text-white px-3 py-1 impact-text text-lg comic-border transform rotate-6 z-10">
          YOU ARE HERE
        </div>
      )}
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-full border-4 border-black flex items-center justify-center shrink-0 ${isCompleted ? 'bg-green-400' : isCurrent ? 'bg-[#FFF100]' : 'bg-gray-200'}`}>
          {isCompleted ? <CheckCircle size={24} className="text-black" /> : isCurrent ? <PlayCircle size={24} className="text-black" /> : <Lock size={24} className="text-black" />}
        </div>
        <div>
          <h4 className="impact-text text-xl mb-1 text-black leading-tight">{chapter.title}</h4>
          {chapter.roles && (
             <div className="mb-2">
               <span className="inline-block bg-gray-200 border-2 border-black px-2 py-0.5 text-xs font-bold uppercase">
                 Path: {chapter.roles.join(', ')}
               </span>
             </div>
          )}
          <p className="font-sans font-medium text-sm text-gray-700 leading-snug">{chapter.description}</p>
        </div>
      </div>
    </div>
  );
};

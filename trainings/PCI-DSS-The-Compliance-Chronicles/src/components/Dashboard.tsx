import React from 'react';
import { Chapter } from '../types';
import { ShieldAlert, CheckCircle2, Lock, Play, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../lib/gameUtils';

interface DashboardProps {
  chapters: Chapter[];
  completedChapters: number[];
  score: number;
  maxCombo: number;
  achievements: string[];
  onSelectChapter: (id: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ chapters, completedChapters, score, maxCombo, achievements, onSelectChapter }) => {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <header className="mb-12 text-center">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-block bg-yellow-400 comic-border p-6 transform -rotate-2"
        >
          <h1 className="font-bangers text-5xl md:text-7xl text-black tracking-wider uppercase drop-shadow-[2px_2px_0_#fff]">
            PCI-DSS Defense Shield
          </h1>
          <p className="text-2xl font-bold mt-2 font-bangers tracking-wide">
            Card Data Rescue Operation
          </p>
        </motion.div>
        
        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <div className="bg-blue-600 text-white comic-border px-8 py-4 text-3xl font-bangers flex items-center gap-4">
              <ShieldAlert className="w-10 h-10 text-yellow-400" />
              <span>Shield Score: {score}</span>
            </div>

            {maxCombo > 1 && (
              <div className="bg-red-500 text-white comic-border px-8 py-4 text-3xl font-bangers flex items-center gap-4 transform rotate-2">
                <span>MAX COMBO: x{maxCombo}</span>
              </div>
            )}

            {achievements.length > 0 && (
              <div className="bg-white text-black comic-border px-6 py-4 flex items-center gap-4">
                <Trophy className="w-8 h-8 text-yellow-500" />
                <div className="flex gap-2">
                  {ACHIEVEMENTS.map(a => (
                    <div 
                      key={a.id} 
                      className={cn(
                        "w-10 h-10 flex items-center justify-center rounded-full comic-border text-xl",
                        achievements.includes(a.id) ? "bg-yellow-300" : "bg-gray-200 opacity-30 grayscale"
                      )}
                      title={a.title + ': ' + a.description}
                    >
                      {a.icon}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="w-full max-w-2xl bg-gray-200 comic-border h-8 relative">
            <div 
              className="bg-green-500 h-full border-r-4 border-black transition-all duration-1000" 
              style={{ width: `${(completedChapters.length / chapters.length) * 100}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center font-bangers text-xl">
              MISSION PROGRESS: {completedChapters.length} / {chapters.length}
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {chapters.map((chapter, index) => {
          const isCompleted = completedChapters.includes(chapter.id);
          const isLocked = index > 0 && !completedChapters.includes(chapters[index - 1].id);
          
          const bgColors = ['bg-blue-100', 'bg-yellow-100', 'bg-red-100', 'bg-green-100', 'bg-purple-100', 'bg-orange-100'];
          const cardBg = isLocked ? "bg-gray-200" : bgColors[index % bgColors.length];

          return (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={!isLocked ? { scale: 1.05 } : {}}
              className={cn(
                "comic-panel comic-border p-6 flex flex-col h-full relative overflow-hidden",
                cardBg,
                isLocked ? "opacity-60 grayscale" : "cursor-pointer",
                isCompleted && "border-green-600 border-b-8"
              )}
              onClick={() => !isLocked && onSelectChapter(chapter.id)}
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="bg-black text-white font-bangers text-3xl px-3 py-1 comic-border transform -rotate-3">
                  REQ {chapter.requirementNumber}
                </div>
                {isCompleted ? (
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                ) : isLocked ? (
                  <Lock className="w-10 h-10 text-gray-500" />
                ) : (
                  <Play className="w-10 h-10 text-black animate-pulse" />
                )}
              </div>
              <h3 className="font-bangers text-3xl leading-none mb-3 relative z-10 bg-white inline-block p-1 border-2 border-black transform rotate-1">{chapter.title}</h3>
              <p className="text-gray-900 font-bold mb-6 flex-grow relative z-10 bg-white/80 p-2 border-2 border-black rounded">{chapter.shortDesc}</p>
              
              {!isLocked && !isCompleted && (
                <button className="comic-btn w-full mt-auto text-xl py-2 relative z-10 bg-yellow-400">
                  Start Mission!
                </button>
              )}
              {isCompleted && (
                <button className="bg-green-500 text-black comic-border w-full mt-auto font-bangers text-xl py-2 relative z-10">
                  MISSION ACCOMPLISHED
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { ShieldAlert, Trophy, Clock, RotateCcw, Award, BookOpen } from 'lucide-react';

interface NavbarProps {
  totalTimeSeconds: number;
  completedCount: number;
  totalModules: number;
  onReset: () => void;
  onOpenCertificate: () => void;
  onGoHome: () => void;
  onOpenGlossary: () => void;
  isCertified: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalTimeSeconds,
  completedCount,
  totalModules,
  onReset,
  onOpenCertificate,
  onGoHome,
  onOpenGlossary,
  isCertified,
}) => {
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs}s`;
  };

  const progressPct = Math.round((completedCount / totalModules) * 100);

  return (
    <header className="bg-white border-b-4 border-black sticky top-0 z-50 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-4">
        {/* Logo */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl transform group-hover:rotate-6 transition-transform">
            🛡️
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-black flex items-center gap-2">
              ISO 45001 <span className="bg-black text-amber-400 px-2 py-0.5 rounded text-xs">OH&S MASTER SIMULATOR</span>
            </h1>
            <p className="text-xs font-bold text-gray-600">Master Occupational Health & Safety</p>
          </div>
        </button>

        {/* Stats & Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Glossary button */}
          <button
            onClick={onOpenGlossary}
            className="flex items-center gap-1.5 bg-violet-100 hover:bg-violet-200 border-2 border-black px-3 py-1.5 rounded-xl font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
          >
            <BookOpen className="w-4 h-4 text-violet-700" />
            <span>Glossary</span>
          </button>

          {/* Time Spent */}
          <div className="flex items-center gap-1.5 bg-sky-100 border-2 border-black px-3 py-1.5 rounded-xl font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Clock className="w-4 h-4" />
            <span>{formatTime(totalTimeSeconds)}</span>
          </div>

          {/* Progress Pill */}
          <div className="flex items-center gap-2 bg-amber-100 border-2 border-black px-3 py-1.5 rounded-xl font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>{completedCount}/{totalModules} Modules ({progressPct}%)</span>
          </div>

          {/* Certificate Button if complete */}
          {completedCount === totalModules && (
            <button
              onClick={onOpenCertificate}
              className="flex items-center gap-1.5 bg-emerald-400 hover:bg-emerald-500 text-black border-2 border-black px-4 py-1.5 rounded-xl font-black text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] animate-pulse"
            >
              <Award className="w-4 h-4" /> OFFICIAL CERTIFICATE
            </button>
          )}

          {/* Reset button */}
          <button
            onClick={onReset}
            title="Reset Progress"
            className="p-2 bg-gray-100 hover:bg-gray-200 border-2 border-black rounded-xl text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

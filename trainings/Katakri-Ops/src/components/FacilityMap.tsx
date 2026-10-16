import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { Shield, Key, Network } from 'lucide-react';

interface FacilityMapProps {
  currentChapter?: string;
}

export function FacilityMap({ currentChapter }: FacilityMapProps) {
  let activeSector = 'NONE';
  if (currentChapter?.includes('Subdivision T')) activeSector = 'T';
  if (currentChapter?.includes('Subdivision F')) activeSector = 'F';
  if (currentChapter?.includes('Subdivision I')) activeSector = 'I';

  return (
    <div className="relative w-full aspect-square bg-[#f1f2f6] border-4 border-[#1a1a1a] p-4 flex flex-col gap-4 font-black uppercase overflow-hidden">
      {/* Grid background for blueprint feel */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.1]" style={{backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
      
      {/* Sector T: Management/Admin */}
      <div className={clsx(
        "flex-1 border-4 border-[#1a1a1a] flex items-center justify-center relative transition-all duration-500",
        activeSector === 'T' ? "bg-[#00a8ff] shadow-[inset_0px_0px_0px_4px_white]" : "bg-white opacity-60"
      )}>
        {activeSector === 'T' && (
           <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute right-4 text-white">
             <div className="w-4 h-4 rounded-full bg-white animate-ping" />
           </motion.div>
        )}
        <div className="flex flex-col items-center gap-2">
          <Shield className={clsx("w-8 h-8", activeSector === 'T' ? "text-white" : "text-[#1a1a1a]")} strokeWidth={3} />
          <span className={clsx("text-lg", activeSector === 'T' ? "text-white" : "text-[#1a1a1a]")}>Sector T</span>
          <span className={clsx("text-[10px]", activeSector === 'T' ? "text-white" : "text-gray-500")}>Admin & Personnel</span>
        </div>
      </div>

      <div className="flex flex-1 gap-4">
        {/* Sector F: Physical */}
        <div className={clsx(
          "flex-1 border-4 border-[#1a1a1a] flex items-center justify-center relative transition-all duration-500",
          activeSector === 'F' ? "bg-[#ff4757] shadow-[inset_0px_0px_0px_4px_white]" : "bg-white opacity-60"
        )}>
          {activeSector === 'F' && (
             <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-4 right-4 text-white">
               <div className="w-4 h-4 rounded-full bg-white animate-ping" />
             </motion.div>
          )}
          <div className="flex flex-col items-center gap-2">
            <Key className={clsx("w-8 h-8", activeSector === 'F' ? "text-white" : "text-[#1a1a1a]")} strokeWidth={3} />
            <span className={clsx("text-lg", activeSector === 'F' ? "text-white" : "text-[#1a1a1a]")}>Sector F</span>
            <span className={clsx("text-[10px]", activeSector === 'F' ? "text-white" : "text-gray-500")}>Physical Sec.</span>
          </div>
        </div>

        {/* Sector I: Information */}
        <div className={clsx(
          "flex-1 border-4 border-[#1a1a1a] flex items-center justify-center relative transition-all duration-500",
          activeSector === 'I' ? "bg-[#7bed9f] shadow-[inset_0px_0px_0px_4px_white]" : "bg-white opacity-60"
        )}>
          {activeSector === 'I' && (
             <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-4 left-4 text-[#1a1a1a]">
               <div className="w-4 h-4 rounded-full bg-[#1a1a1a] animate-ping" />
             </motion.div>
          )}
          <div className="flex flex-col items-center gap-2">
            <Network className={clsx("w-8 h-8", activeSector === 'I' ? "text-[#1a1a1a]" : "text-[#1a1a1a]")} strokeWidth={3} />
            <span className={clsx("text-lg", activeSector === 'I' ? "text-[#1a1a1a]" : "text-[#1a1a1a]")}>Sector I</span>
            <span className={clsx("text-[10px]", activeSector === 'I' ? "text-[#1a1a1a]" : "text-gray-500")}>Info Assurance</span>
          </div>
        </div>
      </div>
    </div>
  );
}

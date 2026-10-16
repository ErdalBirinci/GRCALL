import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Server, Wifi, Users, Search, AlertTriangle, Code } from 'lucide-react';
import { cisspDomains } from '../data/cisspData';
import { ComicButton } from './ComicButton';

const ICONS = [Shield, Lock, Server, Wifi, Users, Search, AlertTriangle, Code];

interface BadgeUnlockedOverlayProps {
  domainId: string | null;
  onClose: () => void;
}

export function BadgeUnlockedOverlay({ domainId, onClose }: BadgeUnlockedOverlayProps) {
  if (!domainId) return null;

  const domainIndex = cisspDomains.findIndex(d => d.id === domainId);
  if (domainIndex === -1) return null;
  
  const domain = cisspDomains[domainIndex];
  const Icon = ICONS[domainIndex];

  return (
    <AnimatePresence>
      <motion.div 
        key="badge-overlay-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
      >
        <motion.div 
          key="badge-overlay-content"
          initial={{ scale: 0.5, y: -200, rotate: -20 }}
          animate={{ scale: 1, y: 0, rotate: 0 }}
          exit={{ scale: 0.5, y: 500, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.6, duration: 1 }}
          className="bg-slate-800 border-8 border-yellow-400 p-12 rounded-[3rem] comic-shadow flex flex-col items-center max-w-lg w-full text-center relative"
        >
          <div className="absolute -top-8 bg-yellow-400 border-4 border-black px-6 py-2 rounded-xl font-bangers text-3xl rotate-2">
            BADGE UNLOCKED!
          </div>

          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-40 h-40 bg-yellow-400 border-8 border-black rounded-full flex items-center justify-center comic-shadow-sm mb-6 mt-4"
          >
            <Icon className="w-20 h-20 text-black fill-yellow-200 stroke-[2px]" />
          </motion.div>

          <h2 className="text-4xl font-bangers text-white mb-2">{domain.title}</h2>
          <p className="text-xl font-sans font-bold text-yellow-400 mb-8">Mastery Verified</p>

          <ComicButton onClick={onClose} variant="primary" className="w-full">
            ADD TO CABINET
          </ComicButton>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

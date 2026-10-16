import { useEffect, useState } from 'react';
import { Metrics } from '../types';
import { Newspaper } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MORALE_LOW = [
  "STAFF MUTINY RUMORS SWIRLING IN THE BREAKROOM!",
  "NURSES DEMAND BETTER POLICIES & COFFEE!",
  "DOCTORS THREATEN TO REVERT TO PAPER CHARTS!"
];

const BUDGET_LOW = [
  "CFO SPOTTED SWEATING OUTSIDE BOARDROOM!",
  "CAFETERIA DOWNGRADES COFFEE TO SAVE PENNIES!",
  "HOSPITAL CONSIDERING BAKE SALE FOR IT DEPT!"
];

const COMPLIANCE_LOW = [
  "OIG AUDIT VANS SPOTTED CIRCLING PARKING LOT!",
  "LOCAL NEWS INVESTIGATING LEAKS AT ST. JUDE!",
  "PATIENT FILES FOUND BLOWING IN THE WIND!"
];

const GENERAL = [
  "REMINDER: FLU SHOTS ARE MANDATORY FOR ALL STAFF.",
  "TODAY'S SPECIAL: MYSTERY MEATLOAF IN CAFETERIA.",
  "ST. JUDE NAMED 'ADEQUATE' BY MEDICAL MONTHLY.",
  "PLEASE DO NOT SHARE PASSWORDS WITH THE PLANTS."
];

export function NewsTicker({ metrics }: { metrics: Metrics }) {
  const [news, setNews] = useState(GENERAL[0]);

  useEffect(() => {
    let pool = [...GENERAL];
    if (metrics.morale < 30) pool = [...pool, ...MORALE_LOW, ...MORALE_LOW];
    if (metrics.budget < 30000) pool = [...pool, ...BUDGET_LOW, ...BUDGET_LOW];
    if (metrics.compliance < 30) pool = [...pool, ...COMPLIANCE_LOW, ...COMPLIANCE_LOW];

    const interval = setInterval(() => {
      const randomNews = pool[Math.floor(Math.random() * pool.length)];
      setNews(randomNews);
    }, 7000);

    return () => clearInterval(interval);
  }, [metrics]);

  return (
    <div className="bg-[#000000] text-white text-xs py-2 px-4 flex items-center gap-3 overflow-hidden border-b-3 border-black shrink-0 z-20 relative font-comic">
      <div className="flex items-center gap-1.5 bg-[#FF007A] text-white px-2.5 py-0.5 border-2 border-white rounded font-heading tracking-widest uppercase shrink-0 text-sm drop-shadow-[1px_1px_0px_#000]">
        <Newspaper className="w-4 h-4" />
        EXTRA! EXTRA!
      </div>
      <div className="w-1.5 h-1.5 rounded-full bg-[#00FF66] shrink-0 animate-ping"></div>
      <div className="flex-1 relative h-5 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={news}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 whitespace-nowrap truncate font-marker tracking-wide text-yellow-300 text-sm uppercase"
          >
            {news}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

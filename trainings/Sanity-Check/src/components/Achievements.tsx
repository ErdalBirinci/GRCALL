import React, { useState, useEffect, useRef } from "react";
import { useGame } from "../context/GameContext";
import { ACHIEVEMENTS, Achievement } from "../data/achievements";
import { Trophy, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Achievements() {
  const { state } = useGame();
  const [popups, setPopups] = useState<Achievement[]>([]);
  const prevUnlocked = useRef<string[]>(state.unlockedAchievements);

  useEffect(() => {
    const newUnlocked = state.unlockedAchievements.filter(
      (id) => !prevUnlocked.current.includes(id),
    );
    if (newUnlocked.length > 0) {
      const achievementsToShow = newUnlocked
        .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
        .filter(Boolean) as Achievement[];
      setPopups((prev) => [...prev, ...achievementsToShow]);
      prevUnlocked.current = state.unlockedAchievements;
    }
  }, [state.unlockedAchievements]);

  useEffect(() => {
    if (popups.length > 0) {
      const timer = setTimeout(() => {
        setPopups((prev) => prev.slice(1));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [popups]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {popups.map((achievement, index) => (
          <motion.div
            key={`${achievement.id}-${index}`}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-[#fef08a] border-[4px] border-black shadow-[6px_6px_0_0_#000] p-4 w-80 flex items-start gap-4 pointer-events-auto"
          >
            <div className="bg-white border-2 border-black p-2 shrink-0 shadow-[2px_2px_0_0_#000]">
              <Trophy className="w-6 h-6 text-black stroke-[2.5]" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-[Bangers] uppercase tracking-widest text-black mb-1 bg-white border-2 border-black px-1 inline-block">
                Achievement Unlocked
              </div>
              <h4 className="text-black font-[Bangers] text-xl tracking-wide uppercase">
                {achievement.name}
              </h4>
              <p className="font-sans font-bold text-black/80 text-sm mt-1 leading-relaxed">
                {achievement.description}
              </p>
            </div>
            <button
              onClick={() =>
                setPopups((prev) => prev.filter((p) => p.id !== achievement.id))
              }
              className="text-black hover:scale-110 transition-transform bg-white border-2 border-black p-1 shadow-[2px_2px_0_0_#000] active:translate-y-1 active:shadow-none"
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

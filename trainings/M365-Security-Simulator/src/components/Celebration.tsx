import React from 'react';
import { motion } from 'motion/react';
import { Star, Shield, Award } from 'lucide-react';

export const Celebration = () => {
  const particles = Array.from({ length: 24 });
  
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center overflow-hidden">
      {particles.map((_, i) => {
        const isStar = i % 3 === 0;
        const isShield = i % 3 === 1;
        const Icon = isStar ? Star : (isShield ? Shield : Award);
        
        const angle = (i * (360 / particles.length)) * (Math.PI / 180);
        const distance = 150 + Math.random() * 250;
        
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        const rotation = Math.random() * 360;
        
        const colors = ['text-yellow-400', 'text-[#00A4EF]', 'text-[#7FBA00]', 'text-[#F25022]', 'text-purple-500'];
        const color = colors[i % colors.length];

        return (
          <motion.div
            key={i}
            initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
            animate={{ 
              opacity: [1, 1, 0], 
              scale: [0, 1.5, 0.5], 
              x: x, 
              y: y, 
              rotate: rotation + 180 
            }}
            transition={{ 
              duration: 2.5, 
              ease: "easeOut",
              delay: Math.random() * 0.2
            }}
            className={`absolute drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] ${color}`}
          >
            <Icon size={Math.random() > 0.5 ? 32 : 48} fill="currentColor" stroke="black" strokeWidth={1.5} />
          </motion.div>
        );
      })}
    </div>
  );
};

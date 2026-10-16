import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ComicPanelProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ComicPanel({ children, delay = 0, className = "" }: ComicPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-6 relative ${className}`}
    >
      {children}
    </motion.div>
  );
}

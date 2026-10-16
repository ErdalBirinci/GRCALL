import { ReactNode } from "react";
import { motion } from "motion/react";

interface ComicPanelProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ComicPanel({ children, className = "", delay = 0 }: ComicPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, rotate: (Math.random() - 0.5) * 2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={`border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-4 relative ${className}`}
    >
      {children}
    </motion.div>
  );
}

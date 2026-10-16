import { motion } from "motion/react";

interface ProgressBarProps {
  label: string;
  value: number; // 0 to 100
  colorClass: string;
}

export function ProgressBar({ label, value, colorClass }: ProgressBarProps) {
  return (
    <div className="w-full mb-4">
      <div className="flex justify-between font-bangers text-lg uppercase tracking-wide mb-1">
        <span>{label}</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div className="w-full h-6 border-4 border-black bg-white overflow-hidden relative">
        <motion.div
          className={`h-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 50 }}
        />
      </div>
    </div>
  );
}

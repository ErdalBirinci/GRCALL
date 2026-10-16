import React from 'react';
import { motion } from 'framer-motion';

interface ComplianceMeterProps {
  score: number; // 0 to 100
}

export const ComplianceMeter: React.FC<ComplianceMeterProps> = ({ score }) => {
  const normalizedScore = Math.max(0, Math.min(100, score));
  
  let statusColor = 'bg-red-500';
  let statusText = 'CRITICAL RISK';

  if (normalizedScore >= 80) {
    statusColor = 'bg-green-500';
    statusText = 'SECURE';
  } else if (normalizedScore >= 40) {
    statusColor = 'bg-yellow-500';
    statusText = 'AT RISK';
  }

  return (
    <div className="hidden lg:flex flex-col bg-white border-4 border-black p-1 min-w-[200px]">
      <div className="flex justify-between w-full items-center mb-1 px-1">
        <span className="impact-text text-xs tracking-widest uppercase">Compliance Level</span>
        <span className={`impact-text text-[10px] px-1 text-white ${statusColor} border-2 border-black`}>
          {statusText}
        </span>
      </div>
      <div className="w-full h-4 bg-gray-100 border-2 border-black relative overflow-hidden">
        <motion.div 
          className={`absolute top-0 left-0 h-full ${statusColor} border-r-2 border-black`}
          initial={{ width: `${normalizedScore}%` }}
          animate={{ width: `${normalizedScore}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
      </div>
    </div>
  );
};

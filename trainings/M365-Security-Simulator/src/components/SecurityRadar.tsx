import React from 'react';
import { motion } from 'motion/react';
import { Radar } from 'lucide-react';
import { CourseData } from '../types';

interface SecurityRadarProps {
  data: CourseData;
  progress: Record<string, boolean>;
}

export const SecurityRadar: React.FC<SecurityRadarProps> = ({ data, progress }) => {
  // A domain is at risk if the corresponding module is not completed.
  const domains = data.modules.map(mod => ({
    id: mod.id,
    title: mod.title.split(': ')[1] || mod.title,
    atRisk: !progress[mod.id]
  }));

  return (
    <div className="bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] w-full">
      <div className="flex items-center gap-2 border-b-2 border-black pb-2 mb-4">
        <div className="bg-black text-white p-1">
          <Radar size={20} />
        </div>
        <h2 className="font-black uppercase italic">Security Radar</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {domains.map((domain, index) => (
          <div key={domain.id} className="flex flex-col items-center">
            <div className="relative w-16 h-16 mb-2">
              <div className={`absolute inset-0 rounded-full border-[3px] border-black ${domain.atRisk ? 'bg-red-500' : 'bg-green-500'}`}></div>
              {domain.atRisk && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-red-500 opacity-50"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2
                  }}
                />
              )}
              {/* Inner ring */}
              <div className={`absolute inset-2 rounded-full border-[2px] border-black ${domain.atRisk ? 'bg-red-400' : 'bg-green-400'}`}></div>
              {/* Center dot */}
              <div className="absolute inset-[1.125rem] rounded-full bg-black"></div>
            </div>
            <div className="text-center font-black uppercase text-[10px] leading-tight w-full h-8">
              {domain.title}
            </div>
            <div className={`text-[9px] font-bold uppercase mt-1 px-2 py-0.5 border-2 border-black ${domain.atRisk ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
              {domain.atRisk ? 'AT RISK' : 'SECURE'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

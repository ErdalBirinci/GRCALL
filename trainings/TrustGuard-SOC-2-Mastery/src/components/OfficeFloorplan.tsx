import React from 'react';
import { cn } from '../lib/utils';
import { Server, Users, Code, Shield, FileText, Briefcase } from 'lucide-react';

interface OfficeFloorplanProps {
  currentScenarioIdx: number;
}

const ZONES = [
  { id: 'exec', name: 'Executive Suite', icon: Briefcase, maxIdx: 3, chapters: 'Ch 1-2' },
  { id: 'ops', name: 'Operations', icon: Users, maxIdx: 4, chapters: 'Ch 3' },
  { id: 'server', name: 'Server Room', icon: Server, maxIdx: 9, chapters: 'Ch 4-5' },
  { id: 'dev', name: 'Dev Lab', icon: Code, maxIdx: 10, chapters: 'Ch 6' },
  { id: 'legal', name: 'Legal & Privacy', icon: Shield, maxIdx: 11, chapters: 'Ch 7' },
  { id: 'vault', name: 'Data Vault', icon: Server, maxIdx: 16, chapters: 'Ch 8-9' },
  { id: 'audit', name: 'Audit War Room', icon: FileText, maxIdx: 24, chapters: 'Ch 10-13' }
];

export function OfficeFloorplan({ currentScenarioIdx }: OfficeFloorplanProps) {
  return (
    <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col mt-4">
      <div className="flex items-center justify-between mb-4 border-b-4 border-black pb-2">
        <h3 className="font-black text-lg uppercase flex items-center gap-2">
          <Briefcase size={20} />
          Office Floorplan
        </h3>
        <span className="text-xs font-bold uppercase bg-black text-white px-2 py-1">Security Zones</span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ZONES.map((zone, i) => {
          // Determine status
          // A zone is 'completed' if currentScenarioIdx > zone.maxIdx
          // A zone is 'active' if currentScenarioIdx <= zone.maxIdx and (it's the first zone OR currentScenarioIdx > previous zone maxIdx)
          const prevMax = i > 0 ? ZONES[i - 1].maxIdx : -1;
          const isCompleted = currentScenarioIdx > zone.maxIdx;
          const isActive = currentScenarioIdx <= zone.maxIdx && currentScenarioIdx > prevMax;
          const isLocked = currentScenarioIdx <= prevMax;

          const Icon = zone.icon;

          return (
            <div 
              key={zone.id} 
              className={cn(
                "border-4 border-black p-3 relative flex flex-col items-center justify-center text-center transition-all",
                isActive ? "bg-[#FFD600] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] scale-105 z-10 animate-pulse" : "",
                isCompleted ? "bg-[#6DFF8A]" : "",
                isLocked ? "bg-gray-200 opacity-50" : ""
              )}
            >
              <Icon size={24} className={cn("mb-2", isLocked ? "text-gray-500" : "text-black")} />
              <span className="font-black text-xs uppercase leading-tight">{zone.name}</span>
              <span className="text-[10px] font-bold mt-1 bg-white border-2 border-black px-1">{zone.chapters}</span>
              
              {isActive && (
                <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-red-500 border-2 border-black animate-ping" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

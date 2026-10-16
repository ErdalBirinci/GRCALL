import React from 'react';
import { Users, UserCircle, Shield, AlertTriangle, Monitor } from 'lucide-react';

const DOSSIERS = [
  {
    id: 'captain',
    name: 'Captain Security',
    role: 'Lead Security Agent',
    description: 'A hardened veteran of the cyber-wars. Captain Security believes in Zero Trust and multi-factor authentication above all else.',
    stats: { intelligence: 90, defense: 100, offense: 60 },
    unlockCondition: 'm1',
    icon: <Shield size={32} className="text-[#00A4EF]" />
  },
  {
    id: 'sam',
    name: 'SysAdmin Sam',
    role: 'Infrastructure Architect',
    description: 'The backbone of the organization. Sam knows every server, every cable, and every legacy system that needs retiring.',
    stats: { intelligence: 95, defense: 80, offense: 40 },
    unlockCondition: 'm2',
    icon: <Monitor size={32} className="text-[#7FBA00]" />
  },
  {
    id: 'hacker',
    name: 'The Hacker',
    role: 'Unknown Threat Actor',
    description: 'A shadowy figure who constantly probes the perimeter for weaknesses. Their motives are unknown, but their methods are sophisticated.',
    stats: { intelligence: 100, defense: 40, offense: 100 },
    unlockCondition: 'm4',
    icon: <AlertTriangle size={32} className="text-[#F25022]" />
  }
];

export const AgentDossiers: React.FC<{ progress: Record<string, boolean> }> = ({ progress }) => {
  return (
    <section className="mt-2 bg-white border-[4px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex justify-between items-center border-b-2 border-black pb-2 mb-4">
        <h2 className="font-black uppercase italic flex items-center gap-2">
          <Users size={20} className="text-[#F25022]" /> Agent Dossiers
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DOSSIERS.map(dossier => {
          let isUnlocked = false;
          if (dossier.unlockCondition === 'm1') isUnlocked = true;
          if (dossier.unlockCondition === 'm2') isUnlocked = !!progress['module-1'];
          if (dossier.unlockCondition === 'm4') isUnlocked = !!progress['module-4'];
          
          return (
            <div key={dossier.id} className={`border-[3px] border-black p-4 flex flex-col transition-all ${isUnlocked ? 'bg-[#F25022]/10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1' : 'bg-gray-100 opacity-60 grayscale'}`}>
              <div className="flex items-center gap-3 mb-3 pb-2 border-b-2 border-black">
                <div className={`p-2 border-[2px] border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                  {isUnlocked ? dossier.icon : <UserCircle size={32} className="text-gray-500" />}
                </div>
                <div>
                  <h3 className="font-black uppercase tracking-wider text-base md:text-lg leading-tight">
                    {isUnlocked ? dossier.name : 'Classified'}
                  </h3>
                  <div className="text-xs font-bold text-gray-600 uppercase">
                    {isUnlocked ? dossier.role : 'Unknown Role'}
                  </div>
                </div>
              </div>
              
              {isUnlocked ? (
                <div className="flex flex-col gap-3 h-full">
                  <p className="text-sm font-medium italic">"{dossier.description}"</p>
                  <div className="mt-auto border-t-2 border-black pt-3 flex flex-col gap-2">
                    <div>
                      <div className="text-[10px] font-black uppercase flex justify-between mb-1"><span>INT</span> <span>{dossier.stats.intelligence}</span></div>
                      <div className="w-full bg-white h-2 border-2 border-black"><div className="bg-[#00A4EF] h-full border-r-2 border-black" style={{ width: `${dossier.stats.intelligence}%` }}></div></div>
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase flex justify-between mb-1"><span>DEF</span> <span>{dossier.stats.defense}</span></div>
                      <div className="w-full bg-white h-2 border-2 border-black"><div className="bg-[#7FBA00] h-full border-r-2 border-black" style={{ width: `${dossier.stats.defense}%` }}></div></div>
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase flex justify-between mb-1"><span>OFF</span> <span>{dossier.stats.offense}</span></div>
                      <div className="w-full bg-white h-2 border-2 border-black"><div className="bg-[#F25022] h-full border-r-2 border-black" style={{ width: `${dossier.stats.offense}%` }}></div></div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-2 text-sm font-bold text-gray-500 h-full flex items-center justify-center text-center">
                  Continue your operations to unlock this dossier.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

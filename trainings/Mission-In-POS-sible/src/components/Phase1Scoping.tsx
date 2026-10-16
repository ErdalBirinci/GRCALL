import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Server, Wifi, Database, Laptop, Lock, Users, Briefcase, Mail, Activity, Globe } from 'lucide-react';
import { useToast } from '../lib/ToastContext';
import { SAQType, filterRequirements } from '../lib/pciDb';

type Zone = 'unassigned' | 'cde' | 'connected' | 'outofscope';

interface Asset {
  id: string;
  name: string;
  correctZone: Zone;
  icon: React.ReactNode;
}

const ASSETS: Asset[] = [
  { id: 'a1', name: 'Payment Gateway', correctZone: 'cde', icon: <Server size={16} /> },
  { id: 'a2', name: 'PAN Database', correctZone: 'cde', icon: <Database size={16} /> },
  { id: 'a3', name: 'POS Terminal', correctZone: 'cde', icon: <Briefcase size={16} /> },
  { id: 'a4', name: 'Hardware Security Module', correctZone: 'cde', icon: <Lock size={16} /> },
  { id: 'a5', name: 'Tokenization Server', correctZone: 'cde', icon: <ShieldCheck size={16} /> },
  { id: 'a6', name: 'Admin Workstation', correctZone: 'connected', icon: <Laptop size={16} /> },
  { id: 'a7', name: 'MFA Server', correctZone: 'connected', icon: <Lock size={16} /> },
  { id: 'a8', name: 'SIEM (Log Server)', correctZone: 'connected', icon: <Activity size={16} /> },
  { id: 'a9', name: 'Patch Server', correctZone: 'connected', icon: <Server size={16} /> },
  { id: 'a10', name: 'Jump Server', correctZone: 'connected', icon: <Server size={16} /> },
  { id: 'a11', name: 'Corporate Email', correctZone: 'outofscope', icon: <Mail size={16} /> },
  { id: 'a12', name: 'Guest Wi-Fi', correctZone: 'outofscope', icon: <Wifi size={16} /> },
  { id: 'a13', name: 'Marketing Site', correctZone: 'outofscope', icon: <Globe size={16} /> },
  { id: 'a14', name: 'HR Database', correctZone: 'outofscope', icon: <Users size={16} /> },
  { id: 'a15', name: 'Dev Sandbox', correctZone: 'outofscope', icon: <Laptop size={16} /> },
];

export function Phase1Scoping({ saqType, onComplete }: { saqType: SAQType, onComplete: (score: number) => void }) {
  const [placements, setPlacements] = useState<Record<string, Zone>>({});
  const [wrongAttempt, setWrongAttempt] = useState<string | null>(null);
  const [recentlyPlaced, setRecentlyPlaced] = useState<string | null>(null);
  const { addToast } = useToast();

  const activeAssets = React.useMemo(() => filterRequirements(saqType, ASSETS, 'assets'), [saqType]);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, zone: Zone) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (!id) return;

    const asset = activeAssets.find(a => a.id === id);
    if (asset?.correctZone === zone) {
       setPlacements(prev => ({ ...prev, [id]: zone }));
       setRecentlyPlaced(id);
       addToast(`${asset.name} correctly scoped to ${zone.toUpperCase()}`);
       setTimeout(() => setRecentlyPlaced(null), 400); 
    } else {
       setWrongAttempt(id);
       setTimeout(() => setWrongAttempt(null), 500);
    }
  };

  const unassignedAssets = ASSETS.filter(a => placements[a.id] === undefined || placements[a.id] === 'unassigned');
  const cdeAssets = ASSETS.filter(a => placements[a.id] === 'cde');
  const connectedAssets = ASSETS.filter(a => placements[a.id] === 'connected');
  const outOfScopeAssets = ASSETS.filter(a => placements[a.id] === 'outofscope');

  const isComplete = Object.keys(placements).length === ASSETS.length;

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-6 relative">
      {/* Sidebar for Draggable Assets */}
      <div className="w-full md:w-64 bg-white border-4 border-black rounded-2xl p-4 flex flex-col h-full overflow-hidden shadow-[8px_8px_0px_0px_#000]">
        <h3 className="text-xl font-bold text-black uppercase tracking-widest border-b-4 border-black pb-2 mb-3 text-left">IT Assets</h3>
        <p className="text-sm font-bold text-slate-600 mb-4 text-left leading-relaxed">Drag assets into the correct zones. Minimize scope!</p>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar pb-4">
          <AnimatePresence>
            {unassignedAssets.map(asset => (
              <motion.div
                key={asset.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  x: wrongAttempt === asset.id ? [-5, 5, -5, 5, 0] : 0 
                }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                draggable
                onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, asset.id)}
                className={`p-3 bg-white border-4 ${wrongAttempt === asset.id ? 'border-rose-500 bg-rose-200' : 'border-black'} rounded-xl shadow-[4px_4px_0px_0px_#000] flex items-center gap-3 cursor-grab hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000] transition-all active:cursor-grabbing group`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white border-2 border-black ${wrongAttempt === asset.id ? 'bg-rose-500' : 'bg-slate-800 group-hover:bg-cyan-400 group-hover:text-black'} transition-colors`}>
                  {asset.icon}
                </div>
                <span className="text-sm font-bold text-black leading-tight text-left">{asset.name}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {unassignedAssets.length === 0 && (
            <div className="text-lg font-black text-green-500 flex flex-col items-center gap-2 mt-8 uppercase">
              <ShieldCheck size={48} />
              All Assets Scoped!
            </div>
          )}
        </div>
      </div>

      {/* Main Canvas Zones */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Out of Scope Zone */}
        <div 
          className="flex-1 bg-green-200 border-4 border-black border-dashed rounded-3xl p-6 flex flex-col transition-colors hover:bg-green-300 shadow-[8px_8px_0px_0px_#000]"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'outofscope')}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-4 h-4 rounded-full bg-green-500 border-2 border-black"></span>
            <h4 className="text-2xl font-black text-black uppercase">Out of Scope (Green Zone)</h4>
          </div>
          <div className="flex-1 flex flex-wrap gap-3 items-start content-start">
            <AnimatePresence>
              {outOfScopeAssets.map(asset => (
                <PlacedAsset key={asset.id} asset={asset} justPlaced={recentlyPlaced === asset.id} color="emerald" />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Connected Systems Zone */}
        <div className="flex flex-col lg:flex-row gap-6 flex-1">
            <div 
            className="flex-1 bg-yellow-200 border-4 border-black border-dashed rounded-3xl p-6 flex flex-col transition-colors hover:bg-yellow-300 shadow-[8px_8px_0px_0px_#000]"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'connected')}
            >
            <div className="flex items-center gap-3 mb-4">
                <span className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-black"></span>
                <h4 className="text-2xl font-black text-black uppercase">Connected Systems</h4>
            </div>
            <div className="flex-1 flex flex-wrap gap-3 items-start content-start">
                <AnimatePresence>
                {connectedAssets.map(asset => (
                    <PlacedAsset key={asset.id} asset={asset} justPlaced={recentlyPlaced === asset.id} color="amber" />
                ))}
                </AnimatePresence>
            </div>
            </div>

            {/* CDE Zone */}
            <div 
            className="flex-1 bg-rose-200 border-4 border-black border-dashed rounded-3xl p-6 flex flex-col transition-colors hover:bg-rose-300 shadow-[8px_8px_0px_0px_#000]"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'cde')}
            >
            <div className="flex items-center gap-3 mb-4">
                <span className="w-4 h-4 rounded-full bg-rose-500 border-2 border-black"></span>
                <h4 className="text-2xl font-black text-black uppercase">CDE (Red Zone)</h4>
            </div>
            <div className="flex-1 flex flex-wrap gap-3 items-start content-start">
                <AnimatePresence>
                {cdeAssets.map(asset => (
                    <PlacedAsset key={asset.id} asset={asset} justPlaced={recentlyPlaced === asset.id} color="rose" />
                ))}
                </AnimatePresence>
            </div>
            </div>
        </div>
      </div>
      
      {isComplete && (
        <motion.div 
          initial={{ opacity: 0, y: 20, x: "-50%", rotate: -2 }}
          animate={{ opacity: 1, y: 0, x: "-50%", rotate: -2 }}
          className="absolute bottom-10 left-1/2 bg-white text-black px-8 py-6 rounded-2xl shadow-[8px_8px_0px_0px_#000] flex items-center gap-6 z-50 border-4 border-black"
        >
          <div className="text-left">
            <h4 className="font-black text-3xl uppercase">Phase 1 Complete!</h4>
            <p className="text-lg font-bold text-slate-600">Excellent scoping, Agent.</p>
          </div>
          <button 
            onClick={() => onComplete(20)} 
            className="px-6 py-3 bg-cyan-400 text-black border-4 border-black rounded-xl font-bold shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all whitespace-nowrap uppercase text-xl"
          >
            Complete Phase
          </button>
        </motion.div>
      )}
    </div>
  );
}

function PlacedAsset({ asset, justPlaced, color }: { key?: React.Key, asset: Asset, justPlaced: boolean, color: 'emerald' | 'amber' | 'rose' }) {
  const colorMap = {
    emerald: 'bg-green-400 text-black border-black',
    amber: 'bg-yellow-400 text-black border-black',
    rose: 'bg-rose-500 text-white border-black'
  };
  
  return (
    <motion.div
      layout
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ 
        scale: justPlaced ? [1, 1.1, 1] : 1, 
        opacity: 1 
      }}
      transition={{ duration: 0.3 }}
      className={`px-3 py-2 rounded-xl border-4 font-bold shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 ${colorMap[color]}`}
    >
      <span className="opacity-90">{asset.icon}</span>
      {asset.name}
    </motion.div>
  );
}

import { useEffect, useState } from 'react';
import * as motion from 'motion/react-client';

const FIXED_NODES = [
  { id: 0, x: 15, y: 20 },
  { id: 1, x: 35, y: 15 },
  { id: 2, x: 60, y: 25 },
  { id: 3, x: 85, y: 30 },
  { id: 4, x: 20, y: 50 },
  { id: 5, x: 45, y: 45 },
  { id: 6, x: 70, y: 55 },
  { id: 7, x: 88, y: 65 },
  { id: 8, x: 15, y: 80 },
  { id: 9, x: 40, y: 75 },
  { id: 10, x: 65, y: 80 },
  { id: 11, x: 80, y: 85 },
];

export default function ThreatMap() {
  const [nodes] = useState(FIXED_NODES);
  const [attacks, setAttacks] = useState<{ id: number; from: number; to: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const from = Math.floor(Math.random() * nodes.length);
      let to = Math.floor(Math.random() * nodes.length);
      while (to === from) to = Math.floor(Math.random() * nodes.length);

      const attack = { id: Date.now(), from, to };
      setAttacks((prev) => [...prev.slice(-4), attack]);
    }, 2500);

    return () => clearInterval(interval);
  }, [nodes.length]);

  return (
    <div className="relative w-full h-[250px] bg-slate-950 rounded-2xl overflow-hidden border-4 border-black shadow-[5px_5px_0px_0px_#000] font-comic">
      <div className="absolute inset-0 opacity-20" style={{ 
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,0,0.8) 1px, transparent 0)', 
        backgroundSize: '20px 20px' 
      }}></div>
      
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {attacks.map(attack => {
          const fromNode = nodes[attack.from];
          const toNode = nodes[attack.to];
          if (!fromNode || !toNode) return null;

          return (
            <motion.line
              key={attack.id}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="#ef4444"
              strokeWidth="4"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          );
        })}
      </svg>

      {nodes.map(node => (
        <div 
          key={node.id}
          className="absolute w-3 h-3 rounded-full bg-yellow-400 border-2 border-black shadow-[2px_2px_0px_0px_#000]"
          style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          <motion.div 
            className="absolute inset-0 rounded-full bg-red-500 border border-black"
            animate={{ scale: [1, 2.5, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </div>
      ))}

      <div className="absolute bottom-3 left-3 flex flex-col pointer-events-none bg-yellow-300 border-2 border-black p-2 rounded-xl shadow-[2px_2px_0px_0px_#000]">
        <span className="text-xs uppercase font-black font-bangers tracking-wider text-black">BATTLE THREAT SURFACE</span>
        <span className="text-black text-[10px] font-black uppercase font-comic">GLOBAL DEFENSE GRID ONLINE</span>
      </div>
    </div>
  );
}

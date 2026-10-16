import { Activity, ShieldAlert, Clock } from 'lucide-react';

interface TopDashboardProps {
  continuityScore: number;
  infectionRate: number;
  elapsedMinutes: number; // In-simulation minutes
}

export function TopDashboard({ continuityScore, infectionRate, elapsedMinutes }: TopDashboardProps) {
  const remainingMinutes = 2880 - elapsedMinutes; // 48 hours total
  const hours = Math.floor(remainingMinutes / 60);
  const minutes = Math.floor(remainingMinutes % 60);
  const seconds = Math.floor((remainingMinutes * 60) % 60);
  
  const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <header className="h-24 comic-panel-header px-8 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-black tracking-widest uppercase">Incident Node Defender</span>
          <h1 className="text-3xl font-['Bangers'] tracking-wide text-white" style={{WebkitTextStroke: '1px black', textShadow: '2px 2px 0 #000'}}>Simulation Alpha-01</h1>
        </div>
        <div className="h-10 w-1 bg-black mx-2"></div>
        <div className="flex gap-8">
          <div className="flex flex-col comic-panel px-4 py-1">
            <span className="text-xs uppercase font-bold text-black tracking-wider">Business Continuity</span>
            <span className="text-2xl font-bold font-['Bangers'] text-blue-600">
              {continuityScore.toFixed(1)}<span className="text-xl">%</span>
            </span>
          </div>
          <div className="flex flex-col comic-panel px-4 py-1">
            <span className="text-xs uppercase font-bold text-black tracking-wider">Infection Rate</span>
            <span className="text-2xl font-bold font-['Bangers'] text-red-600">
              {infectionRate.toFixed(1)}<span className="text-xl">%</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="comic-panel bg-white px-4 py-2 flex flex-col items-end">
          <span className="text-xs uppercase font-bold text-black">Crisis Remaining</span>
          <span className="text-2xl font-['Bangers'] text-black">{timeString}</span>
        </div>
        <div className="flex items-center gap-2 comic-panel px-3 py-2 bg-yellow-300">
          <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-black animate-pulse"></div>
          <span className="text-sm font-bold text-black uppercase font-['Bangers'] tracking-wider">Active</span>
        </div>
      </div>
    </header>
  );
}

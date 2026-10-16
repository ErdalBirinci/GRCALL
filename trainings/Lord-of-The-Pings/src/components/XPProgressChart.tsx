import { useMemo } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface Props {
  currentXP: number;
}

export default function XPProgressChart({ currentXP }: Props) {
  const data = useMemo(() => {
    const history = [];
    let xp = currentXP;
    
    for (let i = 0; i <= 6; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      history.push({
        date: dayName,
        xp: Math.max(0, xp),
      });
      
      const drop = Math.floor(Math.random() * 150) + 50;
      xp -= drop;
    }
    
    return history.reverse();
  }, [currentXP]);

  const sortedData = data;

  return (
    <div className="bg-purple-100 border-4 border-black rounded-2xl p-6 shadow-[5px_5px_0px_0px_#000] flex flex-col h-full relative overflow-hidden font-comic">
      <div className="flex items-center justify-between mb-4 shrink-0 relative z-10">
        <div>
          <h3 className="text-sm font-black text-black uppercase font-bangers tracking-wider flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-black" />
            XP ACCUMULATION TREND
          </h3>
          <p className="text-xs font-bold text-slate-800">7-DAY HERO GAINS</p>
        </div>
        <div className="bg-yellow-300 text-black px-3 py-1 rounded-lg text-xs font-black font-bangers border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0_0_#000]">
          +{currentXP - sortedData[0].xp} XP
        </div>
      </div>
      
      <div className="flex-1 w-full relative z-10 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sortedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#facc15" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 12, fill: '#000000', fontWeight: 900}} 
                dy={10}
            />
            <YAxis 
                hide 
                domain={['dataMin - 100', 'dataMax + 100']}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: '3px solid #000', boxShadow: '4px 4px 0px 0px #000', backgroundColor: '#fde047' }}
              itemStyle={{ color: '#000000', fontWeight: 900 }}
              labelStyle={{ color: '#000000', fontWeight: 900, fontSize: '12px', marginBottom: '4px' }}
              cursor={{ stroke: '#000000', strokeWidth: 2 }}
            />
            <Area 
              type="monotone" 
              dataKey="xp" 
              name="Total XP"
              stroke="#000000" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorXp)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

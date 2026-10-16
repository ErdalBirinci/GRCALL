import React from 'react';
import { GameState } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3 } from 'lucide-react';

interface SensitivityTornadoProps {
  gameState: GameState;
}

export const SensitivityTornado: React.FC<SensitivityTornadoProps> = ({ gameState }) => {
  const tornadoData = [
    { parameter: 'Loss Magnitude (PLM Max)', impactScore: 88, description: 'Drives 58% of overall model variance' },
    { parameter: 'Threat Event Frequency (TEV)', impactScore: 65, description: 'Drives 27% of overall model variance' },
    { parameter: 'Vulnerability % (Control Failure)', impactScore: 42, description: 'Drives 15% of overall model variance' },
  ];

  return (
    <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] space-y-4`}>
      <div className="flex items-center justify-between border-b-2 border-black pb-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <h3 className="font-black text-base uppercase">Monte Carlo Sensitivity Analysis (Tornado Chart)</h3>
        </div>
        <span className="bg-emerald-200 text-black px-2 py-0.5 text-xs font-black border border-black">
          Variance Driver
        </span>
      </div>

      <p className="text-xs font-semibold opacity-90">
        Sensitivity analysis reveals which uncertain variable contributes most to the variance in Annual Loss Expectancy (ALE), guiding where to invest reduction efforts.
      </p>

      <div className="h-48 w-full bg-yellow-50 border-2 border-black p-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart layout="vertical" data={tornadoData} margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fontWeight: 'bold' }} />
            <YAxis dataKey="parameter" type="category" width={140} tick={{ fontSize: 10, fontWeight: 'bold' }} />
            <Tooltip />
            <Bar dataKey="impactScore" fill="#fde047" stroke="#000" strokeWidth={2}>
              {tornadoData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#f87171' : index === 1 ? '#fde047' : '#60a5fa'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2">
        {tornadoData.map((item, idx) => (
          <div key={idx} className="bg-yellow-100 text-black border-2 border-black p-2 text-xs font-bold flex justify-between items-center">
            <span>{item.parameter}</span>
            <span className="text-[11px] font-semibold text-gray-800">{item.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

import { useGame } from '../context/GameContext';
import { motion } from 'motion/react';
import { CismDomain } from '../types';
import { ThreatFeed } from './ThreatFeed';
import { QuickActionsWidget } from './QuickActionsWidget';

export function Dashboard() {
  const { state, dispatch } = useGame();
  const { metrics, history } = state;

  const cards = [
    {
      title: 'Security Posture',
      value: metrics.securityPosture,
      color: 'text-black',
      bgColor: 'bg-emerald-300',
      progressColor: 'bg-emerald-500',
      type: 'percentage',
    },
    {
      title: 'Risk Level',
      value: metrics.riskLevel,
      color: 'text-black',
      bgColor: 'bg-rose-300',
      progressColor: 'bg-rose-500',
      type: 'percentage',
    },
    {
      title: 'Available Budget',
      value: metrics.budget,
      color: 'text-black',
      bgColor: 'bg-cyan-300',
      progressColor: 'bg-cyan-500',
      type: 'currency',
    },
    {
      title: 'Exec. Buy-in',
      value: metrics.executiveBuyIn,
      color: 'text-black',
      bgColor: 'bg-yellow-300',
      progressColor: 'bg-yellow-500',
      type: 'percentage',
    },
  ];

  const formatValue = (val: number, type: string) => {
    if (type === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(val);
    }
    return `${val}%`;
  };

  const getCriticalState = (title: string, value: number) => {
    if (title === 'Risk Level' && value >= 80) return true;
    if (title === 'Available Budget' && value <= 20000) return true;
    if (title === 'Exec. Buy-in' && value <= 20) return true;
    return false;
  };

  const DOMAINS = [
    { id: CismDomain.Governance, label: 'GOV' },
    { id: CismDomain.RiskManagement, label: 'RISK' },
    { id: CismDomain.ProgramManagement, label: 'PROG' },
    { id: CismDomain.IncidentManagement, label: 'INC' },
  ];

  return (
    <div className="border-b-4 border-black bg-halftone">
      <ThreatFeed />
      
      {/* Metric Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-6 pt-6 pb-4">
        {cards.map((card) => {
          const progressWidth = card.type === 'currency' ? Math.min(100, (card.value / 500000) * 100) : card.value;
          const isCritical = getCriticalState(card.title, card.value);
          return (
            <div 
              key={card.title} 
              className={`bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000] transition-all relative overflow-hidden ${
                isCritical ? 'bg-rose-100 animate-pulse border-rose-600 shadow-[4px_4px_0px_0px_#e11d48]' : ''
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className={`text-xs font-black uppercase font-bangers tracking-wider ${isCritical ? 'text-rose-600' : 'text-black'}`}>
                  {card.title}
                </span>
                <span className={`text-black font-bangers text-xl font-black px-2 py-0.5 rounded border border-black ${card.bgColor} shadow-[1px_1px_0px_0px_#000]`}>
                  {formatValue(card.value, card.type)}
                </span>
              </div>
              <div className="w-full bg-stone-200 h-3 rounded-md border-2 border-black overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressWidth}%` }}
                  transition={{ type: 'spring', bounce: 0, duration: 1 }}
                  className={`h-full rounded-sm ${card.progressColor} border-r border-black`}
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Heatmap, Benchmarking, Quick Actions */}
      <section className="px-6 pb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap */}
        <div className="bg-white border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000] overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 border-b-3 border-black bg-yellow-300 flex items-center justify-between">
            <h3 className="text-sm font-black font-bangers text-black uppercase tracking-wider flex items-center gap-2">
              <span>RUN HEATMAP PANEL</span>
            </h3>
            <div className="flex gap-3 text-xs font-black font-bangers tracking-wider text-black">
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-emerald-400 border border-black"></div> OPTIMAL</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-rose-500 border border-black"></div> RISKY</span>
            </div>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 bg-halftone">
            {DOMAINS.map(domain => {
              const domainHistory = history.filter(h => h.scenario.domain === domain.id);
              return (
                <div key={domain.id} className="flex flex-col gap-2 bg-white p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                  <div className="text-xs font-black text-black font-bangers tracking-wider">
                    {domain.label}
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {Array.from({ length: 10 }).map((_, i) => {
                      const h = domainHistory[i];
                      let bgColor = 'bg-stone-100 border-2 border-black';
                      let tooltip = 'No scenario';
                      if (h) {
                        const isCorrect = h.choice.rationale.startsWith('Correct') || h.choice.rationale.startsWith('Also');
                        bgColor = isCorrect ? 'bg-emerald-400 border-2 border-black shadow-[1px_1px_0px_0px_#000]' : 'bg-rose-500 border-2 border-black shadow-[1px_1px_0px_0px_#000]';
                        tooltip = h.scenario.title;
                      }
                      return (
                        <div 
                          key={i}
                          title={tooltip}
                          className={`w-4 h-4 rounded-md ${bgColor} transition-transform hover:scale-110`}
                        />
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Peer Benchmarking */}
        <div className="bg-white border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000] overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 border-b-3 border-black bg-cyan-300 flex items-center justify-between">
            <h3 className="text-sm font-black font-bangers text-black uppercase tracking-wider flex items-center gap-2">
              <span>PEER BENCHMARKING</span>
            </h3>
            <div className="flex gap-3 text-xs font-black font-bangers tracking-wider text-black">
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-cyan-400 border border-black"></div> YOU</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-stone-300 border border-black"></div> AVG</span>
            </div>
          </div>
          <div className="p-4 flex flex-col gap-3.5 flex-1 justify-center bg-halftone">
            {DOMAINS.map((domain, idx) => {
              const domainHistory = history.filter(h => h.scenario.domain === domain.id);
              let playerScore = 0;
              if (domainHistory.length > 0) {
                const correct = domainHistory.filter(h => h.choice.rationale.startsWith('Correct') || h.choice.rationale.startsWith('Also')).length;
                playerScore = Math.round((correct / domainHistory.length) * 100);
              }

              const globalAvgs = [68, 72, 55, 81];
              const globalAvg = globalAvgs[idx];

              return (
                <div key={domain.id} className="flex flex-col gap-1 bg-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                  <div className="flex justify-between items-center text-xs font-black font-bangers uppercase tracking-wider">
                    <span className="text-black">{domain.label}</span>
                    <div className="flex gap-2 text-black">
                      <span className="text-teal-700">{playerScore}%</span>
                      <span className="text-stone-500">/ {globalAvg}%</span>
                    </div>
                  </div>
                  <div className="relative w-full h-3 bg-stone-200 border-2 border-black rounded-md overflow-hidden flex">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${globalAvg}%` }}
                      transition={{ duration: 1 }}
                      className="absolute top-0 left-0 h-full bg-stone-300 border-r border-black"
                    />
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${playerScore}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="absolute top-0 left-0 h-full bg-cyan-400 border-r border-black opacity-90"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Quick Actions */}
        <QuickActionsWidget />
      </section>

      {/* Flashcard Launcher */}
      <section className="px-6 pb-6">
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_FLASHCARDS' })}
          className="w-full hero-btn bg-yellow-300 hover:bg-yellow-400 text-black rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between shadow-[6px_6px_0px_0px_#000] border-4 border-black group cursor-pointer"
        >
          <div className="flex flex-col text-left mb-3 sm:mb-0">
            <h3 className="text-2xl font-black font-bangers flex items-center gap-2 text-black tracking-wider">
              <span className="text-3xl animate-bounce">⚡</span> FLASHCARD DRILLS!
            </h3>
            <p className="text-sm font-extrabold text-black font-neue">Quick-fire CISM terminology questions to sharpen your security knowledge!</p>
          </div>
          <div className="bg-black text-white px-5 py-2.5 rounded-xl font-black font-bangers text-lg border-2 border-black group-hover:bg-cyan-400 group-hover:text-black transition-all whitespace-nowrap flex items-center gap-2 shadow-[2px_2px_0px_0px_#000]">
            START STUDYING DRILL <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </button>
      </section>
    </div>
  );
}

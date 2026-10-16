import { useGame } from '../context/GameContext';
import { scenarios } from '../data/scenarios';
import { CismDomain } from '../types';
import { Building, Flame } from 'lucide-react';

export function SidebarStatus() {
  const { state } = useGame();
  const { currentCompany } = state;
  
  const domainOrder = [
    CismDomain.Governance,
    CismDomain.RiskManagement,
    CismDomain.ProgramManagement,
    CismDomain.IncidentManagement,
  ];

  const currentScenario = state.runScenarios[state.currentScenarioIndex];
  const currentDomainIndex = currentScenario
    ? domainOrder.indexOf(currentScenario.domain)
    : 4;

  return (
    <>
      {state.stats.dailyStreak > 0 && (
        <div className="bg-yellow-300 text-black border-3 border-black rounded-2xl p-3 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden flex items-center justify-between">
          <div className="relative z-10 flex flex-col">
            <span className="text-xs font-black uppercase font-bangers tracking-wider text-black mb-0.5">DAILY LOGIN STREAK!</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black font-bangers leading-none text-rose-600">{state.stats.dailyStreak} DAY{state.stats.dailyStreak > 1 ? 'S' : ''}</span>
              <span className="text-xs bg-cyan-300 text-black px-2 py-0.5 rounded border border-black font-bangers font-black shadow-[1px_1px_0px_0px_#000]">
                +{((state.stats.dailyStreak - 1) * 10)}% BONUS XP
              </span>
            </div>
          </div>
          <div className="text-3xl animate-bounce relative z-10">🔥</div>
        </div>
      )}

      {currentCompany && (
        <div className="bg-cyan-300 text-black border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden">
          <div className="absolute -right-2 -top-2 opacity-20 text-black"><Building size={70} /></div>
          <div className="relative z-10">
            <div className="text-xs font-black text-black uppercase font-bangers tracking-wider mb-0.5">CURRENT EMPLOYER</div>
            <h3 className="text-base font-black font-bangers leading-tight mb-2 text-black">{currentCompany.name}</h3>
            <div className="flex flex-col space-y-1">
              <div className="text-xs bg-white border border-black px-2 py-0.5 rounded-md inline-block text-black font-bangers font-black shadow-[1px_1px_0px_0px_#000]">
                XP MULTIPLIER: {currentCompany.xpMultiplier}x
              </div>
              {state.currentStreak > 1 && (
                <div className="text-xs bg-yellow-300 border border-black px-2 py-0.5 rounded-md inline-block text-black font-bangers font-black animate-pulse shadow-[1px_1px_0px_0px_#000]">
                  🔥 COMBO STREAK: {state.currentStreak} (x{(1 + (state.currentStreak - 1) * 0.2).toFixed(1)})
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border-3 border-black rounded-2xl p-4 flex-1 shadow-[4px_4px_0px_0px_#000] bg-halftone">
        <h3 className="text-sm font-black font-bangers text-black uppercase mb-3 border-b-2 border-black pb-1.5 tracking-wider">DOMAIN PROGRESS</h3>
        <ul className="space-y-3">
          {domainOrder.map((domain, idx) => {
            const isActive = idx === currentDomainIndex;
            const isCompleted = idx < currentDomainIndex;
            
            return (
              <li key={domain} className={`flex items-center space-x-3 bg-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] ${!isActive && !isCompleted ? 'opacity-50' : ''}`}>
                {isActive ? (
                   <div className="relative flex items-center justify-center">
                     <div className="w-5 h-5 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center font-black text-xs font-bangers">
                       ⚡
                     </div>
                   </div>
                ) : isCompleted ? (
                   <div className="w-5 h-5 rounded-full border-2 border-black bg-emerald-400 flex items-center justify-center text-black font-bold text-xs">
                     ✓
                   </div>
                ) : (
                   <div className="w-5 h-5 rounded-full border-2 border-stone-400 bg-stone-100"></div>
                )}
                <span className={`text-xs font-extrabold font-neue ${isActive ? 'text-black' : 'text-stone-600'}`}>
                  {domain.replace('Information Security ', '').replace('Information ', '')}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="bg-amber-100 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] relative speech-bubble speech-bubble-white">
        <div className="text-xs text-black uppercase font-black font-bangers mb-1 tracking-wider">CISM ADVICE PRO-TIP:</div>
        <p className="text-xs text-black font-extrabold font-neue leading-snug">
          "CISM candidates must prioritize risk assessment over immediate technical remediation!"
        </p>
      </div>
    </>
  );
}

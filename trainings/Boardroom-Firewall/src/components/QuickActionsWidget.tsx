import { useGame } from '../context/GameContext';
import { Coffee, Pizza, Presentation, ShieldAlert } from 'lucide-react';

const ACTIONS = [
  {
    id: 'pizza',
    title: 'BUY IT DEPT PIZZA!',
    description: 'Boosts Executive Buy-in slightly.',
    cost: 500,
    postureChange: 0,
    buyInChange: 5,
    riskChange: 0,
    icon: Pizza,
    color: 'text-black',
    bg: 'bg-amber-300',
  },
  {
    id: 'training',
    title: 'PHISHING DRILL!',
    description: 'Lowers Risk, costs budget.',
    cost: 2000,
    postureChange: 0,
    buyInChange: 0,
    riskChange: -5,
    icon: ShieldAlert,
    color: 'text-black',
    bg: 'bg-emerald-300',
  },
  {
    id: 'exec_lunch',
    title: 'EXECUTIVE LUNCH!',
    description: 'High cost, big Buy-in boost.',
    cost: 5000,
    postureChange: 0,
    buyInChange: 15,
    riskChange: 0,
    icon: Presentation,
    color: 'text-black',
    bg: 'bg-cyan-300',
  },
  {
    id: 'audit',
    title: 'INTERNAL AUDIT!',
    description: 'Finds gaps. Boosts posture, lowers Buy-in.',
    cost: 4000,
    postureChange: 10,
    buyInChange: -5,
    riskChange: 0,
    icon: Coffee,
    color: 'text-black',
    bg: 'bg-rose-300',
  }
];

export function QuickActionsWidget() {
  const { state, dispatch } = useGame();
  
  if (state.isGameOver) return null;

  return (
    <div className="bg-white border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000] overflow-hidden flex flex-col h-full">
      <div className="px-4 py-2.5 border-b-3 border-black bg-rose-400 flex items-center justify-between">
        <h3 className="text-sm font-black font-bangers text-black uppercase tracking-wider flex items-center gap-2">
          <span>OFFICE TACTICAL ACTIONS</span>
        </h3>
        <span className="text-xs font-black font-bangers text-black uppercase bg-yellow-300 px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000]">SPEND BUDGET</span>
      </div>
      
      <div className="p-4 flex flex-col gap-3 bg-halftone flex-1 justify-center">
        {ACTIONS.map(action => {
          const Icon = action.icon;
          const canAfford = state.metrics.budget >= action.cost;
          return (
            <button
              key={action.id}
              disabled={!canAfford}
              onClick={() => dispatch({ type: 'EXECUTE_QUICK_ACTION', payload: action })}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 border-black text-left transition-all ${
                canAfford 
                  ? 'bg-white hero-btn cursor-pointer' 
                  : 'bg-stone-200 opacity-50 cursor-not-allowed shadow-none'
              }`}
            >
              <div className={`p-2 rounded-lg border-2 border-black ${action.bg} ${action.color} shadow-[1px_1px_0px_0px_#000]`}>
                <Icon size={20} className="stroke-[2.5]" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-black font-bangers text-black text-base leading-tight">{action.title}</h4>
                  <span className={`text-xs font-bangers font-black uppercase px-2 py-0.5 rounded border border-black ${canAfford ? 'bg-yellow-300 text-black' : 'bg-stone-300 text-stone-600'}`}>
                    ${action.cost.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs font-bold text-stone-800 font-neue">{action.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  );
}

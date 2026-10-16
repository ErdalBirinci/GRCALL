import { useGame } from '../context/GameContext';
import { COMPANY_CONTRACTS } from '../types/company';
import { Building, ShieldAlert, BadgeDollarSign, Users, Briefcase, Infinity as InfinityIcon, Target, PlayCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function CompanySelect() {
  const { dispatch } = useGame();
  const [mode, setMode] = useState<'standard' | 'endless'>('standard');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto p-6 font-neue"
    >
      <div className="mb-8 text-center flex flex-col items-center">
        <h2 className="text-4xl font-black font-bangers tracking-wide text-black mb-2 hero-text-stroke">
          SELECT YOUR NEXT CISO CONTRACT!
        </h2>
        <p className="text-black font-extrabold text-base mb-4 max-w-xl">
          Every corporation presents unique threat vectors, budget constraints, and executive dynamics. Choose your mission carefully!
        </p>
        
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_HOW_TO_PLAY' })}
          className="mb-6 hero-btn inline-flex items-center gap-2 bg-yellow-300 text-black px-6 py-3 rounded-2xl text-base font-black font-bangers shadow-[4px_4px_0px_0px_#000] border-3 border-black uppercase cursor-pointer"
        >
          <PlayCircle className="w-6 h-6 stroke-[2.5]" />
          HOW TO PLAY (READ FIRST!)
        </button>
        
        <div className="inline-flex bg-white p-1.5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] gap-2">
          <button
            onClick={() => setMode('standard')}
            className={`flex items-center space-x-2 px-5 py-2 rounded-xl text-sm font-black font-bangers uppercase transition-all cursor-pointer ${mode === 'standard' ? 'bg-cyan-300 text-black border-2 border-black shadow-[2px_2px_0px_0px_#000]' : 'text-stone-500 hover:text-black'}`}
          >
            <Target className="w-4 h-4 stroke-[2.5]" />
            <span>STANDARD (10 DAYS)</span>
          </button>
          <button
            onClick={() => setMode('endless')}
            className={`flex items-center space-x-2 px-5 py-2 rounded-xl text-sm font-black font-bangers uppercase transition-all cursor-pointer ${mode === 'endless' ? 'bg-cyan-300 text-black border-2 border-black shadow-[2px_2px_0px_0px_#000]' : 'text-stone-500 hover:text-black'}`}
          >
            <InfinityIcon className="w-4 h-4 stroke-[2.5]" />
            <span>ENDLESS SURVIVAL</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COMPANY_CONTRACTS.map((company, index) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 300, damping: 20 }}
            whileHover={{ y: -5 }}
            className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_#000] hover:shadow-[10px_10px_0px_0px_#000] transition-all duration-300 flex flex-col relative overflow-hidden group cursor-pointer bg-halftone"
            onClick={() => dispatch({ type: 'SELECT_COMPANY', payload: { company, mode } })}
          >
            <div className="absolute -right-4 -top-4 text-stone-200 group-hover:text-yellow-200 transition-colors duration-300 pointer-events-none">
              <Building size={110} />
            </div>
            
            <div className="relative z-10 flex-1">
              <div className="text-xs font-black font-bangers text-black uppercase tracking-wider mb-0.5 bg-yellow-300 px-2 py-0.5 rounded border border-black inline-block shadow-[1px_1px_0px_0px_#000]">
                {company.industry}
              </div>
              <h3 className="text-2xl font-black font-bangers text-black mb-2 mt-2 leading-tight">{company.name.toUpperCase()}</h3>
              <p className="text-sm font-extrabold text-stone-800 mb-6 min-h-[80px] font-neue">{company.description}</p>
              
              <div className="space-y-3 bg-white p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <div className="flex items-center justify-between text-xs border-b border-stone-200 pb-2">
                  <span className="flex items-center text-black font-bold font-neue"><ShieldAlert className="w-4 h-4 mr-1 text-rose-500 stroke-[2.5]" /> Initial Risk</span>
                  <span className="font-bangers font-black text-black text-sm">{company.startingMetrics.riskLevel}%</span>
                </div>
                <div className="flex items-center justify-between text-xs border-b border-stone-200 pb-2">
                  <span className="flex items-center text-black font-bold font-neue"><BadgeDollarSign className="w-4 h-4 mr-1 text-emerald-600 stroke-[2.5]" /> Budget</span>
                  <span className="font-bangers font-black text-black text-sm">${company.startingMetrics.budget.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center text-black font-bold font-neue"><Users className="w-4 h-4 mr-1 text-blue-500 stroke-[2.5]" /> Exec Buy-In</span>
                  <span className="font-bangers font-black text-black text-sm">{company.startingMetrics.executiveBuyIn}%</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2">
                <div className={`px-2.5 py-1 rounded-lg text-xs font-black font-bangers uppercase tracking-wider border-2 border-black shadow-[1px_1px_0px_0px_#000] ${
                  company.difficultyLabel === 'Hard' ? 'bg-rose-400 text-black' :
                  company.difficultyLabel === 'Moderate' ? 'bg-yellow-300 text-black' :
                  'bg-emerald-300 text-black'
                }`}>
                  {company.difficultyLabel}
                </div>
                <div className="text-xs font-black font-bangers text-black bg-cyan-300 px-2 py-1 rounded-lg border-2 border-black shadow-[1px_1px_0px_0px_#000]">
                  {company.xpMultiplier}x XP
                </div>
              </div>
              
              <div className="hero-btn bg-yellow-300 text-black px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black font-bangers uppercase flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]">
                ACCEPT <Briefcase className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

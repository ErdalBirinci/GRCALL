import React from 'react';
import { Upgrade } from '../types';
import { Shield, Zap, TrendingDown, CheckCircle, ShoppingBag, X } from 'lucide-react';

interface UpgradeStoreProps {
  upgrades: Upgrade[];
  currentBudget: number;
  onPurchase: (upgradeId: string) => void;
  onClose: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-8 h-8 text-black" />,
  Zap: <Zap className="w-8 h-8 text-black" />,
  TrendingDown: <TrendingDown className="w-8 h-8 text-black" />,
};

export default function UpgradeStore({ upgrades, currentBudget, onPurchase, onClose }: UpgradeStoreProps) {
  return (
    <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border-4 border-black rounded-2xl max-w-3xl w-full shadow-comic-xl flex flex-col h-[85vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b-4 border-black bg-[#FFDE59] flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2.5 rounded-xl border-2 border-black shadow-comic-sm">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-comic text-black uppercase">THE SEC-SHOP MARKETPLACE!</h2>
              <p className="font-comic-body text-xs font-bold text-slate-800">Equip permanent tactical defenses & automate SOC capabilities!</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right bg-white border-2 border-black px-3 py-1 rounded-xl shadow-comic-sm">
              <div className="text-[10px] font-comic uppercase text-slate-700">AVAILABLE CASH</div>
              <div className="text-xl font-comic text-black">${currentBudget.toLocaleString()}</div>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg border-2 border-black shadow-comic-sm cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Catalog Items Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FFFBEB] bg-comic-dots">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {upgrades.map(u => {
              const isAffordable = currentBudget >= u.cost;
              return (
                <div 
                  key={u.id} 
                  className={`p-5 rounded-2xl border-3 border-black flex flex-col justify-between transition-all ${
                    u.purchased 
                      ? 'bg-emerald-100 border-black shadow-comic-sm opacity-80' 
                      : 'bg-white shadow-comic hover:translate-x-1 hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-yellow-300 p-2.5 rounded-xl border-2 border-black shadow-comic-sm">
                        {iconMap[u.iconName]}
                      </div>
                      
                      {u.purchased ? (
                        <span className="flex items-center gap-1 bg-emerald-400 text-black font-comic text-sm px-2.5 py-1 rounded-lg border-2 border-black shadow-comic-sm">
                          <CheckCircle className="w-4 h-4" /> ACQUIRED!
                        </span>
                      ) : (
                        <span className="font-comic text-lg text-black bg-yellow-300 px-3 py-1 rounded-lg border-2 border-black shadow-comic-sm">
                          ${u.cost.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <h3 className="font-comic text-2xl text-black leading-tight mb-1">{u.name}</h3>
                    <p className="font-comic-body text-xs font-bold text-slate-700 mb-4 min-h-[2.5rem] leading-relaxed">
                      {u.description}
                    </p>
                  </div>

                  {!u.purchased && (
                    <button 
                      onClick={() => onPurchase(u.id)}
                      disabled={!isAffordable}
                      className={`w-full py-2.5 rounded-xl font-comic text-lg uppercase tracking-wider transition-all border-2 border-black shadow-comic-sm cursor-pointer ${
                        isAffordable 
                          ? 'bg-emerald-400 hover:bg-emerald-500 text-black active:translate-x-0.5 active:translate-y-0.5 active:shadow-none' 
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed opacity-60'
                      }`}
                    >
                      {isAffordable ? 'PURCHASE [KAPOW!]' : 'INSUFFICIENT FUNDS'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t-4 border-black bg-[#FFDE59] flex justify-end shrink-0">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-black hover:bg-slate-800 text-yellow-300 rounded-xl font-comic text-lg uppercase tracking-wider border-2 border-black shadow-comic-sm transition-all"
          >
            RETURN TO SECOPS FIELD
          </button>
        </div>
      </div>
    </div>
  );
}

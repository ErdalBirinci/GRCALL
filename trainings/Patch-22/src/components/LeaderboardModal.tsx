import { RunHistory } from '../types';
import { Trophy, Clock, Target, AlertTriangle, ShieldCheck, X } from 'lucide-react';

interface LeaderboardModalProps {
  onClose: () => void;
  history: RunHistory[];
}

export default function LeaderboardModal({ onClose, history }: LeaderboardModalProps) {
  const sortedHistory = [...history].sort((a, b) => b.score - a.score);

  return (
    <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border-4 border-black rounded-2xl max-w-4xl w-full shadow-comic-xl flex flex-col h-[85vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b-4 border-black bg-[#FFDE59] flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2.5 rounded-xl border-2 border-black shadow-comic-sm">
              <Trophy className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-comic text-black uppercase">HALL OF HEROES (PAST OPERATIONS)</h2>
              <p className="font-comic-body text-xs font-bold text-slate-800">Review past mission scores and operational logs!</p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg border-2 border-black shadow-comic-sm cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 bg-[#FFFBEB] bg-comic-dots">
          {sortedHistory.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-700 p-8">
              <Target className="w-16 h-16 mb-4 text-amber-500" />
              <p className="font-comic text-2xl text-black">NO PAST MISSIONS RECORDED!</p>
              <p className="font-comic-body text-xs font-bold text-slate-600 mt-1">Complete a SecOps simulation to record your heroic score.</p>
            </div>
          ) : (
            <div className="border-3 border-black rounded-xl overflow-hidden shadow-comic bg-white">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#FFDE59] border-b-3 border-black font-comic text-sm uppercase">
                  <tr>
                    <th className="p-3 text-black">DATE</th>
                    <th className="p-3 text-black">DIFFICULTY</th>
                    <th className="p-3 text-black">OUTCOME</th>
                    <th className="p-3 text-black text-right">INCIDENTS</th>
                    <th className="p-3 text-black text-right">MAX STREAK</th>
                    <th className="p-3 text-black text-right">FINAL SCORE</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-black/20 font-mono text-sm font-bold">
                  {sortedHistory.map((run) => (
                    <tr key={run.id} className="hover:bg-yellow-50 transition-colors">
                      <td className="p-3 text-slate-800">
                        {new Date(run.date).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded border border-black font-comic text-xs uppercase shadow-comic-sm ${
                          run.difficulty === 'hard' ? 'bg-red-400 text-white' :
                          run.difficulty === 'easy' ? 'bg-emerald-300 text-black' :
                          'bg-sky-300 text-black'
                        }`}>
                          {run.difficulty}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5 font-comic text-base">
                          {run.result === 'victory' ? (
                            <span className="text-emerald-700 flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> VICTORY</span>
                          ) : (
                            <span className="text-red-600 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> BREACH</span>
                          )}
                        </div>
                      </td>
                      <td className="p-3 text-right text-black">{run.stats.incidentsResolved}</td>
                      <td className="p-3 text-right text-black">{run.stats.maxStreak}</td>
                      <td className="p-3 text-right font-comic text-xl text-black">
                        {run.score.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t-4 border-black bg-[#FFDE59] flex justify-end shrink-0">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-black hover:bg-slate-800 text-yellow-300 rounded-xl font-comic text-lg uppercase tracking-wider border-2 border-black shadow-comic-sm transition-all cursor-pointer"
          >
            CLOSE HALL OF FAME
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Award, Shield, CheckCircle, Printer, RotateCcw } from 'lucide-react';
import { chapters } from '../data/chapters';

interface Props {
  chapterScores: Record<string, number>;
  onReset: () => void;
}

export function Certificate({ chapterScores, onReset }: Props) {
  const totalScore = Object.values(chapterScores).reduce((a, b) => a + b, 0);
  const maxScore = chapters.reduce((sum, ch) => sum + ch.quiz.length, 0);
  const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
  
  let rank = "Compliance Novice";
  let rankColor = "text-yellow-600";
  if (percentage >= 90) {
    rank = "Master CISO";
    rankColor = "text-purple-600";
  } else if (percentage >= 70) {
    rank = "Security Analyst";
    rankColor = "text-blue-600";
  } else if (percentage >= 50) {
    rank = "Compliance Officer";
    rankColor = "text-green-600";
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center justify-center font-sans"
         style={{ backgroundImage: 'radial-gradient(#e2e8f0 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
      
      {/* Top action buttons (hidden when printing) */}
      <div className="absolute top-6 right-6 flex gap-4 print:hidden z-20">
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full shadow-md transition-colors font-bold text-sm"
        >
          <Printer className="w-4 h-4" /> Export PDF
        </button>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 bg-white/80 hover:bg-white text-slate-500 hover:text-red-600 px-5 py-2.5 rounded-full shadow-sm border border-slate-200 transition-colors font-bold text-sm"
        >
          <RotateCcw className="w-4 h-4" /> Start Over
        </button>
      </div>

      <div className="max-w-4xl w-full bg-white border-2 border-slate-200 rounded-[2.5rem] shadow-2xl p-10 md:p-16 text-center relative overflow-hidden print:shadow-none print:border-none print:p-0">
        
        {/* Soft background accents */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-green-100 rounded-full opacity-50 mix-blend-multiply blur-3xl print:hidden"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-blue-100 rounded-full opacity-50 mix-blend-multiply blur-3xl print:hidden"></div>

        <div className="relative z-10">
          <div className="inline-flex justify-center items-center p-5 bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-[2rem] border border-yellow-200 mb-8 shadow-sm">
            <Award className="w-16 h-16 text-yellow-500" strokeWidth={1.5} />
          </div>
          
          <h2 className="text-sm font-bold tracking-[0.3em] text-slate-400 uppercase mb-5">Certificate of Completion</h2>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-4 leading-tight">
            NIS2 Compliance <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">Mastery</span>
          </h1>

          <div className="mb-8">
            <span className="text-slate-500 font-medium uppercase tracking-widest text-sm">Official Rank: </span>
            <span className={`text-2xl font-black uppercase tracking-wide ${rankColor}`}>{rank}</span>
          </div>
          
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            You have successfully navigated the complexities of the NIS2 Directive and Regulation 2024/2690. 
            You are now fully equipped to defend critical infrastructure.
          </p>
          
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 text-left max-w-xl mx-auto shadow-inner mb-12">
            <div className="flex justify-between items-end mb-6">
              <h3 className="font-bold text-slate-900 uppercase tracking-widest text-sm text-center">Competencies Acquired</h3>
              <div className="text-right">
                <span className="text-3xl font-black text-slate-900">{totalScore}</span>
                <span className="text-slate-500 font-bold"> / {maxScore} pts</span>
              </div>
            </div>
            
            <ul className="space-y-4">
              {chapters.map((chapter, i) => (
                <li key={i} className="flex items-center justify-between text-slate-700 font-medium text-lg border-b border-slate-200/60 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-base truncate max-w-xs" title={chapter.title}>{chapter.title}</span>
                  </div>
                  <span className="font-bold text-slate-900 bg-white px-2 py-1 rounded-md text-sm border border-slate-100">
                    {chapterScores[chapter.id] || 0}/{chapter.quiz.length}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex justify-center items-center gap-3 mt-4">
             <Shield className="w-8 h-8 text-blue-500" />
             <span className="font-bold text-slate-400 uppercase tracking-widest text-sm">EU Cybersecurity Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Download, Award, AlertTriangle, RotateCcw } from 'lucide-react';
import { useToast } from '../lib/ToastContext';
import html2canvas from 'html2canvas';

const GOALS = [
  { id: 'G1', name: 'Secure Network', percent: 0 },
  { id: 'G2', name: 'Protect Account Data', percent: 0 },
  { id: 'G3', name: 'Vulnerability Management', percent: 0 },
  { id: 'G4', name: 'Access Control', percent: 0 },
  { id: 'G5', name: 'Monitor & Test', percent: 0 },
  { id: 'G6', name: 'Information Security Policy', percent: 0 }
];

export function FinalReport({ score, onRestart }: { score: number, onRestart: () => void }) {
  const { addToast } = useToast();
  const reportRef = useRef<HTMLDivElement>(null);
  // Max score is 170 (Phase 1-4: 20 each = 80, Phase 4b: 30, Phase 4c: 20, Phase 5: 40)
  const maxScore = 170;
  const percentage = Math.min(100, Math.max(0, Math.round((score / maxScore) * 100)));
  const isCompliant = percentage >= 80;

  // Fake distribute the score across the 6 goals based on the total percentage
  const goalScores = GOALS.map(g => {
    // some slight random variation based on the id so it looks real, but anchored around the percentage
    const variation = (parseInt(g.id.replace('G', '')) * 7) % 15 - 7; // -7 to +7
    let p = percentage + variation;
    if (p > 100) p = 100;
    if (p < 0) p = 0;
    if (percentage >= 100) p = 100; // Perfect is perfect
    return { ...g, percent: p };
  });

  const handleDownload = async () => {
    if (!reportRef.current) return;
    try {
      addToast("Generating report image...");
      
      // We hide the footer buttons during capture
      const footer = reportRef.current.querySelector('.no-print') as HTMLElement;
      if (footer) footer.style.display = 'none';

      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      const dataUrl = canvas.toDataURL('image/png');
      
      if (footer) footer.style.display = 'flex';

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `PCI_DSS_Report_${new Date().toISOString().split('T')[0]}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      addToast("Report downloaded successfully.");
    } catch (e) {
      console.error(e);
      addToast("Failed to generate the image.");
      // Restore footer if error
      const footer = reportRef.current?.querySelector('.no-print') as HTMLElement;
      if (footer) footer.style.display = 'flex';
    }
  };
  
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000] print-area">
      <motion.div 
        ref={reportRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-white rounded-3xl shadow-[8px_8px_0px_0px_#000] p-8 md:p-12 border-4 border-black flex flex-col relative overflow-hidden print-area"
      >
        <div className={`absolute top-0 left-0 w-full h-4 border-b-4 border-black ${isCompliant ? 'bg-green-400' : 'bg-rose-500'} print:h-4`} />
        
        {/* Certificate Header */}
        <div className="flex justify-between items-start mb-10 mt-2 relative">
          <div className="absolute top-0 right-1/2 translate-x-1/2 -rotate-12 pointer-events-none opacity-20">
            <span className="text-6xl font-black text-rose-500 uppercase tracking-widest border-8 border-rose-500 rounded-xl px-4 py-2 inline-block">CONFIDENTIAL</span>
          </div>
          <div className="flex items-center gap-6 z-10">
            <div className={`w-20 h-20 border-4 border-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_0px_#000] ${isCompliant ? 'bg-green-400 text-black' : 'bg-rose-500 text-white'}`}>
               <ShieldCheck size={40} strokeWidth={3} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-black tracking-widest uppercase">Report on Compliance</h1>
              <p className="text-lg font-bold text-slate-500 uppercase tracking-widest mt-1">PCI DSS v4.0 Executive Summary</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Date of Assessment</p>
            <p className="text-xl font-black text-black">{new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Status Banner */}
        <div className={`w-full p-8 rounded-2xl mb-10 border-4 border-black shadow-[4px_4px_0px_0px_#000] flex flex-col sm:flex-row items-center justify-between gap-6 ${isCompliant ? 'bg-green-300' : 'bg-rose-400'}`}>
           <div className="flex items-center gap-6">
              {isCompliant ? <Award size={56} strokeWidth={3} className="text-black" /> : <AlertTriangle size={56} strokeWidth={3} className="text-white" />}
              <div>
                <p className="text-sm font-black uppercase tracking-widest mb-1 text-black">Final Status</p>
                <h2 className={`text-3xl font-black uppercase ${isCompliant ? 'text-black' : 'text-white'}`}>
                  {isCompliant ? 'Fully Compliant' : 'Remediation Required'}
                </h2>
              </div>
           </div>
           <div className="text-right">
              <p className="text-sm font-black uppercase tracking-widest mb-1 text-black">Overall Score</p>
              <p className={`text-6xl font-black ${isCompliant ? 'text-black' : 'text-white'}`}>{percentage}%</p>
           </div>
        </div>

        {/* Bar Chart */}
        <div className="mb-10">
          <h3 className="text-xl font-black text-black uppercase tracking-widest mb-6 border-b-4 border-black pb-4">Control Objectives Performance</h3>
          <div className="flex flex-col gap-5">
            {goalScores.map(goal => (
              <div key={goal.id} className="flex items-center gap-6">
                <div className="w-56 text-sm font-bold text-black uppercase tracking-wider text-right shrink-0 truncate">{goal.name}</div>
                <div className="flex-1 h-6 bg-white border-2 border-black rounded-full overflow-hidden relative shadow-[inset_2px_2px_0px_0px_rgba(0,0,0,0.2)]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.percent}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className={`absolute top-0 left-0 h-full border-r-2 border-black transition-all duration-1000 ${
                      goal.percent >= 80 ? 'bg-green-400' : goal.percent >= 50 ? 'bg-yellow-400' : 'bg-rose-500'
                    }`}
                  />
                </div>
                <div className="w-16 text-xl font-black text-black text-right shrink-0">{goal.percent}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-6 mt-auto pt-8 border-t-4 border-black no-print">
          <button 
            onClick={handleDownload}
            className="flex-1 py-5 bg-cyan-400 hover:bg-cyan-300 text-black border-4 border-black rounded-xl font-black shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xl"
          >
            <Download size={24} strokeWidth={3} /> Download RoC
          </button>
          
          <button 
            onClick={onRestart}
            className="flex-1 py-5 bg-purple-500 hover:bg-purple-400 text-white border-4 border-black rounded-xl font-black shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xl"
          >
            <RotateCcw size={24} strokeWidth={3} /> Restart Game
          </button>
        </div>
      </motion.div>
    </div>
  );
}

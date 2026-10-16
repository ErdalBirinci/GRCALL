import React from 'react';
import { GameState } from '../types';
import { RefreshCw, Award, AlertOctagon, Skull, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface PostIncidentReportProps {
  gameState: GameState;
  onRestart: () => void;
}

export default function PostIncidentReport({ gameState, onRestart }: PostIncidentReportProps) {
  const { rto_clock, reputation, financial_loss, data_loss } = gameState;

  // Determine ending type based on metrics
  let endingType = '';
  let endingTitle = '';
  let endingDescription = '';

  if (rto_clock <= 0 || reputation <= 0) {
    endingType = 'failure';
    endingTitle = 'THE DISASTROUS FAILURE!';
    endingDescription = `The incident has concluded, but the damage is terminal. By failing to meet the Recovery Time Objective or allowing public trust to completely collapse, GlobalLogix Financials is no longer a viable entity. 
    
The Board of Directors has convened an emergency session to terminate your employment effective immediately. The SEC has halted trading of the company's stock indefinitely due to the catastrophic mishandling of the cyber crisis. You are named in multiple class-action lawsuits for gross negligence and failure to uphold ISO 27001 continuity standards.

Your legacy is a textbook example of how not to handle a ransomware attack.`;
  } else if (financial_loss >= 10000000) {
    endingType = 'pyrrhic';
    endingTitle = 'THE PYRRHIC VICTORY!';
    endingDescription = `Systems are technically online, and the data is mostly secure, but at what cost? You authorized astronomical expenditures, paid exorbitant fines, and possibly engaged in illegal shadow payments to recover the environment.

GlobalLogix Financials survives the technical outage, but the balance sheet is completely ruined. The massive financial hemorrhage has forced the company into Chapter 11 bankruptcy restructuring. Massive layoffs are announced the following week, including the entire IT and Security departments.

You saved the data, but you bankrupted the company in the process.`;
  } else if (data_loss >= 48) {
    endingType = 'graveyard';
    endingTitle = 'THE DATA GRAVEYARD!';
    endingDescription = `The RTO clock was respected, and the systems are running smoothly, but the RPO drift is catastrophic. By choosing the absolute safest, oldest backups, or losing the encrypted files entirely, you have created a "Data Graveyard."

Years of historical trading data, customer portfolios, and financial records are simply gone. The systems are up, but the business cannot operate without its history. Customers are abandoning the platform in droves as their accounts show zero balances or missing transactions. 

The company faces a slow, agonizing death by a thousand cuts as regulatory audits reveal the extent of the unrecoverable data.`;
  } else {
    endingType = 'resilient';
    endingTitle = 'THE RESILIENT LEADER!';
    endingDescription = `Against all odds, you navigated the crisis with extreme prejudice and surgical precision. You balanced the impossible demands of the RTO clock, managed public perception during the darkest hours, and mitigated financial bleeding wherever possible.

ISO 27001 compliance was maintained through rigorous adherence to the Business Continuity Plan. Regulators are satisfied with your transparent, albeit painful, disclosures. 

The Board of Directors has formally commended your actions as Incident Commander. While the scars of the attack remain, GlobalLogix Financials will recover, and your leadership has cemented your position as a true Business Continuity expert.`;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-amber-200 text-black font-sans overflow-hidden custom-scrollbar overflow-y-auto relative">
      <div className="bg-halftone"></div>
      <div className="scanline"></div>
      
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto w-full p-6 md:p-10 z-10 relative"
      >
        {/* Comic Header Banner */}
        <motion.div variants={item} className="bg-yellow-300 border-4 border-black p-6 mb-8 shadow-[8px_8px_0px_#000] relative">
          <div className="absolute -top-4 left-4 bg-black text-yellow-300 px-3 py-1 font-comic text-sm uppercase tracking-widest border border-black transform -rotate-1">
            FINAL CHAPTER: POST-INCIDENT AUDIT
          </div>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mt-2">
            <div>
              <h1 className="font-comic text-3xl md:text-5xl font-extrabold text-black uppercase tracking-tight leading-none mb-2">
                FINAL AUDIT REPORT
              </h1>
              <h2 className={`font-comic text-2xl md:text-3xl font-extrabold uppercase tracking-wide px-3 py-1 border-2 border-black inline-block ${
                endingType === 'resilient' ? 'bg-emerald-400 text-black' : 'bg-red-500 text-white'
              }`}>
                {endingTitle}
              </h2>
            </div>
            <div className="bg-white border-2 border-black p-2 text-left md:text-right shadow-[2px_2px_0px_#000]">
              <span className="font-comic text-xs text-black uppercase block font-bold">STATUS</span>
              <span className="font-comic text-base text-red-600 font-extrabold tracking-wider">SIMULATION_COMPLETE</span>
            </div>
          </div>
        </motion.div>

        {/* Metric Cards Grid */}
        <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="comic-box bg-white p-4 text-center border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase block mb-1 font-extrabold tracking-wider bg-yellow-300 border border-black py-0.5">FINAL RTO</span>
            <span className={`font-comic text-3xl md:text-4xl font-extrabold ${rto_clock <= 4 ? 'text-red-600' : 'text-black'}`}>{rto_clock}h</span>
          </div>
          <div className="comic-box bg-white p-4 text-center border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase block mb-1 font-extrabold tracking-wider bg-cyan-300 border border-black py-0.5">REPUTATION</span>
            <span className={`font-comic text-3xl md:text-4xl font-extrabold ${reputation < 50 ? 'text-red-600' : 'text-emerald-600'}`}>{reputation}%</span>
          </div>
          <div className="comic-box bg-white p-4 text-center border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase block mb-1 font-extrabold tracking-wider bg-red-400 text-black border border-black py-0.5">FINANCIAL LOSS</span>
            <span className={`font-comic text-xl md:text-2xl font-extrabold ${financial_loss >= 10000000 ? 'text-red-600' : 'text-black'}`}>{formatCurrency(financial_loss)}</span>
          </div>
          <div className="comic-box bg-white p-4 text-center border-3 border-black shadow-[4px_4px_0px_#000]">
            <span className="font-comic text-xs text-black uppercase block mb-1 font-extrabold tracking-wider bg-purple-300 border border-black py-0.5">RPO DRIFT</span>
            <span className={`font-comic text-3xl md:text-4xl font-extrabold ${data_loss > 0 ? 'text-purple-700' : 'text-black'}`}>{data_loss}h</span>
          </div>
        </motion.div>

        {/* Narrative Box */}
        <motion.div variants={item} className="comic-box bg-white border-4 border-black p-6 md:p-8 mb-8 shadow-[8px_8px_0px_#000]">
          <h3 className="font-comic text-2xl font-black text-black uppercase mb-4 border-b-3 border-black pb-2 tracking-wider">
            EXECUTIVE BOARD SUMMARY
          </h3>
          <div className="font-sans font-bold text-slate-900 text-base md:text-lg leading-relaxed space-y-4 whitespace-pre-wrap bg-yellow-100 p-4 border-2 border-black shadow-[3px_3px_0px_#000]">
            {endingDescription}
          </div>
        </motion.div>

        {/* Action Button */}
        <motion.div variants={item} className="flex justify-center pb-6">
          <button 
            onClick={onRestart}
            className="comic-button flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-black border-4 border-black px-10 py-5 text-2xl font-comic font-black tracking-wider uppercase shadow-[6px_6px_0px_#000]"
          >
            <RefreshCw className="w-6 h-6 stroke-[3]" />
            RESTART SIMULATION!
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}


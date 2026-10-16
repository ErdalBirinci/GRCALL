import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bug, ShieldAlert, CheckCircle2, Wrench, AlertTriangle, Code2, Server, Lock, Info } from 'lucide-react';
import { useToast } from '../lib/ToastContext';
import { SAQType, filterRequirements } from '../lib/pciDb';

interface Vulnerability {
  id: string;
  desc: string;
  severity: 'Critical' | 'Medium' | 'Low';
  cost: number;
  req: string;
  rationale: string;
}

interface AppItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  vulns: Vulnerability[];
}

const APPS: AppItem[] = [
  {
    id: 'app1',
    name: 'Shopping Cart Plugin',
    icon: <Code2 size={20} />,
    vulns: [
      { 
        id: 'v1', 
        desc: 'Input validation disabled (XSS/SQLi risk)', 
        severity: 'Critical', 
        cost: 3500, 
        req: 'Req 6.2', 
        rationale: 'OWASP Top 10 vulnerability. Must protect against injection attacks to prevent PAN extraction.' 
      },
      { 
        id: 'v2', 
        desc: 'Verbose stack traces displayed to users', 
        severity: 'Low', 
        cost: 800, 
        req: 'Req 6.5', 
        rationale: 'Information leakage can help attackers map the underlying architecture.' 
      }
    ]
  },
  {
    id: 'app2',
    name: 'Payment Gateway API',
    icon: <Server size={20} />,
    vulns: [
      { 
        id: 'v3', 
        desc: 'Outdated TLS 1.0 Enabled', 
        severity: 'Critical', 
        cost: 4000, 
        req: 'Req 4.2', 
        rationale: 'Weak cryptography must not be used to protect transmission of cardholder data.' 
      },
      { 
        id: 'v4', 
        desc: 'No rate limiting on checkout endpoints', 
        severity: 'Medium', 
        cost: 1500, 
        req: 'Best Practice', 
        rationale: 'Allows brute-force card testing (BIN attacks) by malicious botnets.' 
      }
    ]
  },
  {
    id: 'app3',
    name: 'Admin Login Portal',
    icon: <Lock size={20} />,
    vulns: [
      { 
        id: 'v5', 
        desc: 'Default vendor password: admin/admin', 
        severity: 'Critical', 
        cost: 1200, 
        req: 'Req 2.1', 
        rationale: 'Always change vendor-supplied defaults and remove unnecessary default accounts before installing.' 
      },
      { 
        id: 'v6', 
        desc: 'Session timeout set to 24 hours', 
        severity: 'Medium', 
        cost: 1000, 
        req: 'Req 8.2', 
        rationale: 'Idle sessions must time out after 15 minutes of inactivity to prevent unauthorized access.' 
      }
    ]
  }
];

export function Phase3Patching({ 
  saqType,
  budget, 
  onSpend, 
  onComplete 
}: { 
  saqType: SAQType;
  budget: number; 
  onSpend: (amount: number) => void; 
  onComplete: (score: number) => void; 
}) {
  const [fixedItems, setFixedItems] = useState<string[]>([]);
  const [errorId, setErrorId] = useState<string | null>(null);
  const { addToast } = useToast();

  const activeApps = React.useMemo(() => filterRequirements(saqType, APPS, 'apps'), [saqType]);

  const totalCritical = activeApps.flatMap(a => a.vulns).filter(v => v.severity === 'Critical').length;
  const criticalFixed = activeApps.flatMap(a => a.vulns).filter(v => v.severity === 'Critical' && fixedItems.includes(v.id)).length;
  const isComplete = criticalFixed === totalCritical;

  const handleFix = (vuln: Vulnerability) => {
    if (fixedItems.includes(vuln.id)) return;
    
    if (budget >= vuln.cost) {
      onSpend(vuln.cost);
      setFixedItems(prev => [...prev, vuln.id]);
      addToast(`Patch deployed for ${vuln.id.toUpperCase()}`);
    } else {
      setErrorId(vuln.id);
      setTimeout(() => setErrorId(null), 1500);
    }
  };

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000]">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b-4 border-black pb-4 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-400 border-4 border-black text-black rounded-xl shadow-[4px_4px_0px_0px_#000]">
            <Bug size={32} />
          </div>
          <div>
            <h3 className="text-3xl font-black text-black uppercase tracking-wide">Code Review & Patch Management</h3>
            <p className="text-lg font-bold text-slate-600">Fix critical OWASP vulnerabilities and misconfigurations (Req 2 & 6).</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6 bg-white p-4 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_#000]">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-black uppercase tracking-wider mb-1">Critical Patches</span>
            <div className="flex items-center gap-2">
              <span className={`text-3xl font-black ${isComplete ? 'text-green-500' : 'text-rose-500'}`}>
                {criticalFixed}
              </span>
              <span className="text-xl font-bold text-slate-400">/ {totalCritical}</span>
            </div>
          </div>
          {isComplete && <CheckCircle2 className="text-green-500" size={32} strokeWidth={3} />}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 flex flex-col lg:flex-row gap-6 pb-20">
        {activeApps.map(app => (
          <div key={app.id} className="flex-1 bg-white border-4 border-black rounded-2xl p-6 flex flex-col gap-6 shadow-[6px_6px_0px_0px_#000]">
            <div className="flex items-center gap-4 border-b-4 border-black pb-4">
              <div className="w-12 h-12 rounded-xl border-4 border-black bg-slate-800 text-white flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
                {app.icon}
              </div>
              <h4 className="text-2xl font-black text-black uppercase tracking-wide">{app.name}</h4>
            </div>

            <div className="flex flex-col gap-6 flex-1">
              {app.vulns.map(vuln => {
                const isFixed = fixedItems.includes(vuln.id);
                const isError = errorId === vuln.id;

                return (
                  <motion.div 
                    key={vuln.id}
                    layout
                    className={`relative p-5 rounded-xl border-4 transition-colors shadow-[4px_4px_0px_0px_#000] ${
                      isFixed ? 'bg-green-300 border-black' : 
                      isError ? 'bg-rose-300 border-black' : 
                      'bg-white border-black hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000]'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3 gap-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className={`px-3 py-1 rounded-lg text-sm font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#000] ${
                          vuln.severity === 'Critical' ? 'bg-rose-500 text-white' :
                          vuln.severity === 'Medium' ? 'bg-yellow-400 text-black' :
                          'bg-cyan-400 text-black'
                        }`}>
                          {vuln.severity}
                        </span>
                        <span className="px-3 py-1 rounded-lg text-sm font-bold text-black bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                          {vuln.req}
                        </span>
                      </div>
                      <span className="text-lg font-black text-black bg-white px-3 py-1 rounded border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                        ${vuln.cost.toLocaleString()}
                      </span>
                    </div>

                    <p className={`text-lg font-bold mb-4 ${isFixed ? 'text-slate-600 line-through' : 'text-black'}`}>
                      {vuln.desc}
                    </p>

                    <div className="flex items-start gap-3 text-sm font-bold text-slate-800 mb-5 bg-white p-3 rounded-xl border-2 border-black">
                      <Info size={18} className="shrink-0 text-cyan-500 mt-0.5" />
                      <p className="leading-tight">{vuln.rationale}</p>
                    </div>

                    {isFixed ? (
                      <div className="w-full py-3 bg-green-400 text-black rounded-xl flex items-center justify-center gap-3 text-lg font-bold border-4 border-black shadow-[2px_2px_0px_0px_#000]">
                        <CheckCircle2 size={24} strokeWidth={3} />
                        Patched & Verified
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleFix(vuln)}
                        className={`w-full py-3 rounded-xl flex items-center justify-center gap-3 text-lg font-bold transition-transform active:shadow-none active:translate-y-1 active:translate-x-1 border-4 shadow-[4px_4px_0px_0px_#000] ${
                          isError 
                            ? 'bg-rose-500 text-white border-black' 
                            : 'bg-purple-500 hover:bg-purple-400 text-white border-black'
                        }`}
                      >
                        <Wrench size={20} strokeWidth={3} />
                        {isError ? 'Insufficient Budget!' : 'Deploy Patch'}
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {isComplete && (
        <motion.div 
          initial={{ opacity: 0, y: 20, x: "-50%", rotate: 2 }}
          animate={{ opacity: 1, y: 0, x: "-50%", rotate: 2 }}
          className="absolute bottom-6 left-1/2 bg-white text-black px-8 py-6 rounded-2xl shadow-[8px_8px_0px_0px_#000] flex items-center gap-6 z-50 border-4 border-black"
        >
          <div className="text-left">
            <h4 className="font-black text-3xl uppercase">Phase 3 Complete!</h4>
            <p className="text-lg font-bold text-slate-600">Critical systems are secured.</p>
          </div>
          <button 
            onClick={() => onComplete(20)} 
            className="px-6 py-3 bg-cyan-400 text-black border-4 border-black rounded-xl font-bold shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all whitespace-nowrap uppercase text-xl"
          >
            Complete Phase
          </button>
        </motion.div>
      )}
    </div>
  );
}

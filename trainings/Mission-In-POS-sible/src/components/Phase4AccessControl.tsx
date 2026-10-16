import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, ShieldAlert, CheckCircle2, AlertCircle, ShieldCheck, Key, Fingerprint, DoorOpen } from 'lucide-react';
import { useToast } from '../lib/ToastContext';
import { SAQType, filterRequirements } from '../lib/pciDb';

type Permission = 'cde' | 'mfa' | 'physical';

interface Persona {
  id: string;
  name: string;
  role: string;
  description: string;
  ideal: Record<Permission, boolean>;
  feedback: Record<Permission, { success: string; fail: string }>;
}

const PERSONAS: Persona[] = [
  {
    id: 'p1',
    name: 'Alex',
    role: 'Cashier',
    description: 'Processes in-store transactions via the Point of Sale (POS) terminal.',
    ideal: { cde: false, mfa: false, physical: false },
    feedback: {
      cde: { success: 'Correct. Cashiers only need access to the POS application, not general CDE backend systems.', fail: 'Violation! Cashiers do not need logical access to the broader CDE (Req 7).' },
      mfa: { success: 'MFA is not strictly required for non-administrative console access like a POS terminal.', fail: 'While good for security, MFA at a busy POS terminal might disrupt business and is not strictly required by PCI DSS.' },
      physical: { success: 'Correct. Cashiers have no business in the server room.', fail: 'Violation! Cashiers must not have physical access to systems storing PAN (Req 9).' }
    }
  },
  {
    id: 'p2',
    name: 'Taylor',
    role: 'Database Admin',
    description: 'Manages the primary PAN database and performs administrative tasks.',
    ideal: { cde: true, mfa: true, physical: true },
    feedback: {
      cde: { success: 'Correct. The DBA needs access to the CDE to manage the database.', fail: 'The DBA cannot perform their job without CDE access!' },
      mfa: { success: 'Correct! All administrative access to the CDE requires MFA (Req 8.4).', fail: 'Critical Violation! Administrative access without MFA is highly vulnerable (Req 8.4).' },
      physical: { success: 'Correct. DBAs typically need physical access to database servers.', fail: 'DBAs may need to physically maintain the database servers.' }
    }
  },
  {
    id: 'p3',
    name: 'Jordan',
    role: 'Marketing Manager',
    description: 'Analyzes customer purchasing trends and runs marketing campaigns.',
    ideal: { cde: false, mfa: false, physical: false },
    feedback: {
      cde: { success: 'Correct. Marketing does not need access to the CDE or actual PANs (Req 7).', fail: 'Critical Violation! Marketing has no business need to access raw PAN data in the CDE (Req 7).' },
      mfa: { success: 'Since they lack CDE access, PCI DSS does not mandate MFA for their general corporate access.', fail: 'MFA is great, but irrelevant for PCI scope since they should not have CDE access.' },
      physical: { success: 'Correct. Marketing does not need server room access.', fail: 'Violation! Marketing must not have physical access to the CDE (Req 9).' }
    }
  },
  {
    id: 'p4',
    name: 'Sam',
    role: 'External Vendor',
    description: 'Provides remote IT support and maintenance for the CDE servers.',
    ideal: { cde: true, mfa: true, physical: false },
    feedback: {
      cde: { success: 'Correct. The vendor needs logical access to perform support duties.', fail: 'The vendor cannot perform remote support without access.' },
      mfa: { success: 'Correct! All remote access to the CDE MUST require MFA (Req 8.4).', fail: 'Critical Violation! Remote vendor access without MFA is a massive security risk (Req 8.4).' },
      physical: { success: 'Correct. Remote vendors should not have unescorted physical access (Req 9).', fail: 'Violation! Remote vendors do not need physical access, and if they do, it must be strictly monitored.' }
    }
  }
];

export function Phase4AccessControl({ saqType, onComplete }: { saqType: SAQType, onComplete: (score: number) => void }) {
  const activePersonas = React.useMemo(() => filterRequirements(saqType, PERSONAS, 'personas'), [saqType]);

  const [permissions, setPermissions] = useState<Record<string, Record<Permission, boolean>>>(() => {
    const initial: Record<string, Record<Permission, boolean>> = {};
    activePersonas.forEach(p => {
      initial[p.id] = { cde: false, mfa: false, physical: false };
    });
    return initial;
  });

  const [evaluated, setEvaluated] = useState(false);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const { addToast } = useToast();

  const togglePermission = (personaId: string, perm: Permission) => {
    if (evaluated) return;
    setPermissions(prev => ({
      ...prev,
      [personaId]: {
        ...prev[personaId],
        [perm]: !prev[personaId][perm]
      }
    }));
  };

  const handleEvaluate = () => {
    let currentScore = 0;
    let currentErrors: string[] = [];

    activePersonas.forEach(p => {
      const pPerms = permissions[p.id];
      
      // Critical PCI Violations
      if (p.role === 'Marketing Manager' && pPerms.cde) {
        currentErrors.push(`${p.role}: Has CDE access (Violation of Least Privilege)`);
      }
      if (p.role === 'Database Admin' && !pPerms.mfa && pPerms.cde) {
        currentErrors.push(`${p.role}: Admin access without MFA`);
      }
      if (p.role === 'External Vendor' && !pPerms.mfa && pPerms.cde) {
        currentErrors.push(`${p.role}: Remote access without MFA`);
      }
      if (p.role === 'Cashier' && pPerms.physical) {
        currentErrors.push(`${p.role}: Has Physical Server access`);
      }
      if (p.role === 'Marketing Manager' && pPerms.physical) {
         currentErrors.push(`${p.role}: Has Physical Server access`);
      }
      if (p.role === 'External Vendor' && pPerms.physical) {
         currentErrors.push(`${p.role}: Remote vendor has physical access`);
      }

      // Calculate score based on exact matches
      if (pPerms.cde === p.ideal.cde) currentScore += 5;
      if (pPerms.mfa === p.ideal.mfa) currentScore += 5;
      if (pPerms.physical === p.ideal.physical) currentScore += 5;
    });

    if (currentErrors.length === 0) {
      addToast("All Access Controls securely configured!");
    }

    setScore(currentScore);
    setErrors(currentErrors);
    setEvaluated(true);
  };

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000]">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b-4 border-black pb-4 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-pink-400 border-4 border-black text-black rounded-xl shadow-[4px_4px_0px_0px_#000]">
            <Users size={32} />
          </div>
          <div>
            <h3 className="text-3xl font-black text-black uppercase tracking-wide">Employee Directory (RBAC)</h3>
            <p className="text-lg font-bold text-slate-600">Apply Least Privilege (Req 7) and Strong Authentication (Req 8).</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 flex flex-col gap-6 pb-20">
        {activePersonas.map(p => {
          const pPerms = permissions[p.id];
          
          return (
            <div key={p.id} className="bg-white border-4 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] flex flex-col md:flex-row gap-6 justify-between transition-colors hover:shadow-[6px_6px_0px_0px_#000] hover:-translate-y-1 hover:-translate-x-1">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-2xl font-black text-black uppercase">{p.name}</h4>
                  <span className="text-sm font-bold px-2 py-1 bg-white text-black rounded-lg border-2 border-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">{p.role}</span>
                </div>
                <p className="text-lg font-bold text-slate-700 mb-4">{p.description}</p>
                
                {evaluated && (
                  <div className="flex flex-col gap-3 mt-4">
                    <FeedbackBadge 
                      label="CDE Access" 
                      success={pPerms.cde === p.ideal.cde} 
                      text={pPerms.cde === p.ideal.cde ? p.feedback.cde.success : p.feedback.cde.fail} 
                    />
                    <FeedbackBadge 
                      label="MFA" 
                      success={pPerms.mfa === p.ideal.mfa} 
                      text={pPerms.mfa === p.ideal.mfa ? p.feedback.mfa.success : p.feedback.mfa.fail} 
                    />
                    <FeedbackBadge 
                      label="Physical" 
                      success={pPerms.physical === p.ideal.physical} 
                      text={pPerms.physical === p.ideal.physical ? p.feedback.physical.success : p.feedback.physical.fail} 
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-4 w-full md:w-64 shrink-0">
                <ToggleBtn 
                  icon={<Key size={20} />} 
                  label="Access to CDE" 
                  active={pPerms.cde} 
                  onClick={() => togglePermission(p.id, 'cde')} 
                  disabled={evaluated}
                />
                <ToggleBtn 
                  icon={<Fingerprint size={20} />} 
                  label="MFA Required" 
                  active={pPerms.mfa} 
                  onClick={() => togglePermission(p.id, 'mfa')} 
                  disabled={evaluated}
                />
                <ToggleBtn 
                  icon={<DoorOpen size={20} />} 
                  label="Physical Access" 
                  active={pPerms.physical} 
                  onClick={() => togglePermission(p.id, 'physical')} 
                  disabled={evaluated}
                />
              </div>
            </div>
          );
        })}
      </div>

      {!evaluated ? (
        <div className="mt-6 flex justify-end">
          <button 
            onClick={handleEvaluate}
            className="px-8 py-4 bg-pink-500 border-4 border-black text-white rounded-xl text-lg font-black shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all uppercase tracking-widest"
          >
            Apply Access Controls
          </button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20, x: "-50%", rotate: -2 }}
          animate={{ opacity: 1, y: 0, x: "-50%", rotate: -2 }}
          className="absolute bottom-6 left-1/2 bg-white text-black px-8 py-6 rounded-2xl shadow-[8px_8px_0px_0px_#000] flex items-center gap-6 z-50 border-4 border-black"
        >
          <div className="text-left">
            <h4 className="font-black text-3xl uppercase">Phase 4 Complete!</h4>
            {errors.length > 0 ? (
              <p className="text-lg font-bold text-rose-500">Compliance violations detected.</p>
            ) : (
              <p className="text-lg font-bold text-green-500">Perfect Role-Based Access Control!</p>
            )}
          </div>
          <button 
            onClick={() => onComplete(errors.length === 0 ? 20 : 5)} 
            className="px-6 py-3 bg-cyan-400 text-black border-4 border-black rounded-xl font-bold shadow-[4px_4px_0px_0px_#000] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all whitespace-nowrap uppercase text-xl"
          >
            Complete Phase
          </button>
        </motion.div>
      )}
    </div>
  );
}

function ToggleBtn({ icon, label, active, onClick, disabled }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void, disabled: boolean }) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-between px-4 py-3 rounded-xl border-4 transition-all shadow-[2px_2px_0px_0px_#000] ${
        active 
          ? 'bg-pink-400 text-black border-black' 
          : 'bg-white text-slate-500 border-black hover:bg-slate-100'
      } ${disabled && !active ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="flex items-center gap-3 font-bold text-sm">
        <span className={active ? 'text-black' : 'text-slate-500'}>{icon}</span>
        {label}
      </div>
      <div className={`w-12 h-6 rounded-full border-2 border-black p-0.5 transition-colors ${active ? 'bg-black' : 'bg-slate-300'}`}>
        <div className={`w-4 h-4 rounded-full bg-white border-2 border-black transition-transform ${active ? 'translate-x-6' : 'translate-x-0'}`} />
      </div>
    </button>
  );
}

function FeedbackBadge({ label, success, text }: { label: string, success: boolean, text: string }) {
  return (
    <div className={`p-3 rounded-xl font-bold text-sm border-4 flex items-start gap-3 shadow-[2px_2px_0px_0px_#000] ${
      success ? 'bg-green-300 text-black border-black' : 'bg-rose-300 text-black border-black'
    }`}>
      <div className="mt-0.5 shrink-0">
        {success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
      </div>
      <div>
        <span className="font-black uppercase block mb-1">{label}</span>
        <span className="font-bold opacity-90 text-sm">{text}</span>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Database, Receipt, Globe, Monitor, BarChart3, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useToast } from '../lib/ToastContext';
import { SAQType, filterRequirements } from '../lib/pciDb';

type Method = 'Plaintext' | 'Truncation' | 'Tokenization' | 'AES-256' | 'SHA-256' | '';

interface Flow {
  id: string;
  name: string;
  icon: React.ReactNode;
  validMethods: Method[];
  feedback: Record<Method, string>;
}

const METHODS: Method[] = ['Plaintext', 'Truncation', 'Tokenization', 'AES-256', 'SHA-256'];

const DATA_FLOWS: Flow[] = [
  {
    id: 'f1',
    name: 'Primary Database Storage',
    icon: <Database size={20} />,
    validMethods: ['Tokenization', 'AES-256', 'SHA-256'],
    feedback: {
      'Plaintext': 'Critical violation! Requirement 3 explicitly forbids storing PAN in plaintext.',
      'Truncation': 'Truncation is valid for storage if the full PAN is never needed, but typically Tokenization or Encryption is preferred for primary databases.',
      'Tokenization': 'Excellent! Replacing the PAN with a surrogate token reduces your CDE scope.',
      'AES-256': 'Great choice! Strong cryptography renders the PAN unreadable without the key.',
      'SHA-256': 'Valid! Strong one-way hashing is acceptable if you only need to verify the PAN exists.',
      '': ''
    }
  },
  {
    id: 'f2',
    name: 'Printed Customer Receipt',
    icon: <Receipt size={20} />,
    validMethods: ['Truncation'],
    feedback: {
      'Plaintext': 'Violation! Requirement 3.3 limits PAN display to maximum first 6 and last 4 digits.',
      'Truncation': 'Perfect! Masking the PAN ensures only the necessary digits (e.g., last 4) are printed.',
      'Tokenization': 'A printed token is useless to the customer. They need to see a truncated version of their card.',
      'AES-256': 'Customers cannot read encrypted text! Truncation is required here.',
      'SHA-256': 'Hashes are unreadable for customers confirming their purchase. Use Truncation.',
      '': ''
    }
  },
  {
    id: 'f3',
    name: 'Transmission via Internet',
    icon: <Globe size={20} />,
    validMethods: ['AES-256'],
    feedback: {
      'Plaintext': 'Critical violation! Requirement 4 requires strong cryptography during transmission over open networks.',
      'Truncation': 'Truncation is for display/storage. During transmission, the full PAN must be protected via encryption.',
      'Tokenization': 'While the token is safe, if you are transmitting the actual PAN to the processor, it must be encrypted.',
      'AES-256': 'Secure! TLS/AES-256 ensures the data cannot be intercepted and read in transit.',
      'SHA-256': 'You cannot authorize a payment with a hash. The processor needs the encrypted full PAN.',
      '': ''
    }
  },
  {
    id: 'f4',
    name: 'Call Center Agent Screen',
    icon: <Monitor size={20} />,
    validMethods: ['Truncation'],
    feedback: {
      'Plaintext': 'Violation! Agents should only see the full PAN if they have a legitimate business need (Req 3.3).',
      'Truncation': 'Correct! Masking the PAN on screens protects it from shoulder surfing or unauthorized agent access.',
      'Tokenization': 'The agent usually needs to verify the card with the customer using the last 4 digits.',
      'AES-256': 'Encrypted text is meaningless to the agent. Masking/Truncation is the right approach.',
      'SHA-256': 'A hash is meaningless to the agent. Masking/Truncation is the right approach.',
      '': ''
    }
  },
  {
    id: 'f5',
    name: 'Data Analytics Warehouse',
    icon: <BarChart3 size={20} />,
    validMethods: ['Tokenization', 'SHA-256'],
    feedback: {
      'Plaintext': 'Violation! Analytics systems do not need the actual PAN and are often less secure.',
      'Truncation': 'Acceptable, but Tokenization is usually better for tracking unique customers across systems.',
      'Tokenization': 'Perfect! Tokens allow analytics to track customer behavior without exposing the actual PAN.',
      'AES-256': 'Encryption is risky here, as the warehouse might get access to the decryption keys.',
      'SHA-256': 'Great! Hashing allows you to uniquely identify a card for analytics without exposing the PAN.',
      '': ''
    }
  }
];

export function Phase2Protecting({ saqType, onComplete }: { saqType: SAQType, onComplete: (score: number) => void }) {
  const [selections, setSelections] = useState<Record<string, Method>>({});
  const { addToast } = useToast();

  const activeFlows = React.useMemo(() => filterRequirements(saqType, DATA_FLOWS, 'flows'), [saqType]);

  const handleSelect = (flowId: string, method: Method) => {
    setSelections(prev => ({ ...prev, [flowId]: method }));
    
    const flow = activeFlows.find(f => f.id === flowId);
    if (flow && flow.validMethods.includes(method)) {
      addToast(`${flow.name} protection approved.`);
    }
  };

  const isComplete = activeFlows.every(flow => {
    const selected = selections[flow.id];
    return selected && flow.validMethods.includes(selected);
  });

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_#000]">
      <div className="flex items-center gap-4 mb-6 border-b-4 border-black pb-4">
        <div className="p-3 bg-cyan-400 border-4 border-black text-black rounded-xl shadow-[4px_4px_0px_0px_#000]">
          <ShieldCheck size={32} />
        </div>
        <div>
          <h3 className="text-3xl font-black text-black uppercase tracking-wide">Data Flow Analyzer</h3>
          <p className="text-lg font-bold text-slate-600">Select the correct PAN protection method for each business process.</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-6 pb-20">
        {activeFlows.map((flow) => {
          const selectedMethod = selections[flow.id] || '';
          const isCorrect = selectedMethod ? flow.validMethods.includes(selectedMethod) : null;

          return (
            <motion.div 
              key={flow.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-5 rounded-2xl border-4 transition-all shadow-[4px_4px_0px_0px_#000] ${
                isCorrect === true ? 'bg-green-300 border-black' : 
                isCorrect === false ? 'bg-rose-300 border-black' : 
                'bg-white border-black hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000]'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl border-4 border-black flex items-center justify-center text-white shadow-[2px_2px_0px_0px_#000] ${
                    isCorrect === true ? 'bg-green-500' : 
                    isCorrect === false ? 'bg-rose-500' : 
                    'bg-slate-800'
                  }`}>
                    {flow.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-black uppercase tracking-wide">{flow.name}</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <select 
                    className={`flex-1 md:w-48 p-3 rounded-xl text-sm font-bold border-4 border-black outline-none cursor-pointer transition-colors shadow-[2px_2px_0px_0px_#000] ${
                      isCorrect === true ? 'bg-green-400 text-black' : 
                      isCorrect === false ? 'bg-rose-400 text-black' : 
                      'bg-yellow-400 text-black hover:bg-yellow-300'
                    }`}
                    value={selectedMethod}
                    onChange={(e) => handleSelect(flow.id, e.target.value as Method)}
                  >
                    <option value="" disabled>Select Method...</option>
                    {METHODS.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  
                  <div className="w-8 flex justify-center">
                    {isCorrect === true && <CheckCircle2 className="text-green-600" size={28} strokeWidth={3} />}
                    {isCorrect === false && <AlertCircle className="text-rose-600" size={28} strokeWidth={3} />}
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {selectedMethod && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`p-4 border-4 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl text-sm font-bold leading-relaxed flex items-start gap-3 bg-white`}>
                      <div className="mt-0.5">
                        {isCorrect ? <ShieldCheck size={20} className="text-green-600" /> : <AlertCircle size={20} className="text-rose-600" />}
                      </div>
                      <p className="text-black">{flow.feedback[selectedMethod as Method]}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {isComplete && (
        <motion.div 
          initial={{ opacity: 0, y: 20, x: "-50%", rotate: -2 }}
          animate={{ opacity: 1, y: 0, x: "-50%", rotate: -2 }}
          className="absolute bottom-6 left-1/2 bg-white text-black px-8 py-6 rounded-2xl shadow-[8px_8px_0px_0px_#000] flex items-center gap-6 z-50 border-4 border-black"
        >
          <div className="text-left">
            <h4 className="font-black text-3xl uppercase">Phase 2 Complete!</h4>
            <p className="text-lg font-bold text-slate-600">Account data is well protected.</p>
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

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, CheckCircle, AlertTriangle, Scale, ArrowRight, ArrowLeft } from 'lucide-react';

export interface PolicySandboxOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onPassAudit: () => void;
}

interface Clause {
  id: string;
  text: string;
  isValid: boolean;
}

const ALL_CLAUSES: Clause[] = [
  { id: 'c1', text: 'Process data only on documented instructions from the Controller.', isValid: true },
  { id: 'c2', text: 'Ensure personnel processing data are subject to confidentiality obligations.', isValid: true },
  { id: 'c3', text: 'Implement appropriate technical and organizational security measures.', isValid: true },
  { id: 'c4', text: 'Assist Controller with data subject rights requests.', isValid: true },
  { id: 'c5', text: 'Delete or return all personal data at the end of the contract.', isValid: true },
  { id: 'c6', text: 'Processor may use data to train their own AI models without permission.', isValid: false },
  { id: 'c7', text: 'Processor can engage sub-processors without prior written authorization.', isValid: false },
  { id: 'c8', text: 'Processor liability is capped at $50 for any data breaches.', isValid: false },
  { id: 'c9', text: 'Data will be retained indefinitely for analytics.', isValid: false },
];

export const PolicySandboxOverlay: React.FC<PolicySandboxOverlayProps> = ({ isOpen, onClose, onPassAudit }) => {
  const [availableClauses, setAvailableClauses] = useState<Clause[]>([...ALL_CLAUSES].sort(() => Math.random() - 0.5));
  const [selectedClauses, setSelectedClauses] = useState<Clause[]>([]);
  const [auditResult, setAuditResult] = useState<'none' | 'pass' | 'fail_missing' | 'fail_invalid'>('none');

  // Reset state when opened
  React.useEffect(() => {
    if (isOpen) {
      setAvailableClauses([...ALL_CLAUSES].sort(() => Math.random() - 0.5));
      setSelectedClauses([]);
      setAuditResult('none');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const moveToSelected = (clause: Clause) => {
    setAvailableClauses(prev => prev.filter(c => c.id !== clause.id));
    setSelectedClauses(prev => [...prev, clause]);
    setAuditResult('none');
  };

  const moveToAvailable = (clause: Clause) => {
    setSelectedClauses(prev => prev.filter(c => c.id !== clause.id));
    setAvailableClauses(prev => [...prev, clause]);
    setAuditResult('none');
  };

  const runAudit = () => {
    const hasInvalid = selectedClauses.some(c => !c.isValid);
    const validCount = selectedClauses.filter(c => c.isValid).length;
    const totalValidNeeded = ALL_CLAUSES.filter(c => c.isValid).length;

    if (hasInvalid) {
      setAuditResult('fail_invalid');
    } else if (validCount < totalValidNeeded) {
      setAuditResult('fail_missing');
    } else {
      setAuditResult('pass');
      onPassAudit();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white comic-border-lg w-full max-w-6xl max-h-[95vh] flex flex-col relative shadow-[16px_16px_0_0_#000]"
          >
            <button
              onClick={onClose}
              className="absolute -top-4 -right-4 bg-red-500 text-white p-2 comic-border hover:bg-red-600 hover:scale-110 transition-all z-10"
            >
              <X size={24} />
            </button>

            <div className="bg-black text-white p-6 comic-border-b flex items-center gap-4 shrink-0">
              <Scale size={32} className="text-[#FFF100]" />
              <div>
                <h2 className="impact-text text-3xl md:text-4xl tracking-wider uppercase leading-none">Policy Sandbox</h2>
                <p className="font-sans text-gray-300 font-bold mt-1">Draft a compliant Data Processing Agreement (DPA)</p>
              </div>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col md:flex-row p-6 gap-6 bg-[#FFFBEB]">
              {/* Available Clauses */}
              <div className="flex-1 flex flex-col border-4 border-black bg-white shadow-[8px_8px_0_0_#000]">
                <div className="bg-gray-200 p-3 border-b-4 border-black">
                  <h3 className="impact-text text-xl">Clause Library</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {availableClauses.length === 0 && (
                    <p className="text-gray-500 text-center font-bold font-sans py-8">No more clauses.</p>
                  )}
                  <AnimatePresence>
                    {availableClauses.map(clause => (
                      <motion.div
                        key={clause.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => moveToSelected(clause)}
                        className="bg-[#FFF100] border-2 border-black p-3 cursor-pointer hover:bg-yellow-300 hover:scale-[1.02] transition-transform flex items-center justify-between group"
                      >
                        <p className="font-sans font-bold text-sm text-black pr-2">{clause.text}</p>
                        <ArrowRight size={20} className="text-black opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col justify-center items-center gap-4 shrink-0">
                <button 
                  onClick={runAudit}
                  className="bg-[#FF6600] text-white p-4 comic-border impact-text text-2xl tracking-widest hover:bg-black hover:text-[#FF6600] transition-colors transform hover:scale-105"
                >
                  RUN AUDIT
                </button>
              </div>

              {/* Selected Clauses */}
              <div className="flex-1 flex flex-col border-4 border-black bg-white shadow-[8px_8px_0_0_#000]">
                <div className="bg-black text-white p-3 border-b-4 border-black flex justify-between items-center">
                  <h3 className="impact-text text-xl flex items-center gap-2"><FileText size={20}/> Your Agreement</h3>
                  <span className="font-sans font-bold text-xs bg-[#FF6600] px-2 py-1 comic-border text-black">{selectedClauses.length} Clauses</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                  {selectedClauses.length === 0 && (
                    <div className="h-full flex items-center justify-center">
                      <p className="text-gray-400 font-bold font-sans text-center border-2 border-dashed border-gray-300 p-8">
                        Click clauses in the library to add them to your agreement.
                      </p>
                    </div>
                  )}
                  <AnimatePresence>
                    {selectedClauses.map(clause => (
                      <motion.div
                        key={clause.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => moveToAvailable(clause)}
                        className="bg-white border-2 border-black p-3 cursor-pointer hover:bg-gray-100 hover:scale-[1.02] transition-transform flex items-center justify-between group"
                      >
                        <ArrowLeft size={20} className="text-black opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        <p className="font-sans font-bold text-sm text-black pl-2 text-right">{clause.text}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Audit Feedback */}
            <AnimatePresence>
              {auditResult !== 'none' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className={`p-6 border-t-8 border-black shrink-0 ${
                    auditResult === 'pass' ? 'bg-green-400' : 'bg-red-500'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {auditResult === 'pass' ? (
                      <CheckCircle size={40} className="text-black shrink-0" />
                    ) : (
                      <AlertTriangle size={40} className="text-white shrink-0" />
                    )}
                    <div>
                      <h3 className={`impact-text text-3xl mb-2 ${auditResult === 'pass' ? 'text-black' : 'text-white'}`}>
                        {auditResult === 'pass' ? 'AUDIT PASSED!' : 'AUDIT FAILED!'}
                      </h3>
                      <p className={`font-sans font-bold text-lg ${auditResult === 'pass' ? 'text-gray-900' : 'text-white'}`}>
                        {auditResult === 'pass' 
                          ? 'Excellent work! You have constructed a fully compliant Data Processing Agreement under Article 28.'
                          : auditResult === 'fail_invalid'
                            ? 'Your agreement contains non-compliant or high-risk clauses. Remove them!'
                            : 'Your agreement is missing mandatory clauses required by Article 28. Keep adding!'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

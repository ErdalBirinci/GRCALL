import React, { useRef, useState } from 'react';
import { GameState } from '../types';
import { ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { CertificateTemplate } from './CertificateTemplate';
import { Download } from 'lucide-react';

interface Props {
  state: GameState;
  onRestart: () => void;
}

export function FinalAuditReport({ state, onRestart }: Props) {
  const [name, setName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false
      });
      
      const imgData = canvas.toDataURL('image/png');
      // A4 landscape is 297x210 mm
      // But let's just make the PDF match the canvas aspect ratio
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [800, 600]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, 800, 600);
      pdf.save('CloudComply-Certified-Expert.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="absolute inset-0 z-50 bg-slate-100 flex flex-col p-4 sm:p-6 lg:p-8 animate-fade-in overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full comic-panel overflow-hidden my-auto">
        
        <div className="bg-slate-900 p-8 text-white relative overflow-hidden flex items-center justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-black tracking-tight flex items-center gap-3 font-display">
              <FileText className="w-8 h-8 text-emerald-400" />
              Final Audit Report
            </h2>
            <p className="text-slate-600 mt-2 font-medium">Compliance Readiness Summary</p>
          </div>
          <div className="relative z-10 hidden sm:block text-right">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full font-mono text-sm font-bold border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" />
              STATUS: COMPLIANT
            </div>
          </div>
        </div>

        <div className="p-8">
          <p className="text-gray-900 mb-8 leading-relaxed">
            You have successfully completed all incident response and remediation scenarios. Your actions have brought the organization into compliance with multiple critical GRC frameworks. Below is a detailed summary of your administrative and technical remediations.
          </p>

          <div className="space-y-6">
            {/* Action 1 */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-yellow-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black mb-1">Enforced MFA for Privileged Accounts</h3>
                  <p className="text-sm text-gray-900 mb-4">Secured the tenant against credential compromise attacks by configuring and deploying Conditional Access Policies.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">CIS M365 (1.1.1)</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">SOC 2 (CC6.3)</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">ISO 27001 (A.9.4.2)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action 2 */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-yellow-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black mb-1">Remediated Cloud Infrastructure Data Leak</h3>
                  <p className="text-sm text-gray-900 mb-4">Discovered and rotated exposed AWS API keys and locked down S3 bucket public read access to stop an active data leak.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">OWASP Top 10 (A01:2021)</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">SOC 2 (CC6.1 & CC6.6)</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">ISO 27001 (A.14.2.5)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action 3 */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-yellow-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black mb-1">Secured Infrastructure-as-Code (IaC)</h3>
                  <p className="text-sm text-gray-900 mb-4">Modified IaC templates to disable public access by default and enforced encryption at rest for processing environments.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">GDPR Art. 25 & 32</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">ISO 27001 (A.10.1.1)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action 4 */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-yellow-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black mb-1">Contained Third-Party Supply Chain Breach</h3>
                  <p className="text-sm text-gray-900 mb-4">Revoked compromised OAuth tokens, executed administrative isolation, and properly identified CSIRT notification duties.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">NIS2 (Art. 21 & 23)</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">SOC 2 (CC6.1 & CC6.7)</span>
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-widest rounded-md">ISO 27001 (A.15.1.1)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="p-6 bg-yellow-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Enter your name for certificate..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 sm:w-64 px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isGenerating ? 'Generating...' : (
                <>
                  <Download className="w-4 h-4" />
                  Download Certificate
                </>
              )}
            </button>
          </div>
          <button 
            onClick={onRestart}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition-all"
          >
            Restart Simulation
          </button>
        </div>
      </div>
      <CertificateTemplate 
        ref={certificateRef}
        name={name}
        date={currentDate}
        score={state.sessionPoints}
      />
    </div>
  );
}

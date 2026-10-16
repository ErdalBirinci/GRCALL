import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { FileCheck, Activity, Search, ShieldCheck, Download, Award, AlertTriangle, LayoutDashboard, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { EvidenceStatus } from '../types';

const auditSteps = [
  { id: 1, title: 'Audit Planning & Scope', status: 'completed', desc: 'Signing contract with auditors, schedule, and AIMS scope confirmation.' },
  { id: 2, title: 'Stage 1 (Document Audit)', status: 'completed', desc: 'Desk review of policies, AISIA procedures, and SoA (Statement of Applicability).' },
  { id: 3, title: 'Stage 2 (Field / System Audit)', status: 'current', desc: 'Audit of model datasets, live system monitoring metrics (bias, transparency), and employee interviews.' },
  { id: 4, title: 'Findings & Reporting', status: 'pending', desc: 'Identification of minor/major nonconformities, delivery of the audit report.' },
  { id: 5, title: 'Certification', status: 'pending', desc: 'Closure of CAPAs (if any) that emerged, ISO 42001 certification approval.' },
];

const requirements = [
  { id: 'R1', title: 'Data Management (Clause 8.1)' },
  { id: 'R2', title: 'Model Transparency (Clause 8.2)' },
  { id: 'R3', title: 'Ethical Risk Assessment (Clause 6.1.2)' },
];

interface ExternalAuditProps {
  onComplete?: () => void;
  onGoToDashboard?: () => void;
}

export const ExternalAudit = ({ onComplete, onGoToDashboard }: ExternalAuditProps) => {
  const [activeStep, setActiveStep] = useState(3);
  const [evidenceStatuses, setEvidenceStatuses] = useState<Record<string, EvidenceStatus>>({});

  useEffect(() => {
    if (activeStep === 5 && onComplete) {
      onComplete();
    }
  }, [activeStep, onComplete]);

  const simulateNextStep = () => {
    if (activeStep < 5) setActiveStep(activeStep + 1);
  };

  const handleStatusChange = (id: string, status: EvidenceStatus) => {
    setEvidenceStatuses(prev => ({ ...prev, [id]: status }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-vp-dark">External Audit</h2>
          <p className="text-vp-dark/60 text-sm mt-1">ISO 42001 Certification body audit processes laboratory.</p>
        </div>
        <button 
          onClick={simulateNextStep}
          disabled={activeStep === 5}
          className="bg-vp-dark text-white text-white px-4 py-2 rounded-md text-sm font-semibold shadow-md flex items-center gap-2 hover:bg-slate-900 transition disabled:opacity-50"
        >
          {activeStep === 5 ? <Award className="w-4 h-4 text-emerald-400" /> : <Activity className="w-4 h-4" />}
          {activeStep === 5 ? 'Awaiting Certification' : 'Forward Process (Simulate)'}
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* State Machine Representation */}
        <Card className="lg:col-span-1 border-vp-dark/10 flex flex-col">
          <div className="p-4 border-b border-vp-dark/10 bg-vp-bg/60 rounded-t-xl">
            <h3 className="font-semibold text-vp-dark text-sm uppercase tracking-wide">Certification Process</h3>
          </div>
          <CardContent className="p-6 flex-1 bg-white/60 backdrop-blur-3xl">
            <div className="relative pl-6 border-l w-full border-vp-dark/10 space-y-8 py-2">
              {auditSteps.map((step, idx) => {
                const isActive = step.id === activeStep;
                const isCompleted = step.id < activeStep;
                
                let iconBg = 'bg-vp-bg/80 text-slate-400 border-vp-dark/10';
                if (isCompleted) iconBg = 'bg-vp-teal/100 text-white border-emerald-500';
                if (isActive) iconBg = 'bg-vp-teal/100 text-white border-blue-500 animate-pulse-slow';

                return (
                  <div key={step.id} className="relative">
                    <div className={`absolute -left-[37px] top-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] ${iconBg}`}>
                      {isCompleted ? <FileCheck className="w-4 h-4" /> : step.id}
                    </div>
                    <div className={`transition-opacity ${!isCompleted && !isActive ? 'opacity-50' : 'opacity-100'}`}>
                      <h4 className={`text-sm font-bold ${isActive ? 'text-vp-teal' : 'text-vp-dark'}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-vp-dark/60 mt-1 mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Current State Detailed View */}
        <Card className="lg:col-span-2 border-vp-dark/10 flex flex-col">
          <div className="p-4 border-b border-vp-dark/10 bg-vp-bg/60 rounded-t-xl flex justify-between items-center">
            <h3 className="font-semibold text-vp-dark text-sm uppercase tracking-wide">Live Audit Screen</h3>
            <Badge variant={activeStep < 4 ? 'warning' : activeStep === 4 ? 'danger' : 'success'}>
              STAGE {activeStep} / 5
            </Badge>
          </div>
          <CardContent className="p-6 flex-1 flex flex-col justify-center min-h-[400px]">
            {activeStep === 1 && (
              <div className="text-center space-y-4">
                <Search className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-vp-dark">Application Readiness</h3>
                <p className="text-sm text-vp-dark/60 max-w-sm mx-auto">We are ready to send the Scope and SoA documents to the certification body. Press the "Forward Process" button to start the document audit.</p>
              </div>
            )}
            
            {activeStep === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-vp-teal mb-6 border-b border-emerald-100 pb-4">
                  <ShieldCheck className="w-8 h-8" />
                  <div>
                    <h3 className="text-lg font-bold">Stage 1 is Completing</h3>
                    <p className="text-xs text-emerald-700/70">Desk review of documents is ongoing.</p>
                  </div>
                </div>
                <div className="bg-vp-bg/60 rounded-xl p-4 text-sm border border-vp-dark/10">
                  <p className="font-bold text-vp-dark/90 mb-2">Lead Auditor Notes:</p>
                  <ul className="list-disc pl-5 text-vp-dark/60 space-y-2">
                    <li>Scope document (Clause 4.3): <b>Verified</b></li>
                    <li>Responsible AI Policy (Clause 5.2): <b>Verified</b></li>
                    <li>AISIA Methodology: <span className="text-amber-500">Uncertainty in the risk acceptance threshold. (Will be examined in the field audit).</span></li>
                  </ul>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex w-12 h-12 bg-vp-teal/10 text-vp-teal rounded-full items-center justify-center mb-3">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-vp-dark">Field Audit Checklist</h3>
                </div>
                <div className="bg-white/60 backdrop-blur-3xl border rounded-xl overflow-hidden">
                    {requirements.map((req) => (
                        <div key={req.id} className="flex items-center justify-between p-4 border-b last:border-0 hover:bg-vp-bg/60">
                            <span className="text-sm font-medium text-vp-dark/90">{req.title}</span>
                            <div className="flex gap-2">
                                <button onClick={() => handleStatusChange(req.id, 'Pending')} className={`p-1.5 rounded ${evidenceStatuses[req.id] === 'Pending' ? 'bg-vp-orange/20 text-amber-700' : 'text-slate-400'}`} title="Pending"><Clock className="w-4 h-4" /></button>
                                <button onClick={() => handleStatusChange(req.id, 'Verified')} className={`p-1.5 rounded ${evidenceStatuses[req.id] === 'Verified' ? 'bg-emerald-100 text-emerald-700' : 'text-slate-400'}`} title="Verified"><CheckCircle2 className="w-4 h-4" /></button>
                                <button onClick={() => handleStatusChange(req.id, 'Non-Conforming')} className={`p-1.5 rounded ${evidenceStatuses[req.id] === 'Non-Conforming' ? 'bg-red-100 text-vp-red' : 'text-slate-400'}`} title="Non-Conforming"><XCircle className="w-4 h-4" /></button>
                            </div>
                        </div>
                    ))}
                </div>
              </div>
            )}

            {activeStep === 4 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-vp-orange mb-4 border-b border-amber-100 pb-4">
                  <AlertTriangle className="w-8 h-8" />
                  <div>
                    <h3 className="text-lg font-bold">Closing Meeting and Findings</h3>
                    <p className="text-xs text-amber-700/70">Audit completed, nonconformities reported.</p>
                  </div>
                </div>
                <div className="bg-vp-red/10 rounded-xl p-4 text-sm border border-vp-red/30 mb-4">
                  <p className="font-bold text-vp-red flex items-center gap-2"><Badge variant="danger">Minor Nonconformity</Badge> Clause 7.2 (Competence)</p>
                  <p className="text-vp-red mt-2 text-xs">Evidence of employee awareness training regarding the AI nature of the chatbot used in customer service was found to be missing for 2 personnel. (Root cause analysis and CAPA should be initiated).</p>
                </div>
                <div className="bg-vp-teal/10 rounded-xl p-4 text-sm border border-emerald-100">
                  <p className="font-bold text-emerald-800 flex items-center gap-2">Observations & Positive Findings</p>
                  <p className="text-emerald-700 mt-2 text-xs">Model bias detection and retraining limits have been automated, which was evaluated as a good practice.</p>
                </div>
              </div>
            )}

            {activeStep === 5 && (
              <div className="text-center space-y-4 max-w-sm mx-auto">
                <div className="w-24 h-24 bg-gradient-to-tr from-emerald-400 to-emerald-600 text-white mx-auto rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-200">
                  <Award className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-bold text-vp-dark">Success!</h3>
                <p className="text-sm text-vp-dark/60 leading-relaxed">
                  The CAPA plan for the minor nonconformity was accepted. Your organization is officially entitled to receive the <strong className="text-vp-dark">ISO/IEC 42001:2023 Artificial Intelligence Management System</strong> certification.
                </p>
                 <div className="pt-4 space-y-3">
                   <button 
                     onClick={onGoToDashboard}
                     className="bg-vp-teal text-vp-dark text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md flex items-center gap-2 justify-center w-full hover:bg-vp-teal/80 text-vp-dark transition"
                   >
                     <LayoutDashboard className="w-5 h-5" /> Go To Dashboard (Overview)
                   </button>
                   <button 
                     onClick={() => {
                       const content = `ISO/IEC 42001:2023 AIMS Summary and Risk Action Plan Report
--------------------------------------------------------------
Audit Status: Successful
Certification Status: Approved

Action Plan Summary:
- RSK-001 (Model Bias): Automate regular model tests (In Progress)
- RSK-002 (Personal Data Breach): Anonymization of training data (Completed)
- RSK-005 (Lack of Transparency): Add "AI-Generated" label for customers (Scheduled)
`;
                       const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                       const url = URL.createObjectURL(blob);
                       const a = document.createElement('a');
                       a.href = url;
                       a.download = 'AIMS_and_Risk_Action_Report.pdf';
                       a.click();
                       URL.revokeObjectURL(url);
                     }}
                     className="bg-vp-teal/10 text-emerald-700 border border-emerald-200 px-6 py-3 rounded-xl text-sm font-semibold shadow-md flex items-center gap-2 justify-center w-full hover:bg-emerald-100 transition"
                   >
                     <FileCheck className="w-4 h-4" /> Download AIMS Summary and Action Report
                   </button>
                   <button className="bg-vp-bg/80 text-vp-dark/90 px-6 py-3 rounded-xl text-sm font-semibold shadow-md flex items-center gap-2 justify-center w-full hover:bg-slate-200 transition">
                      <Download className="w-4 h-4" /> Download Certificate as PDF
                    </button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

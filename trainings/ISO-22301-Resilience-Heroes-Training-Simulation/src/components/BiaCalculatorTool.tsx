import React, { useState } from 'react';
import { BiaProcessItem } from '../types';
import { soundFx } from '../utils/sound';
import {
  Calculator,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Clock,
  Download,
  ShieldAlert,
  X
} from 'lucide-react';

const INITIAL_PROCESSES: BiaProcessItem[] = [
  {
    id: 'p1',
    name: 'E-Commerce Payment Gateway',
    department: 'Finance & Sales',
    mtpdHours: 4,
    rtoHours: 2,
    rpoHours: 0.25, // 15 mins
    mbcoLevel: '70% Capacity',
    financialLossPerHour: 50000,
    criticality: 'Critical',
    strategy: 'Hot-site cloud failover with multi-region database replication.'
  },
  {
    id: 'p2',
    name: 'Customer Support Portal',
    department: 'Operations',
    mtpdHours: 12,
    rtoHours: 4,
    rpoHours: 1,
    mbcoLevel: '50% Capacity',
    financialLossPerHour: 12000,
    criticality: 'High',
    strategy: 'Remote call center redirect and automated chatbot fallbacks.'
  },
  {
    id: 'p3',
    name: 'Warehouse Logistics Dispatch',
    department: 'Supply Chain',
    mtpdHours: 24,
    rtoHours: 8,
    rpoHours: 2,
    mbcoLevel: '40% Capacity',
    financialLossPerHour: 8000,
    criticality: 'Medium',
    strategy: 'Manual backup dispatch manifests and secondary logistics partner.'
  },
  {
    id: 'p4',
    name: 'Monthly Staff Payroll',
    department: 'Human Resources',
    mtpdHours: 72,
    rtoHours: 24,
    rpoHours: 12,
    mbcoLevel: '100% (Batch Process)',
    financialLossPerHour: 1500,
    criticality: 'Low',
    strategy: 'Secondary cloud payroll provider with offsite encrypted tokens.'
  }
];

interface BiaCalculatorToolProps {
  onClose: () => void;
}

export const BiaCalculatorTool: React.FC<BiaCalculatorToolProps> = ({ onClose }) => {
  const [processes, setProcesses] = useState<BiaProcessItem[]>(INITIAL_PROCESSES);
  const [newProcessName, setNewProcessName] = useState('');
  const [newDept, setNewDept] = useState('');
  const [newMtpd, setNewMtpd] = useState<number>(6);
  const [newRto, setNewRto] = useState<number>(3);
  const [newRpo, setNewRpo] = useState<number>(0.5);
  const [newLoss, setNewLoss] = useState<number>(10000);
  const [newCriticality, setNewCriticality] = useState<'Critical' | 'High' | 'Medium' | 'Low'>('High');

  const handleAddProcess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProcessName.trim()) return;

    soundFx.pop();

    const newItem: BiaProcessItem = {
      id: `p_${Date.now()}`,
      name: newProcessName,
      department: newDept || 'Operations',
      mtpdHours: Number(newMtpd),
      rtoHours: Number(newRto),
      rpoHours: Number(newRpo),
      mbcoLevel: '50% Capacity',
      financialLossPerHour: Number(newLoss),
      criticality: newCriticality,
      strategy: 'Standard redundant failover and documented BCP playbook.'
    };

    setProcesses((prev) => [...prev, newItem]);
    setNewProcessName('');
  };

  const handleDelete = (id: string) => {
    soundFx.wrongBuzz();
    setProcesses((prev) => prev.filter((p) => p.id !== id));
  };

  // Compute metrics
  const totalFinancialExposure24h = processes.reduce(
    (acc, p) => acc + p.financialLossPerHour * 24,
    0
  );

  const hasInvalidRto = processes.some((p) => p.rtoHours >= p.mtpdHours);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative animate-fade-in">
        {/* Header */}
        <div className="bg-yellow-400 border-b-3 border-black p-4 sm:p-6 sticky top-0 z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-sky-500 border-2 border-black rounded-xl shadow-md flex items-center justify-center text-white">
              <Calculator className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bangers text-2xl sm:text-3xl text-black tracking-wide uppercase">
                  BIA & RTO / RPO CALCULATOR LAB
                </h2>
                <span className="bg-sky-600 text-white font-bold text-xs px-2 py-0.5 rounded border border-black shadow-md">
                  Clause 8.2.2
                </span>
              </div>
              <p className="font-sans font-bold text-xs sm:text-sm text-slate-800">
                Determine MTPD limits, set target RTOs, measure financial exposure, and build strategy solutions.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.pop();
              onClose();
            }}
            className="p-2 bg-white hover:bg-red-100 text-black border-2 border-black rounded-lg shadow-md font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Rule Card */}
          <div className="bg-yellow-100 border-3 border-black p-4 rounded-xl shadow-md flex items-start gap-3 text-xs sm:text-sm font-sans">
            <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bangers text-base text-black uppercase">
                ISO 22301 BIA GOLDEN RULE:
              </span>
              <p className="font-semibold text-slate-900 mt-0.5">
                1. <span className="font-bold underline">RTO (Recovery Time Objective)</span> MUST be strictly smaller than <span className="font-bold underline">MTPD (Maximum Tolerable Period of Disruption)</span> to prevent business breakdown.
                <br />
                2. <span className="font-bold underline">RPO (Recovery Point Objective)</span> dictates backup frequency and data loss threshold.
              </p>
            </div>
          </div>

          {/* Validation Banner */}
          {hasInvalidRto && (
            <div className="bg-red-500 text-yellow-300 border-3 border-black p-4 rounded-xl shadow-md flex items-center gap-3 font-bangers text-base animate-pulse">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <span>
                CRITICAL WARNING: ONE OR MORE PROCESSES HAVE RTO ≥ MTPD! ADJUST RTO TO BE SHORTER THAN MTPD TO COMPLY WITH ISO 22301!
              </span>
            </div>
          )}

          {/* Metrics Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-md">
              <span className="text-xs font-bold text-slate-500 uppercase font-sans">
                TOTAL CRITICAL PROCESSES
              </span>
              <div className="font-bangers text-3xl text-black mt-1">
                {processes.length} Processes
              </div>
              <p className="text-[11px] text-slate-600 font-sans font-semibold mt-1">
                Mapped under Clause 8.2.2 BIA
              </p>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-md">
              <span className="text-xs font-bold text-slate-500 uppercase font-sans">
                ESTIMATED 24H FINANCIAL RISK
              </span>
              <div className="font-bangers text-3xl text-red-600 mt-1">
                ${totalFinancialExposure24h.toLocaleString()}
              </div>
              <p className="text-[11px] text-slate-600 font-sans font-semibold mt-1">
                Potential financial loss without BCP failover
              </p>
            </div>

            <div className="bg-white border-3 border-black p-4 rounded-xl shadow-md">
              <span className="text-xs font-bold text-slate-500 uppercase font-sans">
                MINIMUM RTO TARGET
              </span>
              <div className="font-bangers text-3xl text-sky-600 mt-1">
                {Math.min(...processes.map((p) => p.rtoHours))} Hours
              </div>
              <p className="text-[11px] text-slate-600 font-sans font-semibold mt-1">
                Fastest required recovery threshold
              </p>
            </div>
          </div>

          {/* Add Process Form */}
          <form
            onSubmit={handleAddProcess}
            className="bg-sky-100 border-3 border-black p-4 rounded-xl shadow-md"
          >
            <h3 className="font-bangers text-lg text-black uppercase mb-3 flex items-center gap-2">
              <Plus className="w-5 h-5 text-sky-800" /> ADD NEW BUSINESS PROCESS TO BIA
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-3 text-xs font-sans font-bold">
              <div className="sm:col-span-2">
                <label className="block text-slate-700 mb-1">Process Name</label>
                <input
                  type="text"
                  placeholder="e.g. CRM Customer Database"
                  value={newProcessName}
                  onChange={(e) => setNewProcessName(e.target.value)}
                  className="w-full bg-white border-2 border-black rounded-lg p-2 font-sans font-bold text-slate-900 shadow-md"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">MTPD (Hours)</label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={newMtpd}
                  onChange={(e) => setNewMtpd(Number(e.target.value))}
                  className="w-full bg-white border-2 border-black rounded-lg p-2 font-sans font-bold shadow-md"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Target RTO (Hrs)</label>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={newRto}
                  onChange={(e) => setNewRto(Number(e.target.value))}
                  className="w-full bg-white border-2 border-black rounded-lg p-2 font-sans font-bold shadow-md"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Target RPO (Hrs)</label>
                <input
                  type="number"
                  min="0.05"
                  step="0.05"
                  value={newRpo}
                  onChange={(e) => setNewRpo(Number(e.target.value))}
                  className="w-full bg-white border-2 border-black rounded-lg p-2 font-sans font-bold shadow-md"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Loss/Hour ($)</label>
                <input
                  type="number"
                  value={newLoss}
                  onChange={(e) => setNewLoss(Number(e.target.value))}
                  className="w-full bg-white border-2 border-black rounded-lg p-2 font-sans font-bold shadow-md"
                />
              </div>
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-base px-5 py-2 rounded-lg border-2 border-black shadow-md"
              >
                + ADD PROCESS TO MATRIX
              </button>
            </div>
          </form>

          {/* BIA Process Table */}
          <div className="bg-white border-3 border-black rounded-xl shadow-md overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="bg-yellow-300 border-b-3 border-black font-bangers text-base text-black">
                  <th className="p-3">CRITICALITY</th>
                  <th className="p-3">PROCESS NAME</th>
                  <th className="p-3">MTPD (MAX OUTAGE)</th>
                  <th className="p-3">RTO (RECOVERY TIME)</th>
                  <th className="p-3">RPO (DATA GAP)</th>
                  <th className="p-3">HOURLY LOSS ($)</th>
                  <th className="p-3">VALIDATION</th>
                  <th className="p-3">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {processes.map((p) => {
                  const isValid = p.rtoHours < p.mtpdHours;

                  return (
                    <tr
                      key={p.id}
                      className="border-b border-slate-200 hover:bg-slate-50 transition"
                    >
                      <td className="p-3 font-bold">
                        <span
                          className={`px-2 py-0.5 rounded border border-black font-bangers text-xs shadow-md ${
                            p.criticality === 'Critical'
                              ? 'bg-red-500 text-white'
                              : p.criticality === 'High'
                              ? 'bg-amber-400 text-black'
                              : 'bg-sky-300 text-black'
                          }`}
                        >
                          {p.criticality}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-slate-900">
                        {p.name}
                        <div className="text-[11px] text-slate-500 font-normal">
                          Dept: {p.department}
                        </div>
                      </td>
                      <td className="p-3 font-bold text-slate-900">{p.mtpdHours} Hours</td>
                      <td className="p-3 font-bold text-sky-800">{p.rtoHours} Hours</td>
                      <td className="p-3 font-bold text-purple-800">{p.rpoHours} Hours</td>
                      <td className="p-3 font-bold text-red-700">
                        ${p.financialLossPerHour.toLocaleString()} / hr
                      </td>
                      <td className="p-3">
                        {isValid ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 font-bold text-xs px-2 py-0.5 rounded border border-emerald-800">
                            <CheckCircle className="w-3.5 h-3.5" /> Compliant (RTO &lt; MTPD)
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 font-bold text-xs px-2 py-0.5 rounded border border-red-800 animate-pulse">
                            <AlertTriangle className="w-3.5 h-3.5" /> Fail (RTO ≥ MTPD)
                          </span>
                        )}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-1 bg-red-100 hover:bg-red-200 text-red-700 border border-black rounded shadow-md"
                          title="Delete Process"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black p-4 flex justify-between items-center">
          <span className="font-sans font-bold text-xs text-slate-600">
            ISO 22301 Clause 8.2.2 Business Impact Analysis Tool
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bangers text-base rounded-lg border-2 border-black shadow-md"
          >
            RETURN TO SIMULATOR
          </button>
        </div>
      </div>
    </div>
  );
};

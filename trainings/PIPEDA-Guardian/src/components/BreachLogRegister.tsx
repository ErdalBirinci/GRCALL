import React, { useState } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { ShieldAlert, Plus, Download, FileSpreadsheet, CheckCircle2, AlertOctagon, Info } from 'lucide-react';

export interface BreachLogEntry {
  id: string;
  incidentDate: string;
  description: string;
  dataType: string;
  affectedCount: number;
  sensitivity: 'Low' | 'Medium' | 'High' | 'Extreme';
  rroshMet: boolean;
  opcNotified: boolean;
  individualNotified: boolean;
  remedialAction: string;
}

const INITIAL_BREACH_LOGS: BreachLogEntry[] = [
  {
    id: 'INC-2026-001',
    incidentDate: '2026-01-14',
    description: 'Misdirected marketing email containing customer names and order history sent to 12 recipients.',
    dataType: 'Name, Purchase History',
    affectedCount: 12,
    sensitivity: 'Low',
    rroshMet: false,
    opcNotified: false,
    individualNotified: true,
    remedialAction: 'Recalled message, re-trained staff member on email address verification.'
  },
  {
    id: 'INC-2026-002',
    incidentDate: '2026-03-22',
    description: 'Unencrypted backup laptop stolen from employee vehicle containing employee tax SIN forms.',
    dataType: 'SIN, Salary, Home Address',
    affectedCount: 45,
    sensitivity: 'Extreme',
    rroshMet: true,
    opcNotified: true,
    individualNotified: true,
    remedialAction: 'Filed police report, offered 2 years complimentary credit monitoring, enforced BitLocker drive encryption on all remote units.'
  },
  {
    id: 'INC-2026-003',
    incidentDate: '2026-06-05',
    description: 'SQL injection vulnerability exploited on legacy promo page.',
    dataType: 'Hashed Passwords, Emails',
    affectedCount: 1200,
    sensitivity: 'Medium',
    rroshMet: true,
    opcNotified: true,
    individualNotified: true,
    remedialAction: 'Patched SQL vulnerability, forced global password resets for all registered platform accounts.'
  }
];

export const BreachLogRegister: React.FC = () => {
  const [logs, setLogs] = useState<BreachLogEntry[]>(INITIAL_BREACH_LOGS);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form state for new ticket
  const [description, setDescription] = useState('');
  const [dataType, setDataType] = useState('');
  const [affectedCount, setAffectedCount] = useState<number>(1);
  const [sensitivity, setSensitivity] = useState<'Low' | 'Medium' | 'High' | 'Extreme'>('Medium');
  const [remedialAction, setRemedialAction] = useState('');

  const handleCreateBreachEntry = (e: React.FormEvent) => {
    e.preventDefault();
    soundEffects.playPop();

    // Determine RROSH automatically based on sensitivity & affected count
    const rroshMet = sensitivity === 'High' || sensitivity === 'Extreme' || affectedCount > 100;

    const newEntry: BreachLogEntry = {
      id: `INC-2026-00${logs.length + 1}`,
      incidentDate: new Date().toISOString().split('T')[0],
      description,
      dataType,
      affectedCount,
      sensitivity,
      rroshMet,
      opcNotified: rroshMet,
      individualNotified: rroshMet,
      remedialAction
    };

    setLogs([newEntry, ...logs]);
    setIsAddingNew(false);
    setDescription('');
    setDataType('');
    setRemedialAction('');
  };

  const exportToJson = () => {
    soundEffects.playPop();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pipeda_section_10.3_breach_register_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportToCsv = () => {
    soundEffects.playPop();
    const headers = ["Incident ID", "Date", "Description", "Data Type", "Affected Count", "Sensitivity", "RROSH Met", "OPC Notified", "Remedial Action"];
    const rows = logs.map(l => [
      l.id,
      l.incidentDate,
      `"${l.description.replace(/"/g, '""')}"`,
      `"${l.dataType}"`,
      l.affectedCount,
      l.sensitivity,
      l.rroshMet ? "YES" : "NO",
      l.opcNotified ? "YES" : "NO",
      `"${l.remedialAction.replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", encodeURIComponent(csvContent));
    downloadAnchor.setAttribute("download", `pipeda_breach_register_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-rose-400 text-black px-2.5 py-1 rounded-lg border-2 border-black font-black text-xs uppercase">
              PIPEDA Section 10.3 Statutory Mandate
            </span>
            <h3 className="text-xl font-black text-black">
              24-Month Security Safeguard Breach Register
            </h3>
          </div>
          <p className="text-xs font-bold text-gray-700 mt-1">
            Organizations MUST log ALL security safeguard breaches for 24 months, subject to OPC auditing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => setIsAddingNew(!isAddingNew)}
            className="flex items-center gap-1.5 bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black px-3 py-1.5 rounded-xl font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Plus className="w-4 h-4" />
            <span>Log New Breach Ticket</span>
          </button>
          
          <button
            onClick={exportToCsv}
            className="flex items-center gap-1.5 bg-emerald-300 hover:bg-emerald-400 text-black border-2 border-black px-3 py-1.5 rounded-xl font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={exportToJson}
            className="flex items-center gap-1.5 bg-cyan-300 hover:bg-cyan-400 text-black border-2 border-black px-3 py-1.5 rounded-xl font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Download className="w-4 h-4" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Add New Breach Form Modal / Inline View */}
      {isAddingNew && (
        <form onSubmit={handleCreateBreachEntry} className="bg-amber-100 border-3 border-black p-5 rounded-2xl space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h4 className="font-extrabold text-sm uppercase tracking-wider text-black flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-rose-600" />
            <span>Register Internal Safeguard Breach Ticket</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold">
            <div>
              <label className="block mb-1 text-black">Incident Description</label>
              <textarea
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe what occurred (e.g. misdirected email, lost USB, vendor leak)..."
                className="w-full p-2.5 border-2 border-black rounded-xl bg-white text-black font-medium"
                rows={2}
              />
            </div>

            <div>
              <label className="block mb-1 text-black">Personal Data Categories Involved</label>
              <input
                type="text"
                required
                value={dataType}
                onChange={e => setDataType(e.target.value)}
                placeholder="e.g. Credit cards, SIN, Health records, Passwords"
                className="w-full p-2.5 border-2 border-black rounded-xl bg-white text-black font-medium"
              />
            </div>

            <div>
              <label className="block mb-1 text-black">Estimated Affected Individuals</label>
              <input
                type="number"
                min={1}
                required
                value={affectedCount}
                onChange={e => setAffectedCount(parseInt(e.target.value) || 1)}
                className="w-full p-2.5 border-2 border-black rounded-xl bg-white text-black font-medium"
              />
            </div>

            <div>
              <label className="block mb-1 text-black">Data Sensitivity Level</label>
              <select
                value={sensitivity}
                onChange={e => setSensitivity(e.target.value as any)}
                className="w-full p-2.5 border-2 border-black rounded-xl bg-white text-black font-extrabold cursor-pointer"
              >
                <option value="Low">Low (Basic names, business emails)</option>
                <option value="Medium">Medium (Account history, passwords)</option>
                <option value="High">High (Financial, credit scores, biometrics)</option>
                <option value="Extreme">Extreme (SIN, health records, children data)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-1 text-black">Remedial Safeguard Action Taken</label>
              <input
                type="text"
                required
                value={remedialAction}
                onChange={e => setRemedialAction(e.target.value)}
                placeholder="e.g. Forced password resets, revoked API tokens, staff retraining"
                className="w-full p-2.5 border-2 border-black rounded-xl bg-white text-black font-medium"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="px-4 py-2 bg-gray-200 border-2 border-black rounded-xl font-black text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-rose-400 hover:bg-rose-500 text-black border-2 border-black rounded-xl font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Save Ticket to Section 10.3 Register
            </button>
          </div>
        </form>
      )}

      {/* Log Entries Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-3 border-black rounded-2xl overflow-hidden">
          <thead className="bg-yellow-300 border-b-3 border-black font-black uppercase text-black">
            <tr>
              <th className="p-3 border-r-2 border-black">Ticket ID</th>
              <th className="p-3 border-r-2 border-black">Date</th>
              <th className="p-3 border-r-2 border-black">Incident & Data Type</th>
              <th className="p-3 border-r-2 border-black">Affected</th>
              <th className="p-3 border-r-2 border-black">RROSH Threshold</th>
              <th className="p-3 border-r-2 border-black">OPC & User Notified</th>
              <th className="p-3">Remedial Action</th>
            </tr>
          </thead>

          <tbody className="divide-y-2 divide-black bg-white font-medium text-gray-900">
            {logs.map(log => (
              <tr key={log.id} className="hover:bg-yellow-50 transition-colors">
                <td className="p-3 border-r-2 border-black font-black font-mono bg-gray-50">{log.id}</td>
                <td className="p-3 border-r-2 border-black font-bold whitespace-nowrap">{log.incidentDate}</td>
                <td className="p-3 border-r-2 border-black space-y-1">
                  <p className="font-bold text-black">{log.description}</p>
                  <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 rounded border border-black text-[10px] font-mono">
                    {log.dataType}
                  </span>
                </td>
                <td className="p-3 border-r-2 border-black font-extrabold text-center">{log.affectedCount}</td>
                <td className="p-3 border-r-2 border-black">
                  {log.rroshMet ? (
                    <span className="bg-rose-500 text-white font-black px-2 py-1 rounded border border-black text-[10px] uppercase shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                      RROSH Triggered
                    </span>
                  ) : (
                    <span className="bg-emerald-300 text-black font-black px-2 py-1 rounded border border-black text-[10px] uppercase">
                      Below Threshold
                    </span>
                  )}
                </td>
                <td className="p-3 border-r-2 border-black font-bold text-center">
                  {log.opcNotified ? (
                    <span className="text-emerald-700 font-extrabold">✅ Reported</span>
                  ) : (
                    <span className="text-gray-500">Internal Log Only</span>
                  )}
                </td>
                <td className="p-3 text-gray-800 font-medium">{log.remedialAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

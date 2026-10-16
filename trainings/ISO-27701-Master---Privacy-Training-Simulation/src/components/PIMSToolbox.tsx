import React, { useState } from 'react';
import { GLOSSARY_DATA } from '../data/glossaryData';
import { ROPARecord, UserProgress } from '../types';
import { comicSound } from '../utils/sound';
import { ProgressChart } from './ProgressChart';
import { 
  BookOpen, 
  Search, 
  FileText, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  X,
  Sparkles,
  ShieldCheck,
  Database,
  BarChart2
} from 'lucide-react';

interface PIMSToolboxProps {
  onClose: () => void;
  onOpenQuickGlossary?: () => void;
  progress?: UserProgress;
}

export const PIMSToolbox: React.FC<PIMSToolboxProps> = ({ onClose, onOpenQuickGlossary, progress }) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'explorer' | 'dpia' | 'ropa' | 'glossary'>('analytics');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  // DPIA Builder Form State
  const [dpiaData, setDpiaData] = useState({
    projectName: 'AI Customer Service Bot',
    dataController: 'MegaCorp Retail Inc.',
    piiCollected: 'User name, email, chat message history, IP address, device specs',
    lawfulBasis: 'Explicit Consent & Contractual Necessity',
    identifiedRisks: 'Unintended retention of sensitive user chat logs, potential prompt injection leaking PII',
    mitigationMeasures: 'Automatic PII scrubbing filter before LLM processing, AES-256 database encryption, 30-day auto-purge schedule',
    dpoApproval: 'Approved with conditions (DPO Diana)'
  });

  // ROPA Records State
  const [ropaRecords, setRopaRecords] = useState<ROPARecord[]>([
    {
      id: 'ropa_1',
      activityName: 'Customer E-Commerce Order Processing',
      purpose: 'Fulfilling retail purchases and delivery',
      piiCategories: ['Name', 'Shipping Address', 'Email', 'Payment Hash'],
      dataSubjectTypes: ['Consumers', 'Guest Users'],
      recipientTypes: ['Logistics Carriers', 'Payment Gateways'],
      retentionPeriod: '7 Years (Financial Compliance Statutory Limit)',
      lawfulBasis: 'Contractual Performance (Art 6.1b)',
      crossBorderTransfer: true,
      securityMeasures: 'TLS 1.3 in transit, AES-256 at rest, RBAC access controls'
    },
    {
      id: 'ropa_2',
      activityName: 'Employee HR & Payroll Management',
      purpose: 'Managing payroll, benefits, and tax reporting',
      piiCategories: ['Name', 'SSN/Tax ID', 'Bank IBAN', 'Health Benefits'],
      dataSubjectTypes: ['Internal Employees', 'Contractors'],
      recipientTypes: ['Tax Authorities', 'Health Insurance Provider'],
      retentionPeriod: '10 Years post-employment',
      lawfulBasis: 'Legal Obligation (Art 6.1c)',
      crossBorderTransfer: false,
      securityMeasures: 'Encrypted HR sharded DB, MFA mandatory for HR admins'
    }
  ]);

  const [newRopa, setNewRopa] = useState({
    activityName: '',
    purpose: '',
    piiCategories: '',
    retentionPeriod: '',
    lawfulBasis: 'Consent'
  });

  const handleAddRopa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRopa.activityName) return;

    const record: ROPARecord = {
      id: `ropa_${Date.now()}`,
      activityName: newRopa.activityName,
      purpose: newRopa.purpose,
      piiCategories: newRopa.piiCategories.split(',').map(s => s.trim()),
      dataSubjectTypes: ['General Users'],
      recipientTypes: ['Internal Systems'],
      retentionPeriod: newRopa.retentionPeriod || '3 Years',
      lawfulBasis: newRopa.lawfulBasis,
      crossBorderTransfer: false,
      securityMeasures: 'Standard Encryption'
    };

    setRopaRecords(prev => [...prev, record]);
    setNewRopa({ activityName: '', purpose: '', piiCategories: '', retentionPeriod: '', lawfulBasis: 'Consent' });
    comicSound.playSuccess();
  };

  const handleCopyDPIA = () => {
    const text = `
=== FORMAL DATA PROTECTION IMPACT ASSESSMENT (DPIA) REPORT ===
Project Name: ${dpiaData.projectName}
Data Controller: ${dpiaData.dataController}
PII Categories Collected: ${dpiaData.piiCollected}
Lawful Basis for Processing: ${dpiaData.lawfulBasis}
Identified Privacy Risks & Threats: ${dpiaData.identifiedRisks}
Mitigation Controls & ISO 27701 Safeguards: ${dpiaData.mitigationMeasures}
DPO Decision: ${dpiaData.dpoApproval}
Report Date: ${new Date().toLocaleDateString()}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedText(true);
    comicSound.playSuccess();
    setTimeout(() => setCopiedText(false), 2000);
  };

  const filteredGlossary = GLOSSARY_DATA.filter(g =>
    g.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.isoRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-slate-900 rounded-3xl w-full max-w-5xl shadow-[12px_12px_0_0_#0f172a] my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Toolbox Modal Header */}
        <div className="bg-yellow-400 border-b-4 border-slate-900 p-4 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-400 border-3 border-slate-900 rounded-2xl flex items-center justify-center font-black">
              <BookOpen className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <span className="bg-slate-900 text-yellow-300 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                PIMS INTERACTIVE WORKBENCH
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 italic">
                ISO 27701 Practical Toolbox & DPIA Builder
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              comicSound.playClick();
              onClose();
            }}
            className="p-2 bg-rose-500 hover:bg-rose-400 text-white font-black rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-100 border-b-3 border-slate-900 p-2 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-1.5 ${
              activeTab === 'analytics' ? 'bg-yellow-400 text-slate-900' : 'bg-white text-slate-800'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span>Progress & Accuracy Chart</span>
          </button>

          <button
            onClick={() => setActiveTab('explorer')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] ${
              activeTab === 'explorer' ? 'bg-cyan-400 text-slate-900' : 'bg-white text-slate-800'
            }`}
          >
            ISO 27701 Clause Map
          </button>

          <button
            onClick={() => setActiveTab('dpia')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] ${
              activeTab === 'dpia' ? 'bg-amber-400 text-slate-900' : 'bg-white text-slate-800'
            }`}
          >
            Interactive DPIA Builder
          </button>

          <button
            onClick={() => setActiveTab('ropa')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] ${
              activeTab === 'ropa' ? 'bg-emerald-400 text-slate-900' : 'bg-white text-slate-800'
            }`}
          >
            ROPA & PII Inventory
          </button>

          <button
            onClick={() => setActiveTab('glossary')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] ${
              activeTab === 'glossary' ? 'bg-purple-400 text-slate-900' : 'bg-white text-slate-800'
            }`}
          >
            Privacy Glossary ({GLOSSARY_DATA.length} Terms)
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 0: PROGRESS ANALYTICS CHART */}
          {activeTab === 'analytics' && (
            <ProgressChart progress={progress} />
          )}

          {/* TAB 1: CLAUSE MAP */}
          {activeTab === 'explorer' && (
            <div className="space-y-4">
              <h3 className="font-black text-slate-900 text-lg">ISO/IEC 27701 Master Clause Map</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 border-3 border-slate-900 p-4 rounded-2xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
                  <span className="bg-cyan-400 font-black text-xs px-2 py-0.5 rounded border border-slate-900">Clause 5</span>
                  <h4 className="font-black text-slate-900">PIMS Requirements (ISO 27001 Extensions)</h4>
                  <p className="text-xs font-bold text-slate-700">Modifies Clauses 4-10. Requires scope definition, leadership commitment, privacy risk assessments (consequences to principals), internal audits, and management review.</p>
                </div>

                <div className="bg-emerald-50 border-3 border-slate-900 p-4 rounded-2xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
                  <span className="bg-emerald-400 font-black text-xs px-2 py-0.5 rounded border border-slate-900">Clause 6</span>
                  <h4 className="font-black text-slate-900">PIMS Control Guidance (ISO 27002 Extensions)</h4>
                  <p className="text-xs font-bold text-slate-700">Extends ISO 27002 controls. PII inventory, media disposal, encryption in transit/rest, least privilege RBAC, protection of test data.</p>
                </div>

                <div className="bg-purple-50 border-3 border-slate-900 p-4 rounded-2xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
                  <span className="bg-purple-400 font-black text-xs px-2 py-0.5 rounded border border-slate-900">Clause 7 (Annex A)</span>
                  <h4 className="font-black text-slate-900">Guidance for PII Controllers</h4>
                  <p className="text-xs font-bold text-slate-700">Consent opt-in, lawful basis, privacy notices, DSAR fulfillment (access, erasure, rectification), data minimization, cross-border transfer mechanisms.</p>
                </div>

                <div className="bg-rose-50 border-3 border-slate-900 p-4 rounded-2xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
                  <span className="bg-rose-400 font-black text-xs px-2 py-0.5 rounded border border-slate-900">Clause 8 (Annex B)</span>
                  <h4 className="font-black text-slate-900">Guidance for PII Processors</h4>
                  <p className="text-xs font-bold text-slate-700">Process strictly per Controller instructions, sub-processor change notice & authorization, breach notification without undue delay, data disposal at contract end.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE DPIA BUILDER */}
          {activeTab === 'dpia' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                <h3 className="font-black text-slate-900 text-lg">Data Protection Impact Assessment (DPIA) Generator</h3>
                <button
                  onClick={handleCopyDPIA}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-xs px-4 py-2 rounded-xl border-2 border-slate-900 flex items-center gap-1.5 shadow-[2px_2px_0_0_#0f172a]"
                >
                  {copiedText ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedText ? 'Copied Report!' : 'Copy DPIA Report'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-900 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={dpiaData.projectName}
                    onChange={(e) => setDpiaData({ ...dpiaData, projectName: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl p-2.5 text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-900 mb-1">Data Controller Entity</label>
                  <input
                    type="text"
                    value={dpiaData.dataController}
                    onChange={(e) => setDpiaData({ ...dpiaData, dataController: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl p-2.5 text-xs font-bold"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-900 mb-1">PII Categories Collected</label>
                  <input
                    type="text"
                    value={dpiaData.piiCollected}
                    onChange={(e) => setDpiaData({ ...dpiaData, piiCollected: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl p-2.5 text-xs font-bold"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-900 mb-1">Identified Privacy Risks to PII Principals</label>
                  <textarea
                    rows={2}
                    value={dpiaData.identifiedRisks}
                    onChange={(e) => setDpiaData({ ...dpiaData, identifiedRisks: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl p-2.5 text-xs font-bold"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-900 mb-1">ISO 27701 Mitigation Safeguards</label>
                  <textarea
                    rows={2}
                    value={dpiaData.mitigationMeasures}
                    onChange={(e) => setDpiaData({ ...dpiaData, mitigationMeasures: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl p-2.5 text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ROPA BUILDER */}
          {activeTab === 'ropa' && (
            <div className="space-y-6">
              <h3 className="font-black text-slate-900 text-lg">Record of Processing Activities (ROPA)</h3>

              <form onSubmit={handleAddRopa} className="bg-emerald-50 border-3 border-slate-900 p-4 rounded-2xl space-y-3 shadow-[3px_3px_0_0_#0f172a]">
                <h4 className="font-black text-xs uppercase text-slate-900">Add New ROPA Processing Record</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                  <input
                    type="text"
                    placeholder="Activity Name (e.g. Email Newsletter)"
                    value={newRopa.activityName}
                    onChange={(e) => setNewRopa({ ...newRopa, activityName: e.target.value })}
                    className="bg-white border-2 border-slate-900 rounded-lg p-2 text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Purpose (e.g. Marketing)"
                    value={newRopa.purpose}
                    onChange={(e) => setNewRopa({ ...newRopa, purpose: e.target.value })}
                    className="bg-white border-2 border-slate-900 rounded-lg p-2 text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="PII Categories (comma separated)"
                    value={newRopa.piiCategories}
                    onChange={(e) => setNewRopa({ ...newRopa, piiCategories: e.target.value })}
                    className="bg-white border-2 border-slate-900 rounded-lg p-2 text-xs font-bold"
                  />
                  <button type="submit" className="bg-emerald-400 text-slate-900 font-black text-xs p-2 rounded-lg border-2 border-slate-900">
                    + Add Record
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {ropaRecords.map(r => (
                  <div key={r.id} className="bg-white border-3 border-slate-900 p-4 rounded-xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
                    <div className="flex items-center justify-between border-b border-slate-300 pb-1">
                      <span className="font-black text-sm text-slate-900">{r.activityName}</span>
                      <span className="text-[10px] font-black bg-cyan-200 text-slate-900 px-2 py-0.5 rounded border border-slate-900">
                        {r.lawfulBasis}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      <strong>Purpose:</strong> {r.purpose}
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      <strong>PII Categories:</strong> {r.piiCategories.join(', ')}
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      <strong>Retention:</strong> {r.retentionPeriod}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: GLOSSARY */}
          {activeTab === 'glossary' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-purple-50 p-3 rounded-2xl border-2 border-slate-900">
                <div>
                  <span className="bg-purple-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded border border-slate-900 uppercase">
                    SEARCH & LEARNING ASSISTANT
                  </span>
                  <h4 className="font-black text-slate-900 text-sm mt-0.5">
                    ISO 27701 Quick Terminology Search
                  </h4>
                  <p className="text-xs font-semibold text-slate-700">
                    Search essential privacy concepts or pop out the floating widget to read modules side-by-side!
                  </p>
                </div>

                {onOpenQuickGlossary && (
                  <button
                    onClick={() => {
                      comicSound.playClick();
                      onClose();
                      onOpenQuickGlossary();
                    }}
                    className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-xs px-3.5 py-2 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] whitespace-nowrap flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <Sparkles className="w-4 h-4 text-purple-700" />
                    <span>Pop Out Floating Panel</span>
                  </button>
                )}
              </div>

              {/* Quick Filter Chips */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-black text-slate-700 mr-1">Quick Filters:</span>
                {['PIMS', 'Data Controller', 'Processor', 'PII Principal', 'DPIA', 'DSAR', 'Data Minimization'].map(chip => (
                  <button
                    key={chip}
                    onClick={() => {
                      setSearchTerm(chip);
                      comicSound.playClick();
                    }}
                    className={`text-xs font-black px-2.5 py-1 rounded-lg border-2 border-slate-900 transition-all ${
                      searchTerm.toLowerCase() === chip.toLowerCase()
                        ? 'bg-yellow-400 text-slate-900 shadow-[2px_2px_0_0_#0f172a]'
                        : 'bg-white hover:bg-yellow-100 text-slate-800'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="text-xs font-bold text-rose-600 underline ml-1"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search ISO 27701 terms like 'PIMS', 'Data Controller', 'Processor'..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl pl-9 p-2.5 text-xs font-bold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGlossary.map((item, idx) => (
                  <div key={idx} className="bg-white border-3 border-slate-900 p-4 rounded-2xl space-y-2 shadow-[3px_3px_0_0_#0f172a]">
                    <div className="flex items-center justify-between border-b border-slate-300 pb-1">
                      <span className="font-black text-sm text-slate-900">{item.term}</span>
                      <span className="text-[10px] font-black bg-yellow-300 text-slate-900 px-2 py-0.5 rounded border border-slate-900">
                        {item.isoRef}
                      </span>
                    </div>

                    {item.simpleExplanation && (
                      <p className="text-xs font-bold text-purple-800 bg-purple-50 p-2 rounded-lg border border-purple-200">
                        💡 <strong>In Plain Terms:</strong> {item.simpleExplanation}
                      </p>
                    )}

                    <p className="text-xs font-medium text-slate-800 leading-snug">
                      <strong>ISO Standard:</strong> {item.definition}
                    </p>

                    <div className="bg-yellow-50 p-2.5 rounded-lg border border-slate-900 text-xs font-bold text-slate-900">
                      <strong>Comic Metaphor:</strong> {item.comicMetaphor}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

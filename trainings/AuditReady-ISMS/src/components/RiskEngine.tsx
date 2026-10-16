import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Plus, Trash2, Grid, Server, Filter, Activity, CheckCircle2, Building2, Calendar, FileText, ChevronDown, ChevronRight } from 'lucide-react';
import { initialSoaControls } from '../data/soaControls';

interface AssetEntry {
  id: string;
  name: string;
  description: string;
  owner: string;
  classification: 'Public' | 'Internal' | 'Confidential' | 'Restricted';
  type: 'Hardware' | 'Software' | 'Data' | 'People' | 'Facility' | 'Other';
}

export interface VendorAssessment {
  id: string;
  date: string;
  score: number;
  status: 'Pass' | 'Fail' | 'Conditional';
  notes: string;
}

export interface VendorEntry {
  id: string;
  name: string;
  service: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  complianceStatus: 'Compliant' | 'Non-Compliant' | 'Pending Review';
  linkedControls: string[];
  assessments: VendorAssessment[];
}

interface RiskEntry {
  id: string;
  asset: string;
  threat: string;
  vulnerability: string;
  likelihood: number;
  impact: number;
  treatmentOption: 'Mitigate' | 'Accept' | 'Transfer' | 'Avoid' | '';
  selectedControl: string;
  owner?: string;
}

const getRiskLevel = (score: number) => {
  if (score >= 15) return { level: 'High', color: 'bg-red-100 text-red-800 border-red-200', heat: 'bg-red-500' };
  if (score >= 8) return { level: 'Medium', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', heat: 'bg-yellow-400' };
  return { level: 'Low', color: 'bg-green-100 text-green-800 border-green-200', heat: 'bg-green-400' };
};

export function RiskEngine() {
  const [risks, setRisks] = useState<RiskEntry[]>([]);
  const [asset, setAsset] = useState('');
  const [threat, setThreat] = useState('');
  const [vulnerability, setVulnerability] = useState('');
  const [likelihood, setLikelihood] = useState<number>(3);
  const [impact, setImpact] = useState<number>(3);
  const [treatmentOption, setTreatmentOption] = useState<RiskEntry['treatmentOption']>('Mitigate');
  const [selectedControl, setSelectedControl] = useState('');
  const [owner, setOwner] = useState('');
  
  const [activeTab, setActiveTab] = useState<'risk' | 'vendors'>('risk');
  const [vendors, setVendors] = useState<VendorEntry[]>([]);
  const [newVendor, setNewVendor] = useState<Partial<VendorEntry>>({ riskLevel: 'Medium', complianceStatus: 'Pending Review', linkedControls: [] });
  const [expandedVendor, setExpandedVendor] = useState<string | null>(null);
  const [newAssessment, setNewAssessment] = useState<Partial<VendorAssessment>>({ status: 'Pass' });
  
  const [assets, setAssets] = useState<AssetEntry[]>([]);
  const [newAsset, setNewAsset] = useState<Partial<AssetEntry>>({ classification: 'Internal', type: 'Hardware' });
  const [assetFilter, setAssetFilter] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCreateRemediation = (risk: RiskEntry) => {
    const savedCapas = localStorage.getItem('isms_capas');
    const capas = savedCapas ? JSON.parse(savedCapas) : [];
    
    // Check if already exists to avoid duplicates
    const exists = capas.find((c: any) => c.source === `Risk Assessment: ${risk.id}`);
    if (exists) {
      showToast('Remediation task already exists for this risk!');
      return;
    }

    const newCapa = {
      id: Date.now().toString(),
      source: `Risk Assessment: ${risk.id}`,
      description: `Remediate High Risk: ${risk.asset} - ${risk.threat} (Control: ${risk.selectedControl || 'None'})`,
      status: 'Open',
      owner: risk.owner || 'Unassigned',
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    
    capas.push(newCapa);
    localStorage.setItem('isms_capas', JSON.stringify(capas));
    showToast('Remediation Task added to CAPA tracker!');
  };

  // Load risks on mount
  useEffect(() => {
    const savedRisks = localStorage.getItem('isms_riskEngine_risks');
    if (savedRisks) {
      setRisks(JSON.parse(savedRisks));
    }
    const savedVendors = localStorage.getItem('isms_riskEngine_vendors');
    if (savedVendors) {
      setVendors(JSON.parse(savedVendors));
    } else {
      setVendors([
        { id: '1', name: 'Cloud Hosting Provider', service: 'IaaS Infrastructure', riskLevel: 'Critical', complianceStatus: 'Compliant', linkedControls: ['A.15.1.1', 'A.15.2.1'], assessments: [{ id: 'a1', date: new Date().toISOString().split('T')[0], score: 95, status: 'Pass', notes: 'SOC2 Type II reviewed' }] }
      ]);
    }
    const savedAssets = localStorage.getItem('isms_riskEngine_assets');
    if (savedAssets) {
      setAssets(JSON.parse(savedAssets));
    } else {
      setAssets([
        { id: '1', name: 'Customer Database', description: 'Primary DB for user data', owner: 'CTO', classification: 'Restricted', type: 'Data' },
        { id: '2', name: 'Web Server Fleet', description: 'Production web servers', owner: 'IT Ops', classification: 'Internal', type: 'Hardware' }
      ]);
    }
  }, []);

  // Autosave periodically
  useEffect(() => {
    const intervalId = setInterval(() => {
      localStorage.setItem('isms_riskEngine_risks', JSON.stringify(risks));
      localStorage.setItem('isms_riskEngine_assets', JSON.stringify(assets));
      localStorage.setItem('isms_riskEngine_vendors', JSON.stringify(vendors));
    }, 5000); // Autosave every 5 seconds

    return () => clearInterval(intervalId);
  }, [risks, assets, vendors]);

  const handleAddRisk = () => {
    if (!asset || !threat || !vulnerability) return;
    setRisks([...risks, {
      id: Date.now().toString(),
      asset,
      threat,
      vulnerability,
      likelihood,
      impact,
      treatmentOption,
      selectedControl,
      owner
    }]);
    setAsset('');
    setThreat('');
    setVulnerability('');
    setSelectedControl('');
    setOwner('');
  };

  const removeRisk = (id: string) => {
    setRisks(risks.filter(r => r.id !== id));
  };
  
  const handleAddVendor = () => {
    if (!newVendor.name || !newVendor.service) return;
    setVendors([{
      id: Date.now().toString(),
      name: newVendor.name,
      service: newVendor.service,
      riskLevel: newVendor.riskLevel as any || 'Medium',
      complianceStatus: newVendor.complianceStatus as any || 'Pending Review',
      linkedControls: newVendor.linkedControls || [],
      assessments: []
    }, ...vendors]);
    setNewVendor({ riskLevel: 'Medium', complianceStatus: 'Pending Review', linkedControls: [] });
  };

  const handleRemoveVendor = (id: string) => {
    setVendors(vendors.filter(v => v.id !== id));
  };

  const handleAddAssessment = (vendorId: string) => {
    if (!newAssessment.date || !newAssessment.score) return;
    setVendors(vendors.map(v => {
      if (v.id === vendorId) {
        return {
          ...v,
          assessments: [{
            id: Date.now().toString(),
            date: newAssessment.date!,
            score: newAssessment.score!,
            status: newAssessment.status as any || 'Pass',
            notes: newAssessment.notes || ''
          }, ...v.assessments]
        };
      }
      return v;
    }));
    setNewAssessment({ status: 'Pass' });
  };

  const renderMatrix = () => {
    const grid = [];
    for (let l = 5; l >= 1; l--) {
      const row = [];
      for (let i = 1; i <= 5; i++) {
        const count = risks.filter(r => r.likelihood === l && r.impact === i).length;
        const { heat } = getRiskLevel(l * i);
        row.push(
          <div key={`${l}-${i}`} className={`w-12 h-12 flex items-center justify-center border border-white/20 text-xs font-bold ${heat} ${count > 0 ? 'text-slate-900 shadow-inner' : 'text-black/30'}`}>
            {count > 0 ? count : ''}
          </div>
        );
      }
      grid.push(
        <div key={`row-${l}`} className="flex">
          <div className="w-6 flex items-center justify-center text-[10px] text-slate-500 font-bold">{l}</div>
          {row}
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center">
        <div className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-widest">Risk Heatmap</div>
        <div className="flex">
          <div className="flex flex-col items-center justify-center pr-2">
            <div className="text-[10px] text-slate-400 font-bold -rotate-90 whitespace-nowrap tracking-widest uppercase">Likelihood</div>
          </div>
          <div>
            {grid}
            <div className="flex mt-1 ml-6">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={`col-${i}`} className="w-12 flex items-center justify-center text-[10px] text-slate-500 font-bold">{i}</div>
              ))}
            </div>
            <div className="text-center mt-1 ml-6 text-[10px] text-slate-400 font-bold tracking-widest uppercase">Impact</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full comic-speed-lines relative border-4 border-black rounded-xl shadow-[8px_8px_0_#000] overflow-hidden bg-white">
      <div className="flex items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2 text-slate-700">
          <div className="comic-burst w-10 h-10 flex items-center justify-center border-2 border-black -rotate-12"><ShieldAlert className="w-6 h-6 text-black" /></div>
          <h2 className="text-2xl font-display font-bold tracking-tight text-black drop-shadow-[2px_2px_0_#ef4444]" style={{textShadow: "2px 2px 0px #fff"}}>Risk Engine & Third-Party Management!</h2>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('risk')} 
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'risk' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Grid className="w-4 h-4" /> Risk Register
          </button>
          <button 
            onClick={() => setActiveTab('vendors')} 
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'vendors' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Building2 className="w-4 h-4" /> Vendors (A.15)
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 flex flex-col gap-4 lg:flex-row">
        {activeTab === 'risk' ? (
          <>
            <div className="w-full lg:w-80 flex flex-col gap-4 flex-shrink-0">
              <div className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-sm">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Add New Risk</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Asset Name</label>
                    <input type="text" value={asset} onChange={e => setAsset(e.target.value)} placeholder="e.g. Customer Database" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Threat</label>
                    <input type="text" value={threat} onChange={e => setThreat(e.target.value)} placeholder="e.g. Ransomware attack" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Vulnerability</label>
                    <input type="text" value={vulnerability} onChange={e => setVulnerability(e.target.value)} placeholder="e.g. Unpatched OS" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Likelihood (1-5)</label>
                      <select value={likelihood} onChange={e => setLikelihood(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                        {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Impact (1-5)</label>
                      <select value={impact} onChange={e => setImpact(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                        {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Treatment Option</label>
                    <select value={treatmentOption} onChange={e => setTreatmentOption(e.target.value as any)} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option value="Mitigate">Mitigate</option>
                      <option value="Accept">Accept</option>
                      <option value="Transfer">Transfer</option>
                      <option value="Avoid">Avoid</option>
                    </select>
                  </div>
                  {treatmentOption === 'Mitigate' && (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Annex A Control</label>
                      <select value={selectedControl} onChange={e => setSelectedControl(e.target.value)} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all truncate">
                        <option value="">Select a control...</option>
                        {initialSoaControls.map(c => (
                          <option key={c.id} value={`${c.id} - ${c.control}`}>{c.id} - {c.control}</option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Risk Owner</label>
                    <input 
                      type="text" 
                      value={owner} 
                      onChange={e => setOwner(e.target.value)} 
                      placeholder="e.g. CISO, IT Mgr" 
                      className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400" 
                    />
                  </div>
                  <button 
                    onClick={handleAddRisk}
                    disabled={!asset || !threat || !vulnerability}
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700 active:scale-95 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 disabled:bg-slate-300 disabled:active:scale-100 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm shadow-blue-500/20 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-3.5 h-3.5" /> ADD TO REGISTER
                  </button>
                </div>
              </div>
              <div className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-sm">
                {renderMatrix()}
              </div>
            </div>

            {/* Right Column: Table */}
            <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden flex flex-col min-w-0">
              <div className="p-4 border-b border-slate-800 bg-slate-900 text-slate-100 shrink-0">
                <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Grid className="w-4 h-4 text-blue-400" />
                  Risk Register List
                </h3>
              </div>
              
              <div className="flex-1 overflow-auto p-0">
                {risks.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-slate-50/50">
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="w-20 h-20 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/50 flex items-center justify-center mb-5 relative"><div className="absolute inset-0 bg-amber-500/10 rounded-3xl animate-pulse" /><ShieldAlert className="w-10 h-10 text-amber-500 relative z-10" /></motion.div>
                    <p className="text-sm font-bold">NO RISKS IDENTIFIED</p>
                    <p className="text-xs mt-1">Use the form on the left to start building your risk register.</p>
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse text-xs whitespace-nowrap">
                    <thead>
                      <tr className="bg-slate-50/80 backdrop-blur-md text-slate-500 uppercase tracking-widest text-[10px] sticky top-0 z-10 border-b border-slate-200">
                        <th className="p-3 font-bold">Asset</th>
                        <th className="p-3 font-bold">Threat & Vulnerability</th>
                        <th className="p-3 font-bold text-center">L</th>
                        <th className="p-3 font-bold text-center">I</th>
                        <th className="p-3 font-bold text-center">Score</th>
                        <th className="p-3 font-bold text-center">Level</th>
                        <th className="p-3 font-bold">Treatment</th>
                        <th className="p-3 font-bold w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {risks.map((risk) => {
                        const score = risk.likelihood * risk.impact;
                        const { level, color } = getRiskLevel(score);
                        
                        return (
                          <tr key={risk.id} className="hover:bg-white transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 relative z-10">
                            <td className="p-3 font-medium text-slate-900">{risk.asset}</td>
                            <td className="p-3 whitespace-normal min-w-[200px]">
                              <div className="font-semibold text-slate-800">{risk.threat}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5">via {risk.vulnerability}</div>
                            </td>
                            <td className="p-3 text-center">{risk.likelihood}</td>
                            <td className="p-3 text-center">{risk.impact}</td>
                            <td className="p-3 text-center font-bold text-slate-900">{score}</td>
                            <td className="p-3 text-center">
                              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${color}`}>
                                {level}
                              </span>
                            </td>
                            <td className="p-3 whitespace-normal min-w-[200px]">
                              <span className="font-bold text-slate-700">{risk.treatmentOption}</span>
                              {risk.selectedControl && (
                                <div className="text-[10px] text-blue-600 mt-0.5 max-w-xs truncate" title={risk.selectedControl}>
                                  {risk.selectedControl}
                                </div>
                              )}
                            </td>
                            <td className="p-3 text-sm text-slate-600 font-medium">
                              {risk.owner ? (
                                <span>{risk.owner}</span>
                              ) : (
                                <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded uppercase tracking-wider">Unassigned</span>
                              )}
                            </td>
                            <td className="p-3 text-center flex items-center justify-end gap-2 h-full min-h-[48px]">
                              {score >= 15 && (
                                <button
                                  onClick={() => handleCreateRemediation(risk)}
                                  className="text-white bg-red-600 hover:bg-red-700 px-2 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1 shrink-0 shadow-sm"
                                  title="Create Remediation Task"
                                >
                                  <Activity className="w-3 h-3" />
                                  REMEDIATE
                                </button>
                              )}
                              <button 
                                onClick={() => removeRisk(risk.id)}
                                className="text-slate-400 hover:text-red-500 transition-colors focus:outline-none p-1 shrink-0"
                                title="Remove Risk"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="w-full flex flex-col gap-4 lg:flex-row">
            <div className="w-full lg:w-80 flex flex-col gap-4 flex-shrink-0">
              <div className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-sm">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Add Vendor</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Vendor Name</label>
                    <input type="text" value={newVendor.name || ''} onChange={e => setNewVendor({...newVendor, name: e.target.value})} placeholder="e.g. AWS" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Service</label>
                    <input type="text" value={newVendor.service || ''} onChange={e => setNewVendor({...newVendor, service: e.target.value})} placeholder="e.g. Cloud Hosting" className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Risk Level</label>
                    <select value={newVendor.riskLevel} onChange={e => setNewVendor({...newVendor, riskLevel: e.target.value as any})} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500">
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
                    <select value={newVendor.complianceStatus} onChange={e => setNewVendor({...newVendor, complianceStatus: e.target.value as any})} className="w-full px-3 py-2 border border-slate-200/80 bg-slate-50 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500">
                      <option value="Pending Review">Pending Review</option>
                      <option value="Compliant">Compliant</option>
                      <option value="Non-Compliant">Non-Compliant</option>
                    </select>
                  </div>
                  <button onClick={handleAddVendor} disabled={!newVendor.name || !newVendor.service} className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50">
                    ADD VENDOR
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden flex flex-col min-w-0">
              <div className="p-4 border-b border-slate-100 bg-slate-50 shrink-0">
                <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-slate-700">
                  <Building2 className="w-4 h-4 text-slate-500" />
                  Third-Party Vendor Register
                </h3>
              </div>
              <div className="flex-1 overflow-auto p-4">
                <div className="grid grid-cols-1 gap-4">
                  {vendors.map(vendor => (
                    <div key={vendor.id} className="border border-slate-200 rounded-xl overflow-hidden">
                      <div className="bg-white p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50" onClick={() => setExpandedVendor(expandedVendor === vendor.id ? null : vendor.id)}>
                        <div className="flex items-center gap-4">
                          {expandedVendor === vendor.id ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                          <div>
                            <h4 className="text-sm font-bold text-slate-800">{vendor.name}</h4>
                            <div className="text-xs text-slate-500">{vendor.service}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${vendor.riskLevel === 'Critical' ? 'bg-red-100 text-red-700' : vendor.riskLevel === 'High' ? 'bg-orange-100 text-orange-700' : vendor.riskLevel === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                            {vendor.riskLevel} Risk
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${vendor.complianceStatus === 'Compliant' ? 'bg-emerald-100 text-emerald-700' : vendor.complianceStatus === 'Non-Compliant' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>
                            {vendor.complianceStatus}
                          </span>
                          <button onClick={(e) => { e.stopPropagation(); handleRemoveVendor(vendor.id); }} className="text-slate-400 hover:text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                      
                      {expandedVendor === vendor.id && (
                        <div className="border-t border-slate-100 bg-slate-50 p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Assessments & Audits</h5>
                              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto pr-2">
                                {vendor.assessments.map(a => (
                                  <div key={a.id} className="bg-white border border-slate-200 p-3 rounded-lg">
                                    <div className="flex justify-between items-center mb-1">
                                      <span className="text-[10px] font-bold text-slate-500 uppercase">{a.date}</span>
                                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${a.status === 'Pass' ? 'bg-emerald-100 text-emerald-700' : a.status === 'Fail' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{a.status} (Score: {a.score})</span>
                                    </div>
                                    <p className="text-xs text-slate-600">{a.notes}</p>
                                  </div>
                                ))}
                                {vendor.assessments.length === 0 && <p className="text-xs text-slate-400">No assessments recorded.</p>}
                              </div>
                              <div className="bg-white border border-slate-200 p-3 rounded-lg">
                                <div className="grid grid-cols-2 gap-2 mb-2">
                                  <input type="date" value={newAssessment.date || ''} onChange={e => setNewAssessment({...newAssessment, date: e.target.value})} className="px-2 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500" />
                                  <input type="number" placeholder="Score (0-100)" value={newAssessment.score || ''} onChange={e => setNewAssessment({...newAssessment, score: Number(e.target.value)})} className="px-2 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500" />
                                  <select value={newAssessment.status || 'Pass'} onChange={e => setNewAssessment({...newAssessment, status: e.target.value as any})} className="px-2 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500 bg-white">
                                    <option value="Pass">Pass</option>
                                    <option value="Fail">Fail</option>
                                    <option value="Conditional">Conditional</option>
                                  </select>
                                  <input type="text" placeholder="Notes" value={newAssessment.notes || ''} onChange={e => setNewAssessment({...newAssessment, notes: e.target.value})} className="px-2 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500" />
                                </div>
                                <button onClick={() => handleAddAssessment(vendor.id)} disabled={!newAssessment.date || !newAssessment.score} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded text-xs font-bold transition-colors disabled:opacity-50">LOG ASSESSMENT</button>
                              </div>
                            </div>
                            
                            <div>
                              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3 flex items-center gap-2"><Server className="w-4 h-4 text-blue-500" /> Linked Controls</h5>
                              <div className="flex flex-wrap gap-2">
                                {vendor.linkedControls.length > 0 ? (
                                  vendor.linkedControls.map(c => (
                                    <span key={c} className="bg-blue-50 border border-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">{c}</span>
                                  ))
                                ) : (
                                  <span className="text-xs text-slate-400">No linked controls.</span>
                                )}
                              </div>
                              <div className="mt-4 pt-4 border-t border-slate-200">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Assign Control</label>
                                <select 
                                  onChange={e => {
                                    if(e.target.value && !vendor.linkedControls.includes(e.target.value)){
                                      setVendors(vendors.map(v => v.id === vendor.id ? {...v, linkedControls: [...v.linkedControls, e.target.value]} : v));
                                    }
                                  }} 
                                  className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg text-xs focus:ring-1 focus:ring-blue-500"
                                >
                                  <option value="">Select a control...</option>
                                  <option value="A.15.1.1">A.15.1.1 - InfoSec policy for supplier relationships</option>
                                  <option value="A.15.1.2">A.15.1.2 - Addressing security in supplier agreements</option>
                                  <option value="A.15.1.3">A.15.1.3 - Info and communication tech supply chain</option>
                                  <option value="A.15.2.1">A.15.2.1 - Monitoring and review of supplier services</option>
                                  <option value="A.15.2.2">A.15.2.2 - Managing changes to supplier services</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

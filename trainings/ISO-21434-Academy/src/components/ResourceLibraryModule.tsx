import React from 'react';
import { ArrowLeft, FileText, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ResourceLibraryModuleProps {
  onBack: () => void;
}

export const ResourceLibraryModule: React.FC<ResourceLibraryModuleProps> = ({ onBack }) => {
  const resources = [
    {
      id: 1,
      title: 'ISO/SAE 21434 Clause 15: TARA Cheatsheet',
      description: 'Quick reference guide for Threat Analysis and Risk Assessment steps, damage scenarios, and attack feasibility.',
      type: 'PDF',
      color: 'bg-emerald-100',
      iconColor: 'text-emerald-700'
    },
    {
      id: 2,
      title: 'CAL (Cybersecurity Assurance Level) Matrix',
      description: 'Determination matrix mapping Impact and Attack Vector to determine CAL 1 through CAL 4.',
      type: 'Reference',
      color: 'bg-sky-100',
      iconColor: 'text-sky-700'
    },
    {
      id: 3,
      title: 'Item Definition Template',
      description: 'Standard template for Clause 8 item definition including boundary mapping and interface analysis.',
      type: 'Template',
      color: 'bg-amber-100',
      iconColor: 'text-amber-700'
    },
    {
      id: 4,
      title: 'CSMS Audit Checklist',
      description: 'Comprehensive checklist for organizational cybersecurity management system readiness.',
      type: 'Checklist',
      color: 'bg-rose-100',
      iconColor: 'text-rose-700'
    },
    {
      id: 5,
      title: 'Post-Development Phase Guide',
      description: 'Overview of incident response, vulnerability management, and OTA update requirements.',
      type: 'Guide',
      color: 'bg-indigo-100',
      iconColor: 'text-indigo-700'
    },
    {
      id: 6,
      title: 'Supplier Interface Agreement (DIA)',
      description: 'Example framework for establishing cybersecurity responsibilities between OEM and Tier 1 suppliers.',
      type: 'Template',
      color: 'bg-fuchsia-100',
      iconColor: 'text-fuchsia-700'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-indigo-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <FileText className="w-5 h-5" />
          <span>Resource Library</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a]">
        <div className="mb-8 border-b-2 border-slate-200 pb-6">
          <h2 className="text-2xl font-black text-slate-900">Cheat Sheets & Templates</h2>
          <p className="text-slate-600 mt-2">Downloadable offline resources, templates, and quick reference materials for applying ISO 21434 in real-world engineering.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div key={resource.id} className={`${resource.color} border-3 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0_0_#0f172a] flex flex-col`}>
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 bg-white/50 rounded-xl border-2 border-slate-900 flex items-center justify-center ${resource.iconColor}`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase bg-slate-900 text-white px-2 py-1 rounded">
                  {resource.type}
                </span>
              </div>
              
              <h3 className="font-black text-slate-900 text-lg mb-2">{resource.title}</h3>
              <p className="text-sm font-medium text-slate-700 mb-6 flex-1">{resource.description}</p>
              
              <button 
                onClick={() => soundFX.playClick()}
                className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-900 py-2.5 rounded-xl font-black text-sm text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <Download className="w-4 h-4" /> Download Asset
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

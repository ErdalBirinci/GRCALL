import React, { useState } from 'react';
import { Briefcase, CheckCircle2, XCircle, ShieldCheck, Search } from 'lucide-react';

export const DueDiligenceScreener: React.FC = () => {
  const [vendorName, setVendorName] = useState('Pacific Bridge Logistics Ltd.');
  const [hasPEP, setHasPEP] = useState(true);
  const [hasAntiBribClause, setHasAntiBribClause] = useState(false);
  const [auditRights, setAuditRights] = useState(false);
  const [screened, setScreened] = useState(false);

  const isApproved = !hasPEP && hasAntiBribClause && auditRights;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600">
          <Briefcase className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Third-Party Due Diligence Screener (ISO 37301 Clause 8.3)</h3>
          <p className="text-sm text-slate-600">Vet vendors and intermediaries before onboarding.</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Vendor / Intermediary Name</label>
          <input
            type="text"
            value={vendorName}
            onChange={(e) => setVendorName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800"
          />
        </div>

        <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hasPEP}
              onChange={(e) => setHasPEP(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span className="text-sm font-medium text-slate-800">Has Politically Exposed Person (PEP) ownership links</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hasAntiBribClause}
              onChange={(e) => setHasAntiBribClause(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span className="text-sm font-medium text-slate-800">Agreed to Anti-Corruption Contractual Clauses</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={auditRights}
              onChange={(e) => setAuditRights(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span className="text-sm font-medium text-slate-800">Granted Unrestricted Compliance Audit Rights</span>
          </label>
        </div>

        <button
          onClick={() => setScreened(true)}
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition shadow-sm flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4" /> Run Compliance Screening
        </button>
      </div>

      {screened && (
        <div className={`p-4 rounded-xl border ${isApproved ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <div className="flex items-center gap-2 font-bold mb-1">
            {isApproved ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <XCircle className="w-5 h-5 text-rose-600" />}
            {isApproved ? 'Vendor Approved for Onboarding' : 'Vendor Rejected / Requires Enhanced Due Diligence'}
          </div>
          <p className="text-sm">
            {isApproved
              ? `${vendorName} satisfies all ISO 37301 Clause 8.3 third-party requirements with proper contractual protections.`
              : `${vendorName} presents unmitigated corruption risks (PEP ownership or missing audit rights). Do not onboard without senior compliance sign-off.`}
          </p>
        </div>
      )}
    </div>
  );
};

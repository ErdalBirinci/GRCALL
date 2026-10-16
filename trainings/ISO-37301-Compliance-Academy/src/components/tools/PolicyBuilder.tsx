import React, { useState } from 'react';
import { FileText, Copy, Check } from 'lucide-react';

export const PolicyBuilder: React.FC = () => {
  const [companyName, setCompanyName] = useState('Apex Global Corp');
  const [copied, setCopied] = useState(false);

  const policyText = `COMPLIANCE POLICY STATEMENT (${companyName})
In accordance with ISO 37301 Clause 5.2, top management and all personnel of ${companyName} are committed to:
1. Conducting all business activities with absolute integrity, honesty, and adherence to legal obligations.
2. Maintaining zero tolerance for bribery, corruption, and unethical conduct.
3. Ensuring the independence and authority of the compliance function.
4. Providing safe, confidential reporting channels (speak-up) with absolute protection against retaliation.
5. Continually improving our Compliance Management System (CMS) performance.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(policyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Compliance Policy Builder (ISO 37301 Clause 5.2)</h3>
          <p className="text-sm text-slate-600">Generate a standardized ISO 37301 compliant executive policy statement.</p>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-slate-700 mb-1">Organization Name</label>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
        />
      </div>

      <div className="relative bg-slate-50 p-4 rounded-xl border border-slate-200 mb-4 font-mono text-xs text-slate-800 whitespace-pre-line leading-relaxed">
        {policyText}
      </div>

      <button
        onClick={handleCopy}
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        {copied ? 'Copied to Clipboard' : 'Copy Policy Statement'}
      </button>
    </div>
  );
};

import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { mockControls } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Search, Filter, Download } from 'lucide-react';

export const Controls = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredControls = mockControls.filter(ctrl => 
    ctrl.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    ctrl.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Implemented': return 'success';
      case 'Partially Implemented': return 'warning';
      case 'Not Implemented': return 'danger';
      case 'Not Applicable': return 'default';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-vp-dark">Annex A Controls (SoA)</h2>
          <p className="text-vp-dark/60 text-sm mt-1">Statement of Applicability and ISO 42001 specific AI controls adaptation status.</p>
        </div>
        <button className="bg-white/60 backdrop-blur-3xl border border-vp-dark/10 hover:bg-vp-bg/60 text-vp-dark/90 px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 shadow-md transition-colors">
          <Download className="w-4 h-4" />
          Download Report
        </button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-vp-dark/10 flex flex-col sm:flex-row gap-4 justify-between bg-white/60 backdrop-blur-3xl rounded-t-xl">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search control code or name..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 w-full bg-vp-bg/60 border border-vp-dark/10 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center justify-center gap-2 px-4 py-2 border border-vp-dark/10 rounded-md text-sm font-semibold shadow-md text-vp-dark/90 hover:bg-vp-bg/60 transition-colors">
                <Filter className="w-4 h-4" />
                Status
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-[10px] text-slate-400 border-b border-vp-dark/10 uppercase tracking-widest bg-transparent">
                <tr>
                  <th className="px-6 py-3 font-bold">Code</th>
                  <th className="px-6 py-3 font-bold">Control Name</th>
                  <th className="px-6 py-3 font-bold text-center">Domain</th>
                  <th className="px-6 py-3 font-bold text-center">Status</th>
                  <th className="px-6 py-3 font-bold">Evidence / Description</th>
                </tr>
              </thead>
              <tbody className="text-xs">
                {filteredControls.map((ctrl) => (
                  <tr key={ctrl.id} className="border-b border-slate-50 hover:bg-vp-bg/60 transition-colors">
                    <td className="px-6 py-4 font-bold text-vp-dark whitespace-nowrap">
                      {ctrl.code}
                    </td>
                    <td className="px-6 py-4 font-medium text-vp-dark">
                      {ctrl.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[10px] uppercase font-bold text-vp-dark/60 bg-vp-bg/80 px-2 py-0.5 rounded-full">{ctrl.domain}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant={getStatusBadge(ctrl.status)}>{ctrl.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-vp-dark/60 text-xs">
                      {ctrl.evidence || <span className="italic text-slate-400">No evidence uploaded</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

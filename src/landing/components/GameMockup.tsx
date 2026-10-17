import { Shield, Settings, Save, Users, BarChart3, FileText } from 'lucide-react';

export function GameMockup() {
  return (
    <div
      role="img"
      aria-label="Screenshot of a GRCALL training: the roadmap header, operational metrics sidebar and a policy document step of the OCEG GRCP simulation."
      className="w-full bg-[#fcfbf9] text-left font-sans flex flex-col relative overflow-hidden"
      style={{ height: '600px' }}
    >
      
      {/* Top Header */}
      {/* min-h-20 + flex-wrap: the right-hand block is wider than the space left beside a
          wrapped title on a ~1000px viewport, so without wrapping the title overflowed this
          fixed-height bar and painted over the sidebar label below it. */}
      <div className="min-h-20 border-b border-gray-200 bg-[#fcfbf9] flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-3 shrink-0 relative z-10">

        {/* Left Side */}
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold text-teal-700 tracking-wider">MASTER OF RISK: OCEG GRCP</span>
            <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100 flex items-center gap-1">
              <Shield className="w-3 h-3" /> BE A GRCP
            </span>
          </div>
          <div className="text-xl font-bold text-gray-900 tracking-tight leading-tight">Company Security Roadmap</div>
        </div>

        {/* Center / Right Side */}
        <div className="flex flex-wrap items-center gap-4 justify-end">
          
          {/* Level & Progress */}
          <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full py-1.5 px-3 shadow-sm">
            <div className="flex items-center gap-2 pr-4 border-r border-gray-100">
              <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center border border-teal-100">
                <Shield className="w-4 h-4 text-teal-700" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-700 uppercase leading-tight">Level</span>
                <span className="text-sm font-bold text-gray-900 leading-tight">1</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1 w-24">
              <div className="flex justify-between text-[9px] font-bold text-gray-700 uppercase">
                <span>Audit Readiness</span>
                <span className="text-teal-700 bg-teal-50 px-1 rounded">0%</span>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-teal-700 w-0 h-full"></div>
              </div>
            </div>

            <div className="flex flex-col gap-1 w-24 pl-2 border-l border-gray-100">
              <div className="flex justify-between text-[9px] font-bold text-gray-700 uppercase">
                <span>Maturity Score</span>
                <span className="text-blue-700 bg-blue-50 px-1 rounded">0%</span>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 w-0 h-full"></div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center gap-2 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              Performance Trend
            </div>
            <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center gap-2 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Users className="w-4 h-4 text-blue-500" />
              Stakeholders
            </div>
            <div className="h-9 px-4 bg-orange-50 border border-orange-200 text-orange-800 rounded-lg flex items-center gap-2 text-xs font-bold hover:bg-orange-100 transition-colors">
              Skip to Step 4
            </div>
            <div className="w-9 h-9 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Settings className="w-4 h-4" />
            </div>
            <div className="h-9 px-4 bg-teal-700 text-white rounded-lg flex items-center gap-2 text-xs font-bold hover:bg-teal-800 transition-colors shadow-sm">
              <Save className="w-4 h-4" />
              Save
            </div>
          </div>

          {/* Status block */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="flex flex-col items-end">
               <span className="text-[9px] font-bold text-gray-700 uppercase">Active Phase</span>
               <span className="text-xs font-bold text-gray-900">1. Phase 1</span>
            </div>
            <div className="flex flex-col items-end bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
               {/* blue-700, not blue-400: this label sits on bg-blue-50 and 400 only
                   reaches 2.4:1, below the 4.5:1 a 9px bold label needs. */}
               <span className="text-[9px] font-bold text-blue-700 uppercase">Status</span>
               <span className="text-xs font-bold text-blue-700">Document Step</span>
            </div>
          </div>

        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative z-0">
        {/* Sidebar */}
        <div className="w-64 bg-[#f8f7f4] border-r border-gray-200 flex flex-col justify-between shrink-0 shadow-[inset_-4px_0_10px_rgba(0,0,0,0.02)] relative z-10">
          
          <div tabIndex={0} className="p-5 flex flex-col gap-6 overflow-y-auto">
            {/* Operational Metrics */}
            <div>
              <div className="text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-4 flex justify-between items-center">
                Operational Metrics
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
                    <span className="flex items-center gap-1">Value Creation / Perf. <div className="w-3 h-3 rounded-full border border-gray-300 text-[8px] flex items-center justify-center text-gray-700">?</div></span>
                    <span className="text-gray-900 font-bold">50%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-400 w-1/2 h-full"></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
                    <span className="flex items-center gap-1">Risk Resilience <div className="w-3 h-3 rounded-full border border-gray-300 text-[8px] flex items-center justify-center text-gray-700">?</div></span>
                    <span className="text-gray-900 font-bold">50%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-400 w-1/2 h-full"></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
                    <span className="flex items-center gap-1">Culture & Agility <div className="w-3 h-3 rounded-full border border-gray-300 text-[8px] flex items-center justify-center text-gray-700">?</div></span>
                    <span className="text-gray-900 font-bold">50%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-400 w-1/2 h-full"></div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
                    <span className="flex items-center gap-1">Principled Performance <div className="w-3 h-3 rounded-full border border-gray-300 text-[8px] flex items-center justify-center text-gray-700">?</div></span>
                    <span className="text-gray-900 font-bold">50%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-400 w-1/2 h-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Tasks */}
            <div className="mt-2">
              <div className="flex justify-between items-center mb-4">
                <div className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">
                  Daily Tasks
                </div>
                <span className="bg-orange-100 text-orange-800 text-[9px] font-bold px-2 py-0.5 rounded uppercase">0 Points</span>
              </div>
              
              <div className="flex flex-col gap-3">
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm flex flex-col gap-1 cursor-pointer hover:border-gray-300 transition-colors relative">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-gray-900">First Step</span>
                    <span className="text-[9px] font-bold border border-gray-200 text-gray-700 px-1.5 py-0.5 rounded-full bg-gray-50">+50</span>
                  </div>
                  <span className="text-[10px] text-gray-700 leading-tight pr-4">Make your first decision in the simulation.</span>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm flex flex-col gap-1 cursor-pointer hover:border-gray-300 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-gray-900">Maintain High Morale</span>
                    <span className="text-[9px] font-bold border border-gray-200 text-gray-700 px-1.5 py-0.5 rounded-full bg-gray-50">+100</span>
                  </div>
                  <span className="text-[10px] text-gray-700 leading-tight pr-4">Take an action that boosts motivation.</span>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm flex flex-col gap-1 cursor-pointer hover:border-gray-300 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-gray-900">Crisis Management</span>
                    <span className="text-[9px] font-bold border border-gray-200 text-gray-700 px-1.5 py-0.5 rounded-full bg-gray-50">+150</span>
                  </div>
                  <span className="text-[10px] text-gray-700 leading-tight pr-4">Respond to a random risk event.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tabs */}
          <div className="p-4 border-t border-gray-200 bg-[#f8f7f4]">
            <div className="flex bg-gray-200 p-0.5 rounded-lg">
              <div className="flex-1 bg-teal-700 text-white text-[11px] font-bold py-2 rounded-md shadow-sm">MAP</div>
              <div className="flex-1 text-gray-700 text-[11px] font-bold py-2 rounded-md hover:bg-gray-100 transition-colors">CONTROLS</div>
            </div>
            
            <div className="mt-4 flex items-center gap-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm cursor-pointer hover:border-gray-300 transition-colors">
              <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 font-bold text-xs">
                1
              </div>
              <span className="text-xs font-bold text-gray-900 uppercase">Phase 1</span>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div tabIndex={0} className="flex-1 bg-white overflow-y-auto p-10 relative">
          
          <div className="max-w-4xl mx-auto flex flex-col gap-6">
            
            <div className="flex flex-col items-start gap-4">
               <span className="bg-teal-50 border border-teal-200 text-teal-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3 h-3" /> Senaryo 1: Documentation
               </span>
               
               <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm w-full relative">
                  <span className="text-[9px] font-bold text-gray-700 uppercase tracking-wider mb-2 block">Phase Progress</span>
                  <p className="text-sm text-gray-700 font-medium">Follow the instructions and choose the best approach for this step.</p>
                  <div className="absolute top-3 right-3 text-gray-700 hover:text-gray-700">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
               </div>
            </div>

            <div>
              <div className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Understanding the Organizational Context</div>
              <p className="text-[15px] text-gray-700 leading-relaxed mb-6 font-medium">
                OCEG GRCP 'Learn' component: Understand external and internal context, identify stakeholders, and define the organization's culture and values.
              </p>
              <div className="bg-[#fcfbf9] border border-gray-200 rounded-xl px-5 py-4 flex items-center text-sm font-mono text-gray-700">
                <span className="text-teal-700 font-bold mr-2 uppercase tracking-wide text-xs">Context:</span>
                <span className="italic">Component 1: Learn - Context & Culture</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-0">
              {/* Document Tabs */}
              <div className="flex gap-8 border-b border-gray-200 px-2">
                <div className="pb-3 border-b-2 border-teal-500 text-teal-700 font-bold text-sm tracking-wide uppercase">
                  Draft Document
                </div>
                <div className="pb-3 border-b-2 border-transparent text-gray-700 hover:text-gray-700 font-bold text-sm tracking-wide uppercase flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> Risk Mitigation
                </div>
              </div>

              {/* Document View */}
              <div className="mt-6 bg-white border-2 border-teal-100 rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                
                {/* Doc Header */}
                <div className="bg-teal-50/50 border-b border-teal-100 px-6 py-4 flex justify-between items-center">
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-700 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5 text-gray-700">
                      <FileText className="w-4 h-4 text-teal-500" /> Corporate DMS
                    </span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>Document-No: <span className="text-teal-700">ISMS-POL-001</span></span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-bold uppercase">
                    <span className="bg-orange-100 text-orange-800 px-2.5 py-1 rounded">Awaiting Approval</span>
                    <span className="text-gray-700">v1.0-Draft</span>
                  </div>
                </div>

                {/* Doc Body */}
                <div className="p-10 flex flex-col gap-8 bg-white">
                  <div className="text-center font-black text-lg text-gray-900 tracking-wider">ORGANIZATIONAL CONTEXT & STAKEHOLDER ANALYSIS</div>
                  
                  <div className="flex flex-col gap-6 font-serif">
                    
                    <div className="flex flex-col gap-2">
                      <div className="text-sm font-bold text-gray-900 uppercase tracking-wider font-sans">1. Purpose</div>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        To identify the internal and external factors that influence Company's ability to achieve Principled Performance.
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="text-sm font-bold text-gray-900 uppercase tracking-wider font-sans">2. External Context</div>
                      <ul className="flex flex-col gap-2 text-gray-700 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 mt-1">-</span>
                          Regulatory environment is becoming stricter.
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 mt-1">-</span>
                          Market demands emphasize ethical supply chains.
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="text-sm font-bold text-gray-900 uppercase tracking-wider font-sans">3. Internal Context</div>
                      <ul className="flex flex-col gap-2 text-gray-700 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="text-teal-500 mt-1">-</span>
                          High growth rate, but siloed departments.
                        </li>
                      </ul>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

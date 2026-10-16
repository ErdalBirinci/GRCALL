import React, { useState } from 'react';
import { 
  INITIAL_COMPLIANCE_ACTIONS, 
  KQL_SAMPLE_QUERIES, 
  ComplianceScoreAction, 
  IncidentActionState 
} from '../data/labsData';
import { 
  ShieldCheck, 
  Wrench, 
  Lock, 
  Search, 
  BarChart3, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  Terminal, 
  ShieldAlert, 
  Filter 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LabsViewProps {
  initialLabTab?: 'ca' | 'dlp' | 'xdr' | 'kql' | 'score';
  onAwardXp: (amount: number, labId: string, scorePct: number) => void;
  playSound: (type: 'page' | 'sfx' | 'correct') => void;
}

export const LabsView: React.FC<LabsViewProps> = ({ initialLabTab, onAwardXp, playSound }) => {
  const [activeLabTab, setActiveLabTab] = useState<'ca' | 'dlp' | 'xdr' | 'kql' | 'score'>(initialLabTab || 'ca');

  React.useEffect(() => {
    if (initialLabTab) {
      setActiveLabTab(initialLabTab);
    }
  }, [initialLabTab]);

  // Lab 1: Conditional Access State
  const [caUserGroup, setCaUserGroup] = useState('All Users');
  const [caApp, setCaApp] = useState('All Cloud Apps');
  const [caLocation, setCaLocation] = useState('Any Location');
  const [caRisk, setCaRisk] = useState('High');
  const [caAction, setCaAction] = useState<'block' | 'mfa' | 'allow'>('mfa');
  const [caTested, setCaTested] = useState(false);

  // Lab 2: Purview DLP State
  const [dlpSits, setDlpSits] = useState<string[]>(['Credit Card Number']);
  const [dlpWorkloads, setDlpWorkloads] = useState<string[]>(['Exchange Email', 'Teams Chat']);
  const [dlpAction, setDlpAction] = useState<'block_external' | 'notify_only'>('block_external');
  const [testPayloadText, setTestPayloadText] = useState('Here is customer card: 4532 0112 9845 2201 EXP 08/28');
  const [dlpTestResult, setDlpTestResult] = useState<string | null>(null);

  // Lab 3: Defender XDR Incident State
  const [xdrRemediation, setXdrRemediation] = useState<IncidentActionState>({
    deviceIsolated: false,
    emailDeleted: false,
    userDisabled: false,
    passwordReset: false,
  });

  // Lab 4: Sentinel KQL State
  const [selectedKqlId, setSelectedKqlId] = useState('failed_logins');
  const [kqlExecuted, setKqlExecuted] = useState(false);

  // Lab 5: Compliance Score Actions State
  const [complianceActions, setComplianceActions] = useState<ComplianceScoreAction[]>(INITIAL_COMPLIANCE_ACTIONS);

  // Handlers for Lab 1: Conditional Access
  const handleTestCA = () => {
    setCaTested(true);
    playSound('correct');
    onAwardXp(150, 'ca_lab', 100);
  };

  // Handlers for Lab 2: Purview DLP
  const handleTestDLP = () => {
    if (testPayloadText.includes('4532') || testPayloadText.includes('card') || testPayloadText.includes('123-45')) {
      if (dlpAction === 'block_external') {
        setDlpTestResult('🛡️ PURVIEW DLP ACTION ENGAGED: Payload containing Sensitive Information Type (Credit Card / SSN) BLOCKED from external transfer!');
        playSound('correct');
        onAwardXp(150, 'dlp_lab', 100);
      } else {
        setDlpTestResult('⚠️ WARNING: Policy configured as Notify Only. Data sent externally with audit alert triggered.');
        playSound('sfx');
      }
    } else {
      setDlpTestResult('✅ No Sensitive Information Types detected in test payload text.');
      playSound('page');
    }
  };

  const toggleSit = (sit: string) => {
    setDlpSits(prev => 
      prev.includes(sit) ? prev.filter(s => s !== sit) : [...prev, sit]
    );
  };

  // Handlers for Lab 3: Defender XDR
  const toggleXdrAction = (key: keyof IncidentActionState) => {
    setXdrRemediation(prev => {
      const next = { ...prev, [key]: !prev[key] };
      playSound('sfx');
      const count = Object.values(next).filter(Boolean).length;
      if (count === 4) {
        playSound('correct');
        confetti({ particleCount: 50, spread: 60 });
        onAwardXp(200, 'xdr_lab', 100);
      }
      return next;
    });
  };

  // Handlers for Lab 5: Compliance Score
  const toggleComplianceAction = (id: string) => {
    setComplianceActions(prev => {
      const next = prev.map(a => a.id === id ? { ...a, completed: !a.completed } : a);
      playSound('correct');
      const totalEarned = next.reduce((sum, item) => item.completed ? sum + item.points : sum, 0);
      if (totalEarned === 100) {
        confetti({ particleCount: 80, spread: 80 });
      }
      onAwardXp(50, 'score_lab', totalEarned);
      return next;
    });
  };

  const currentEarnedPoints = complianceActions.reduce((sum, item) => item.completed ? sum + item.points : sum, 0);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-emerald-300 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-black text-white font-black text-xs px-3 py-1 rounded uppercase tracking-wider">
            INTERACTIVE SECURITY SIMULATORS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight mt-1">
            MICROSOFT HANDS-ON COMPLIANCE LABS
          </h2>
          <p className="font-bold text-black/90 text-sm mt-1">
            Gain practical, exam-ready skills by simulating Conditional Access, DLP, Defender XDR incident response, Sentinel KQL queries, and Compliance Manager scoring.
          </p>
        </div>
      </div>

      {/* Lab Tabs */}
      <div className="flex items-center gap-2 border-b-3 border-black pb-3 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveLabTab('ca')}
          className={`flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] shrink-0 rounded-xl border-2 border-black font-black text-xs sm:text-sm uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            activeLabTab === 'ca' ? 'bg-cyan-300 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100 text-black'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>1. CONDITIONAL ACCESS</span>
        </button>

        <button
          onClick={() => setActiveLabTab('dlp')}
          className={`flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] shrink-0 rounded-xl border-2 border-black font-black text-xs sm:text-sm uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            activeLabTab === 'dlp' ? 'bg-purple-300 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100 text-black'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>2. PURVIEW DLP ENGINE</span>
        </button>

        <button
          onClick={() => setActiveLabTab('xdr')}
          className={`flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] shrink-0 rounded-xl border-2 border-black font-black text-xs sm:text-sm uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            activeLabTab === 'xdr' ? 'bg-red-400 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100 text-black'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>3. DEFENDER XDR INCIDENT</span>
        </button>

        <button
          onClick={() => setActiveLabTab('kql')}
          className={`flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] shrink-0 rounded-xl border-2 border-black font-black text-xs sm:text-sm uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            activeLabTab === 'kql' ? 'bg-amber-300 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100 text-black'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>4. SENTINEL KQL</span>
        </button>

        <button
          onClick={() => setActiveLabTab('score')}
          className={`flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] shrink-0 rounded-xl border-2 border-black font-black text-xs sm:text-sm uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            activeLabTab === 'score' ? 'bg-emerald-300 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100 text-black'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>5. COMPLIANCE SCORE</span>
        </button>
      </div>

      {/* LAB 1: CONDITIONAL ACCESS POLICY BUILDER */}
      {activeLabTab === 'ca' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <div>
              <span className="font-black text-xs bg-cyan-300 text-black px-2 py-0.5 rounded border border-black uppercase">
                LAB 1: MICROSOFT ENTRA ID
              </span>
              <h3 className="font-black text-xl text-black uppercase mt-1">
                CONDITIONAL ACCESS POLICY BUILDER
              </h3>
            </div>
            <span className="bg-black text-white font-black text-xs px-2.5 py-1 rounded">
              SIGNALS → DECISIONS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Configuration Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-50 border-3 border-black p-4 rounded-xl space-y-3">
                <span className="font-black text-xs text-black uppercase block">1. ASSIGNMENTS & SIGNALS:</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
                  <div>
                    <label className="block text-slate-600 mb-1">TARGET USERS:</label>
                    <select 
                      value={caUserGroup} 
                      onChange={e => setCaUserGroup(e.target.value)}
                      className="w-full bg-white border-2 border-black p-2 rounded-lg font-bold"
                    >
                      <option>All Users</option>
                      <option>Finance Department</option>
                      <option>Global Administrators</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">TARGET CLOUD APP:</label>
                    <select 
                      value={caApp} 
                      onChange={e => setCaApp(e.target.value)}
                      className="w-full bg-white border-2 border-black p-2 rounded-lg font-bold"
                    >
                      <option>All Cloud Apps</option>
                      <option>Microsoft 365 Exchange</option>
                      <option>Azure Management Portal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">NETWORK LOCATION:</label>
                    <select 
                      value={caLocation} 
                      onChange={e => setCaLocation(e.target.value)}
                      className="w-full bg-white border-2 border-black p-2 rounded-lg font-bold"
                    >
                      <option>Any Location (Untrusted External)</option>
                      <option>Trusted Corporate IP Network</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">ENTRA RISK LEVEL:</label>
                    <select 
                      value={caRisk} 
                      onChange={e => setCaRisk(e.target.value)}
                      className="w-full bg-white border-2 border-black p-2 rounded-lg font-bold"
                    >
                      <option>High Sign-in Risk</option>
                      <option>Medium Risk</option>
                      <option>Low / None</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border-3 border-black p-4 rounded-xl space-y-2">
                <span className="font-black text-xs text-black uppercase block">2. ACCESS CONTROLS (DECISION):</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-black">
                  <button
                    onClick={() => setCaAction('mfa')}
                    className={`p-2.5 rounded-lg border-2 border-black text-center ${
                      caAction === 'mfa' ? 'bg-cyan-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white'
                    }`}
                  >
                    REQUIRE MFA
                  </button>

                  <button
                    onClick={() => setCaAction('block')}
                    className={`p-2.5 rounded-lg border-2 border-black text-center ${
                      caAction === 'block' ? 'bg-red-400 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white text-black'
                    }`}
                  >
                    BLOCK ACCESS
                  </button>

                  <button
                    onClick={() => setCaAction('allow')}
                    className={`p-2.5 rounded-lg border-2 border-black text-center ${
                      caAction === 'allow' ? 'bg-emerald-300 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white'
                    }`}
                  >
                    GRANT ALLOW
                  </button>
                </div>
              </div>

              <button
                onClick={handleTestCA}
                className="w-full py-3 bg-cyan-400 hover:bg-cyan-300 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
              >
                TEST SIMULATED SIGN-IN SCENARIO →
              </button>
            </div>

            {/* Live Evaluation Box */}
            <div className="lg:col-span-5 bg-slate-900 text-emerald-400 font-mono text-xs p-5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-emerald-800 pb-2">
                  <span className="font-bold text-slate-400">ENTRA CA ENGINE LOG</span>
                  <span className="text-[10px] bg-emerald-900 text-emerald-300 px-1.5 py-0.5 rounded">
                    REAL-TIME EVAL
                  </span>
                </div>

                <div className="space-y-1">
                  <p>► Target Users: <span className="text-white">{caUserGroup}</span></p>
                  <p>► Cloud App: <span className="text-white">{caApp}</span></p>
                  <p>► Location Signal: <span className="text-white">{caLocation}</span></p>
                  <p>► Risk Telemetry: <span className="text-white">{caRisk}</span></p>
                  <p className="pt-2 border-t border-emerald-800">
                    ► Decision Control: <span className="text-yellow-300 uppercase font-black">{caAction.toUpperCase()}</span>
                  </p>
                </div>

                {caTested && (
                  <div className="mt-4 p-3 bg-emerald-950 border border-emerald-500 rounded-lg text-emerald-200">
                    <p className="font-bold text-white mb-1">🎉 POLICY EVALUATION SUCCESS!</p>
                    <p>
                      Inbound attacker attempt from untrusted IP with high risk was intercepted! Enforced {caAction.toUpperCase()} rule before token issuance.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 text-[11px] text-slate-400 italic">
                SC-900 Tip: Conditional Access policies operate using Signals (User, Location, Device, App, Risk) to make Decisions.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: PURVIEW DLP & SIT ENGINE */}
      {activeLabTab === 'dlp' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <div>
              <span className="font-black text-xs bg-purple-300 text-black px-2 py-0.5 rounded border border-black uppercase">
                LAB 2: MICROSOFT PURVIEW
              </span>
              <h3 className="font-black text-xl text-black uppercase mt-1">
                DATA LOSS PREVENTION (DLP) RULE ENGINE
              </h3>
            </div>
            <span className="bg-black text-white font-black text-xs px-2.5 py-1 rounded">
              SIT PATTERN DETECTOR
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-slate-50 border-3 border-black p-4 rounded-xl space-y-2">
                <span className="font-black text-xs text-black uppercase block">SELECT SENSITIVE INFORMATION TYPES (SITs):</span>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {['Credit Card Number', 'U.S. Social Security Number', 'E.U. Passport Number', 'Custom Regex Source Code'].map(sit => {
                    const isSelected = dlpSits.includes(sit);
                    return (
                      <button
                        key={sit}
                        onClick={() => toggleSit(sit)}
                        className={`px-3 py-1.5 rounded-lg border-2 border-black ${
                          isSelected ? 'bg-purple-300 text-black font-black' : 'bg-white text-slate-700'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}{sit}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-50 border-3 border-black p-4 rounded-xl space-y-2">
                <span className="font-black text-xs text-black uppercase block">WORKLOAD LOCATIONS:</span>
                <p className="text-xs text-slate-600 font-bold">
                  Exchange Email, Teams Chat, SharePoint, OneDrive, Windows Endpoints
                </p>
              </div>

              <div className="bg-slate-50 border-3 border-black p-4 rounded-xl space-y-2">
                <span className="font-black text-xs text-black uppercase block">TEST DLP CONTENT PAYLOAD:</span>
                <textarea
                  value={testPayloadText}
                  onChange={e => setTestPayloadText(e.target.value)}
                  className="w-full bg-white border-2 border-black p-3 rounded-lg text-xs font-bold text-black h-24"
                />
              </div>

              <button
                onClick={handleTestDLP}
                className="w-full py-3 bg-purple-400 hover:bg-purple-300 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
              >
                SCAN PAYLOAD WITH PURVIEW DLP ENGINE →
              </button>
            </div>

            {/* Test Results Output */}
            <div className="lg:col-span-6 bg-purple-50 border-3 border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div className="space-y-3">
                <span className="font-black text-xs bg-black text-purple-300 px-2 py-0.5 rounded uppercase">
                  DLP POLICY ENGINE OUTPUT
                </span>

                {dlpTestResult ? (
                  <div className="bg-white border-2 border-black p-4 rounded-xl font-extrabold text-sm text-black space-y-2">
                    <p>{dlpTestResult}</p>
                  </div>
                ) : (
                  <p className="text-xs font-bold text-slate-500 italic">
                    Click "Scan Payload" above to evaluate test text against Purview DLP algorithms.
                  </p>
                )}
              </div>

              <div className="mt-4 p-3 bg-white border-2 border-black rounded-xl text-xs font-bold text-black">
                💡 SC-900 Tip: DLP rules can Block, Warn with policy tips, or allow business overrides with justification.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: DEFENDER XDR INCIDENT INVESTIGATION */}
      {activeLabTab === 'xdr' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <div>
              <span className="font-black text-xs bg-red-400 text-white px-2 py-0.5 rounded border border-black uppercase">
                LAB 3: DEFENDER XDR
              </span>
              <h3 className="font-black text-xl text-black uppercase mt-1">
                INCIDENT RESPONSE COMMAND ROOM
              </h3>
            </div>
            <span className="bg-red-500 text-white font-black text-xs px-2.5 py-1 rounded border border-black animate-pulse">
              SEV-1 PHISHING & MALWARE ATTACK
            </span>
          </div>

          <div className="bg-red-50 border-3 border-black p-4 rounded-xl space-y-1">
            <h4 className="font-black text-base text-red-900">INCIDENT #9042: High-Severity Multi-Stage Cyber Attack</h4>
            <p className="text-xs font-extrabold text-black">
              Attacker sent phishing email via Defender for Office 365, executed malicious attachment on Endpoint LAPTOP-FINANCE-04, and attempted credential dump!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              onClick={() => toggleXdrAction('deviceIsolated')}
              className={`border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all ${
                xdrRemediation.deviceIsolated ? 'bg-emerald-300 text-black font-black' : 'bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-sm">1. DEFENDER FOR ENDPOINT: Isolate Workstation</span>
                {xdrRemediation.deviceIsolated && <CheckCircle2 className="w-5 h-5 text-black" />}
              </div>
              <p className="text-xs mt-1 font-bold">Cut network connectivity from LAPTOP-FINANCE-04 to stop lateral spread.</p>
            </div>

            <div 
              onClick={() => toggleXdrAction('emailDeleted')}
              className={`border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all ${
                xdrRemediation.emailDeleted ? 'bg-emerald-300 text-black font-black' : 'bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-sm">2. DEFENDER FOR OFFICE 365: Soft-Delete Email</span>
                {xdrRemediation.emailDeleted && <CheckCircle2 className="w-5 h-5 text-black" />}
              </div>
              <p className="text-xs mt-1 font-bold">Purge malicious phishing email from all internal user mailboxes.</p>
            </div>

            <div 
              onClick={() => toggleXdrAction('userDisabled')}
              className={`border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all ${
                xdrRemediation.userDisabled ? 'bg-emerald-300 text-black font-black' : 'bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-sm">3. ENTRA ID: Revoke User Sessions</span>
                {xdrRemediation.userDisabled && <CheckCircle2 className="w-5 h-5 text-black" />}
              </div>
              <p className="text-xs mt-1 font-bold">Revoke active refresh tokens and mark compromised account high-risk.</p>
            </div>

            <div 
              onClick={() => toggleXdrAction('passwordReset')}
              className={`border-3 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all ${
                xdrRemediation.passwordReset ? 'bg-emerald-300 text-black font-black' : 'bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-sm">4. ENTRA ID PROTECTION: Force Password Reset</span>
                {xdrRemediation.passwordReset && <CheckCircle2 className="w-5 h-5 text-black" />}
              </div>
              <p className="text-xs mt-1 font-bold">Require user to reset password via SSPR with FIDO2 MFA at next login.</p>
            </div>
          </div>
        </div>
      )}

      {/* LAB 4: SENTINEL KQL INVESTIGATOR */}
      {activeLabTab === 'kql' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <div>
              <span className="font-black text-xs bg-amber-300 text-black px-2 py-0.5 rounded border border-black uppercase">
                LAB 4: MICROSOFT SENTINEL
              </span>
              <h3 className="font-black text-xl text-black uppercase mt-1">
                KQL SECURITY LOG INVESTIGATOR
              </h3>
            </div>
            <span className="bg-black text-white font-black text-xs px-2.5 py-1 rounded">
              SIEM TELEMETRY QUERY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-3">
              <span className="font-black text-xs text-black uppercase block">SELECT KQL ANALYTICS QUERY:</span>
              {KQL_SAMPLE_QUERIES.map(q => (
                <div
                  key={q.id}
                  onClick={() => {
                    setSelectedKqlId(q.id);
                    setKqlExecuted(false);
                    playSound('page');
                  }}
                  className={`border-3 border-black p-3 rounded-xl cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    selectedKqlId === q.id ? 'bg-amber-300 text-black font-black' : 'bg-slate-50 text-slate-800'
                  }`}
                >
                  <p className="font-black text-xs">{q.title}</p>
                  <p className="text-[11px] font-bold opacity-80 mt-1">{q.explanation}</p>
                </div>
              ))}

              <button
                onClick={() => {
                  setKqlExecuted(true);
                  playSound('correct');
                  onAwardXp(150, 'kql_lab', 100);
                }}
                className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-black font-black text-sm uppercase border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
              >
                EXECUTE KQL QUERY IN SENTINEL WORKSPACE →
              </button>
            </div>

            <div className="lg:col-span-6 bg-slate-900 p-5 rounded-2xl border-3 border-black text-slate-100 font-mono text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
              <div>
                <span className="text-slate-400 font-bold text-[10px] uppercase block mb-1">KQL QUERY WINDOW:</span>
                <pre className="bg-black p-3 rounded-lg border border-slate-700 text-amber-300 whitespace-pre-wrap">
                  {KQL_SAMPLE_QUERIES.find(q => q.id === selectedKqlId)?.kql}
                </pre>
              </div>

              {kqlExecuted && (
                <div className="space-y-2">
                  <span className="text-emerald-400 font-bold text-[10px] uppercase block">QUERY RESULT DATASETS:</span>
                  <div className="bg-black p-3 rounded-lg border border-emerald-800 overflow-x-auto">
                    <table className="w-full text-[11px] text-left text-slate-200">
                      <thead>
                        <tr className="border-b border-slate-700 text-slate-400">
                          {Object.keys(KQL_SAMPLE_QUERIES.find(q => q.id === selectedKqlId)?.simulatedResult[0] || {}).map((col, idx) => (
                            <th key={idx} className="pb-1 pr-2">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {KQL_SAMPLE_QUERIES.find(q => q.id === selectedKqlId)?.simulatedResult.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-slate-800">
                            {Object.values(row).map((val, cIdx) => (
                              <td key={cIdx} className="py-1 pr-2 text-emerald-300">{String(val)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* LAB 5: COMPLIANCE SCORE BUILDER */}
      {activeLabTab === 'score' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <div>
              <span className="font-black text-xs bg-emerald-300 text-black px-2 py-0.5 rounded border border-black uppercase">
                LAB 5: COMPLIANCE MANAGER
              </span>
              <h3 className="font-black text-xl text-black uppercase mt-1">
                COMPLIANCE SCORE BUILDER
              </h3>
            </div>
            <div className="bg-emerald-400 border-2 border-black px-3 py-1 rounded-lg text-black font-black text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              COMPLIANCE SCORE: {currentEarnedPoints}/100 POINTS
            </div>
          </div>

          <div className="space-y-3">
            <span className="font-black text-xs text-black uppercase block">COMPLETE CUSTOMER IMPROVEMENT ACTIONS TO ELEVATE SCORE:</span>
            {complianceActions.map(action => (
              <div
                key={action.id}
                onClick={() => toggleComplianceAction(action.id)}
                className={`border-3 border-black p-4 rounded-xl cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  action.completed ? 'bg-emerald-100 border-emerald-600' : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg border-2 border-black shrink-0 ${
                    action.completed ? 'bg-emerald-400 text-black' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-black">{action.title}</span>
                      <span className="text-[10px] font-black bg-black text-white px-1.5 py-0.5 rounded">
                        +{action.points} PTS
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 font-bold mt-0.5">{action.description}</p>
                    <p className="text-[11px] text-emerald-900 font-black italic mt-1">
                      💡 Exam Nuggets: {action.sc900Tip}
                    </p>
                  </div>
                </div>

                <span className={`px-3 py-1 rounded-lg font-black text-xs uppercase border-2 border-black ${
                  action.completed ? 'bg-emerald-400 text-black' : 'bg-slate-200 text-slate-700'
                }`}>
                  {action.completed ? 'COMPLETED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

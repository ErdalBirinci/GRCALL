import React from 'react';
import { GameState } from '../types';
import { ShieldCheck, Clock, Award, ArrowRight } from 'lucide-react';

interface Props {
  state: GameState;
  onNext: () => void;
}

export function AfterActionReport({ state, onNext }: Props) {
  const timeTakenMs = (state.scenarioEndTime || Date.now()) - (state.scenarioStartTime || Date.now());
  const minutes = Math.floor(timeTakenMs / 60000);
  const seconds = Math.floor((timeTakenMs % 60000) / 1000);
  
  // Calculate efficiency based on points and time (just a simulated metric for the game)
  const efficiency = Math.max(10, 100 - (minutes * 2));

  return (
    <div className="absolute inset-0 z-40 bg-yellow-50 flex flex-col items-center justify-center p-6 animate-fade-in">
      <div className="max-w-2xl w-full comic-panel overflow-y-auto max-h-full">
        
        <div className="bg-emerald-600 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
          <ShieldCheck className="w-16 h-16 mx-auto mb-4 relative z-10" />
          <h2 className="text-3xl font-black tracking-tight relative z-10 font-display">Scenario Completed!</h2>
          <p className="text-emerald-100 mt-2 font-medium relative z-10">{state.activeScenario}</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-yellow-50 rounded-2xl p-5 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Time Taken</p>
                <p className="text-2xl font-black text-black font-mono font-display">
                  {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
                </p>
              </div>
            </div>
            
            <div className="bg-yellow-50 rounded-2xl p-5 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Efficiency</p>
                <p className="text-2xl font-black text-black font-mono font-display">{efficiency}%</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-2">What You Accomplished</h3>
              <p className="text-sm text-gray-900 leading-relaxed">
                {state.activeScenario === 'The Onboarding Crisis' ? (
                  "By enforcing Multi-Factor Authentication via Conditional Access Policies, you successfully secured the tenant against credential compromise attacks targeting highly privileged accounts."
                ) : state.activeScenario === 'The Leaky Pipeline' ? (
                  "By discovering and rotating the exposed API key and locking down the S3 bucket's public read access, you successfully stopped an active data leak and prevented further unauthorized access."
                ) : state.activeScenario === 'The Insecure IaC Template' ? (
                  "By modifying the IaC template to disable public access and enforce encryption at rest, you proactively prevented a data exposure incident and ensured that customer backups are handled securely."
                ) : (
                  "By identifying and revoking the OAuth token associated with the breached third-party SaaS vendor, you successfully severed their connection to your tenant, halting any potential lateral movement."
                )}
              </p>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <h3 className="text-xs font-bold text-blue-800 uppercase tracking-widest mb-2">Compliance Impact</h3>
              <ul className="text-sm text-blue-900 space-y-2">
                {state.activeScenario === 'The Onboarding Crisis' ? (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>CIS M365 (1.1.1):</strong> Satisfied requirement for MFA on all administrative roles.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>SOC 2 (CC6.3):</strong> Demonstrated logical access authorization based on role.</span>
                    </li>
                  </>
                ) : state.activeScenario === 'The Leaky Pipeline' ? (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>OWASP Top 10 (A01:2021):</strong> Remediated Broken Access Control by securing bucket policies.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>SOC 2 (CC6.1 & CC6.6):</strong> Ensured logical access security and prevented unauthorized exposure of secrets.</span>
                    </li>
                  </>
                ) : state.activeScenario === 'The Insecure IaC Template' ? (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>GDPR Art. 25:</strong> Ensured Data Protection by Design and Default by disabling public access in infrastructure definitions.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>GDPR Art. 32:</strong> Implemented Security of Processing by enabling encryption at rest for sensitive personal data.</span>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>NIS2 Directive (Art. 21):</strong> Successfully managed third-party supply chain risks by severing a breached vendor connection.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span><strong>SOC 2 (CC6.1 & CC6.7):</strong> Maintained logical access security boundaries and prevented unauthorized data transmission.</span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="p-6 bg-yellow-50 border-t border-slate-100 flex justify-end">
          <button 
            onClick={onNext}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm"
          >
            Proceed to Next Scenario
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        
      </div>
    </div>
  );
}

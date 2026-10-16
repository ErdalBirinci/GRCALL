import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { Activity, AlertOctagon, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface AlertItem {
  id: string;
  type: 'incident' | 'scr' | 'monthly';
  title: string;
  description: string;
  userChoice: string;
  correctChoice: string;
  options: { label: string; value: string }[];
  explanation: string;
}

const INITIAL_CONMON_ALERTS: AlertItem[] = [
  {
    id: 'alert-1',
    type: 'incident',
    title: 'CRITICAL ALERT: Suspected PII Data Breach',
    description: 'An unauthorized IP accessed 50 agency records via a compromised API key at 02:15 AM.',
    userChoice: '',
    correctChoice: 'report_1hr',
    options: [
      { label: 'Report to CISA (US-CERT) & FedRAMP PMO within 1 HOUR', value: 'report_1hr' },
      { label: 'Wait for next monthly ConMon report to mention it', value: 'monthly' },
      { label: 'Delete the access logs to conceal the breach', value: 'conceal' }
    ],
    explanation: 'Control IR-6 requires mandatory incident notification within 1 HOUR of confirmation.'
  },
  {
    id: 'alert-2',
    type: 'scr',
    title: 'ARCHITECTURAL CHANGE: Database Engine Migration',
    description: 'DevOps wants to migrate from PostgreSQL to AWS DynamoDB in production next week.',
    userChoice: '',
    correctChoice: 'scr_approval',
    options: [
      { label: 'Submit Significant Change Request (SCR) package to AO before deployment', value: 'scr_approval' },
      { label: 'Deploy immediately during Friday night maintenance', value: 'deploy_now' }
    ],
    explanation: 'Major database migrations alter the authorization boundary and require AO approval via SCR.'
  }
];

interface Props {
  onComplete: () => void;
  soundMuted: boolean;
}

export const ConMonSimulatorLab: React.FC<Props> = ({ onComplete, soundMuted }) => {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_CONMON_ALERTS);
  const [evaluated, setEvaluated] = useState(false);
  const [passed, setPassed] = useState(false);

  const handleSelectChoice = (id: string, value: string) => {
    playSound('click', soundMuted);
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, userChoice: value } : a)));
    setEvaluated(false);
  };

  const handleVerifyOps = () => {
    const allCorrect = alerts.every(a => a.userChoice === a.correctChoice);
    setEvaluated(true);
    if (allCorrect) {
      setPassed(true);
      playSound('fanfare', soundMuted);
    } else {
      setPassed(false);
      playSound('error', soundMuted);
    }
  };

  return (
    <div className="bg-white rounded-xl border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 space-y-6 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-purple-300 text-black px-3 py-1 rounded-full border-2 border-black font-display font-bold text-sm">
            <Activity className="w-4 h-4" /> CONTINUOUS MONITORING COMMAND CENTER
          </div>
          <h3 className="font-comic text-2xl text-slate-900 mt-2">
            HANDLE CONMON INCIDENTS & CHANGE REQUESTS
          </h3>
          <p className="text-sm text-slate-600">
            Maintain your active ATO! Execute 1-hour breach notifications and process Significant Change Requests (SCR) appropriately.
          </p>
        </div>
        <button
          onClick={handleVerifyOps}
          className="comic-btn bg-purple-400 hover:bg-purple-300 text-black px-6 py-3 rounded-lg text-lg flex items-center gap-2"
        >
          <ShieldCheck className="w-5 h-5" /> EXECUTE CONMON DECISIONS
        </button>
      </div>

      <div className="space-y-4">
        {alerts.map(alert => {
          const isCorrect = alert.userChoice === alert.correctChoice;
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-xl border-2 border-black space-y-3 ${
                evaluated
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-700'
                    : 'bg-rose-50 border-rose-700'
                  : 'bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 text-rose-700 font-comic text-lg">
                <AlertOctagon className="w-5 h-5" />
                {alert.title}
              </div>
              <p className="text-xs text-slate-700">{alert.description}</p>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-slate-800">Select Action Protocol:</label>
                <div className="space-y-1.5">
                  {alert.options.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => handleSelectChoice(alert.id, opt.value)}
                      className={`w-full text-left p-2.5 rounded text-xs font-bold border border-black transition ${
                        alert.userChoice === opt.value
                          ? 'bg-purple-600 text-white'
                          : 'bg-white hover:bg-slate-100 text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {evaluated && !isCorrect && (
                <p className="text-xs text-rose-800 font-bold mt-1">
                  Correct Protocol: {alert.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {evaluated && (
        <div
          className={`p-4 rounded-xl border-3 border-black font-sans space-y-2 ${
            passed ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {passed ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-800" />
              ) : (
                <AlertOctagon className="w-8 h-8 text-rose-800" />
              )}
              <div>
                <h4 className="font-comic text-xl font-bold">
                  {passed ? 'CONMON OPERATIONS AUTHORIZED!' : 'COMPLIANCE VIOLATION DETECTED!'}
                </h4>
                <p className="text-sm font-semibold">
                  {passed
                    ? 'Commander Vance approves your incident response speed and SCR change discipline!'
                    : 'Remember: 1-hour CISA reporting is mandatory for incidents, and SCR approval is required before major DB updates.'}
                </p>
              </div>
            </div>
            {passed && (
              <button
                onClick={onComplete}
                className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 rounded-lg font-bold flex items-center gap-1"
              >
                CLAIM BADGE & CONTINUE <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

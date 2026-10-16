import React, { useState, useEffect } from 'react';
import { StoryPanel } from '../StoryPanel';
import { Clock, AlertOctagon, CheckCircle2, Send } from 'lucide-react';

export const IncidentSimulator: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [hoursLeft, setHoursLeft] = useState(72);
  const [step, setStep] = useState(1);
  const [notified, setNotified] = useState(false);

  const handleAction = (choice: string) => {
    if (choice === 'notify') {
      setNotified(true);
      onComplete();
    } else {
      alert('Delaying notification violates PIPA Article 34! KISA auditors would issue a severe penalty.');
      setHoursLeft(Math.max(0, hoursLeft - 24));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <StoryPanel title="Lab 3: 72-Hour PIPC Breach Notification Simulator (개인정보 유출 신고 시뮬레이터)" soundEffect="*TICK-TOCK*">
        <div className="space-y-4 text-zinc-800 dark:text-zinc-200">
          <p className="text-sm leading-relaxed">
            Under <strong>PIPA Article 34</strong>, when a personal data breach is discovered, the organization must notify affected data subjects and the Personal Information Protection Commission (PIPC) / KISA within <strong>72 hours</strong>.
          </p>

          <div className="bg-amber-100 dark:bg-amber-950/60 border-2 border-zinc-900 rounded-xl p-4 shadow-[4px_4px_0px_#18181b] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-amber-600 animate-spin" />
              <div>
                <h4 className="font-black text-sm uppercase tracking-wide">Statutory Notification Deadline Timer</h4>
                <p className="text-xs text-zinc-700 dark:text-zinc-300">Time remaining to notify PIPC & Data Subjects</p>
              </div>
            </div>
            <div className="text-3xl font-black bg-white dark:bg-zinc-900 px-4 py-2 rounded-lg border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] text-rose-600">
              {hoursLeft}h 00m
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 rounded-xl p-5 shadow-[4px_4px_0px_#18181b] space-y-4">
            <h4 className="font-black text-md text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-rose-600" /> Incident Scenario: 15,000 User Email & Encrypted Passwords Accessed
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Your SOC team confirmed unauthorized database exfiltration via an unpatched API vulnerability at 02:00 AM. 50 hours have elapsed. What is your immediate compliance action?
            </p>

            {!notified ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <button
                  onClick={() => handleAction('notify')}
                  className="p-4 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-100 font-bold text-xs rounded-xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-left flex items-start gap-3"
                >
                  <Send className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-sm mb-1">Option A: Submit 72-Hour Report & User Notice</strong>
                    Dispatch formal notification to PIPC/KISA and email affected users with incident details and helpdesk contacts within 72 hours.
                  </div>
                </button>

                <button
                  onClick={() => handleAction('delay')}
                  className="p-4 bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 text-rose-900 dark:text-rose-100 font-bold text-xs rounded-xl border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all text-left flex items-start gap-3"
                >
                  <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-sm mb-1">Option B: Wait for PR Review & Legal Advice</strong>
                    Delay reporting for 5 days until corporate communications approves the public statement.
                  </div>
                </button>
              </div>
            ) : (
              <div className="bg-emerald-100 dark:bg-emerald-950/60 p-4 rounded-xl border-2 border-zinc-900 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h5 className="font-black text-emerald-900 dark:text-emerald-200 text-base">Successful 72-Hour Breach Compliance!</h5>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  You successfully fulfilled PIPA statutory notification requirements, avoiding administrative fines and demonstrating exemplary incident management.
                </p>
              </div>
            )}
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};

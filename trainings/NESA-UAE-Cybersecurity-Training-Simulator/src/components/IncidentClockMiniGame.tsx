import React, { useState, useEffect } from 'react';
import { Zap, Clock, ShieldAlert, AlertOctagon, CheckCircle2, Siren } from 'lucide-react';

interface Props {
  onGameComplete?: (score: number) => void;
}

export const IncidentClockMiniGame: React.FC<Props> = ({ onGameComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [timerActive, setTimerActive] = useState(true);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!timerActive || secondsLeft <= 0 || submitted) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive, secondsLeft, submitted]);

  const questions = [
    {
      id: 1,
      title: 'STEP 1: NETWORK CONTAINMENT',
      question: 'Ransomware is spreading across Subnet 10.4.0.0/24. What is your immediate containment action?',
      options: [
        'Isolate infected VLAN 10.4.0.0/24 at firewall boundary while keeping clean subnets operational',
        'Shut down the entire national power grid for 48 hours',
        'Do nothing and wait to see if antivirus catches it',
        'Reboot the core firewall switch'
      ],
      correctIndex: 0
    },
    {
      id: 2,
      title: 'STEP 2: FORENSIC DATA PRESERVATION',
      question: 'Before restoring impacted servers, what forensic step is mandatory under NESA T7.1?',
      options: [
        'Wipe all hard drives immediately without taking logs',
        'Capture RAM memory dumps and export SIEM incident logs to preserve attacker artifacts',
        'Delete firewall log history to save disk space',
        'Overwrite master boot records'
      ],
      correctIndex: 1
    },
    {
      id: 3,
      title: 'STEP 3: MANDATORY aeCERT SLA REPORTING',
      question: 'What is the required reporting protocol to UAE Cyber Security Council / aeCERT?',
      options: [
        'Do not report the breach to avoid public embarrassment',
        'Notify aeCERT within the required SLA timeframe with preliminary impact report and IOCs',
        'Notify aeCERT only if ransom demands exceed $10 Million',
        'Post on social media before informing management'
      ],
      correctIndex: 1
    },
    {
      id: 4,
      title: 'STEP 4: DR RECOVERY & RESTORATION',
      question: 'How do you recover core services without compromising system integrity?',
      options: [
        'Pay the cryptocurrency ransom and run attacker decryption key',
        'Restore verified clean system images from immutable WORM air-gapped backup vaults',
        'Re-use compromised passwords from sticky notes',
        'Wait 6 months for ransomware key leaks'
      ],
      correctIndex: 1
    }
  ];

  const handleSelectOption = (qId: number, optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    return Math.round((correct / questions.length) * 100);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerActive(false);
    const score = calculateScore();
    if (onGameComplete) onGameComplete(score);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Emergency Siren Header */}
      <div className="app-panel bg-rose-500 text-white p-4 rounded-xl flex flex-wrap items-center justify-between gap-3 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3">
          <Siren className="w-8 h-8 text-yellow-300 animate-pulse" />
          <div>
            <h2 className="font-app-header text-2xl text-white tracking-wide">
              LIVE CNI RANSOMWARE CRISIS SIMULATOR (T7.1 & T8.1)
            </h2>
            <p className="font-sans-ui text-xs font-bold text-rose-100">
              INCIDENT COMMAND PROTOCOL — DECISION SLA COUNTDOWN
            </p>
          </div>
        </div>

        {/* Timer Box */}
        <div className="bg-black text-yellow-300 border-2 border-yellow-400 font-app-header px-4 py-2 rounded-xl text-2xl flex items-center gap-2 shadow">
          <Clock className="w-6 h-6 animate-spin" />
          {formatTime(secondsLeft)}
        </div>
      </div>

      {/* Questions Stack */}
      <div className="space-y-4">
        {questions.map((q) => {
          const selectedOpt = answers[q.id];
          const isCorrect = submitted && selectedOpt === q.correctIndex;

          return (
            <div
              key={q.id}
              className={`app-panel p-5 rounded-xl space-y-3 transition ${
                submitted
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-600'
                    : 'bg-rose-50 border-rose-600'
                  : 'bg-white border-black'
              }`}
            >
              <div className="flex items-center justify-between border-b-2 border-black/20 pb-2">
                <span className="font-app-header text-sm text-black bg-yellow-300 px-2.5 py-0.5 rounded border border-black">
                  {q.title}
                </span>
                {submitted && (
                  <span
                    className={`font-app-header text-xs px-2.5 py-0.5 rounded border ${
                      isCorrect ? 'bg-emerald-400 text-black' : 'bg-rose-500 text-white'
                    }`}
                  >
                    {isCorrect ? '✓ OPTIMAL PLAYBOOK' : '❌ INCORRECT ACTION'}
                  </span>
                )}
              </div>

              <h4 className="font-app-body text-lg font-bold text-black">{q.question}</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const isOptSelected = selectedOpt === idx;
                  let btnStyle = 'bg-gray-50 text-black hover:bg-yellow-100 border-2 border-black';

                  if (submitted) {
                    if (idx === q.correctIndex) {
                      btnStyle = 'bg-emerald-200 text-black border-2 border-emerald-600 font-bold';
                    } else if (isOptSelected && idx !== q.correctIndex) {
                      btnStyle = 'bg-rose-200 text-black border-2 border-rose-600';
                    }
                  } else if (isOptSelected) {
                    btnStyle = 'bg-black text-yellow-300 border-2 border-black font-bold';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={submitted}
                      onClick={() => handleSelectOption(q.id, idx)}
                      className={`p-3 rounded-lg text-left text-xs font-sans-ui font-semibold transition ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Action */}
      {!submitted ? (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < questions.length}
            className={`app-btn px-8 py-3 rounded-xl text-black text-xl font-bold ${
              Object.keys(answers).length === questions.length
                ? 'bg-yellow-400 hover:bg-yellow-300'
                : 'bg-gray-200 opacity-50 cursor-not-allowed'
            }`}
          >
            EXECUTE INCIDENT RESPONSE PLAYBOOK
          </button>
        </div>
      ) : (
        <div className="app-panel bg-yellow-100 p-5 rounded-xl border-3 border-black text-center space-y-3 app-pop">
          <ShieldAlert className="w-10 h-10 text-rose-600 mx-auto" />
          <h3 className="font-app-header text-2xl text-black">
            CRISIS MANAGEMENT SCORE: {calculateScore()}%
          </h3>
          <p className="font-sans-ui text-sm text-black font-semibold">
            {calculateScore() >= 75
              ? "🎉 Incident Contained! Badge 'Crisis Commander' Unlocked!"
              : "Review aeCERT incident SLAs and immutable DR recovery best practices."}
          </p>
        </div>
      )}
    </div>
  );
};

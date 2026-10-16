import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ShieldAlert, CheckCircle, AlertTriangle, FileText, ArrowRight, Award } from 'lucide-react';

interface AuditSimulatorProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: Partial<UserProfile>) => void;
  onCompleteSimulation: () => void;
  onBackToDashboard: () => void;
}

export const AuditSimulator: React.FC<AuditSimulatorProps> = ({
  user,
  onUpdateUser,
  onCompleteSimulation,
  onBackToDashboard,
}) => {
  const auditCases = [
    {
      id: 'case-1',
      department: 'Procurement & Supply Chain',
      title: 'Unverified Tier-3 Wood Pulp Supplier',
      description: 'Auditing timber sourcing records reveals that 40% of pulp originates from unverified regional brokers with no deforestation traceability.',
      options: [
        {
          id: 'opt-a',
          text: 'Ignore the broker gap as long as timber prices remain low for quarterly targets.',
          isCorrect: false,
          impact: -20,
          explanation: 'Violates environmental life cycle perspective and supply chain due diligence clauses.'
        },
        {
          id: 'opt-b',
          text: 'Issue a Major Non-Conformity, halt shipments from unverified brokers, and mandate FSC/PEFC chain-of-custody certification.',
          isCorrect: true,
          impact: 25,
          explanation: 'Correct! Enforcing strict supply chain traceability aligns perfectly with ISO 26001 environmental and due diligence standards.'
        }
      ]
    },
    {
      id: 'case-2',
      department: 'Human Resources & Labor',
      title: 'Overtime Compensation Dispute',
      description: 'Factory shift logs show workers logging 72 hours per week without voluntary overtime consent or premium pay multipliers.',
      options: [
        {
          id: 'opt-a',
          text: 'Require immediate cessation of excessive hours, back-pay overtime wages, and revise shift scheduling policies.',
          isCorrect: true,
          impact: 25,
          explanation: 'Spot on! Respecting labor rights, fair wages, and health & safety is paramount in ISO 26001.'
        },
        {
          id: 'opt-b',
          text: 'Ask workers to sign a waiver acknowledging voluntary overtime.',
          isCorrect: false,
          impact: -25,
          explanation: 'Coercive waivers do not excuse systemic labor violations or excessive working hours.'
        }
      ]
    },
    {
      id: 'case-3',
      department: 'Corporate Governance & Ethics',
      title: 'Gifts and Hospitality Register Gap',
      description: 'Sales executives accepted luxury vacation packages from major municipal procurement candidates without logging them in the compliance register.',
      options: [
        {
          id: 'opt-a',
          text: 'Disciplinary hearing for executives, mandatory anti-corruption retraining, and public disclosure to procurement boards.',
          isCorrect: true,
          impact: 30,
          explanation: 'Exemplary enforcement of anti-corruption policies and governance transparency!'
        },
        {
          id: 'opt-b',
          text: 'Quietly return the gifts and tell staff to be more discreet next time.',
          isCorrect: false,
          impact: -30,
          explanation: 'Concealing corruption breaches core ISO 26001 ethics and anti-bribery standards.'
        }
      ]
    }
  ];

  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [submittedCases, setSubmittedCases] = useState<Record<string, boolean>>({});
  const [simulationFinished, setSimulationFinished] = useState(false);

  const activeCase = auditCases[currentCaseIndex];

  const handleSelectOption = (caseId: string, optionId: string) => {
    if (submittedCases[caseId]) return;
    setSelectedChoices({
      ...selectedChoices,
      [caseId]: optionId,
    });
  };

  const handleSubmitCase = (caseId: string) => {
    const chosenOptId = selectedChoices[caseId];
    if (!chosenOptId) return;

    const opt = activeCase.options.find(o => o.id === chosenOptId);
    if (opt) {
      const newScore = Math.max(0, Math.min(100, user.ethicalScore + opt.impact));
      onUpdateUser({ ethicalScore: newScore });
    }

    setSubmittedCases({
      ...submittedCases,
      [caseId]: true,
    });
  };

  const handleNextCase = () => {
    if (currentCaseIndex < auditCases.length - 1) {
      setCurrentCaseIndex(currentCaseIndex + 1);
    } else {
      setSimulationFinished(true);
      onCompleteSimulation();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <span className="bg-yellow-300 text-black text-xs font-black px-3 py-1 rounded-full border-2 border-black uppercase tracking-wider">
            Grand Audit Boss Battle
          </span>
          <h2 className="text-xl font-black text-gray-900 mt-1">ISO 26001 Compliance Examination</h2>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <span className="text-xs font-bold text-gray-500 uppercase">Ethical Index</span>
            <div className="text-lg font-black text-emerald-600">{user.ethicalScore} / 100</div>
          </div>
          <button
            onClick={onBackToDashboard}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-black font-black rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Dashboard
          </button>
        </div>
      </div>

      {!simulationFinished ? (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex justify-between items-center border-b-2 border-gray-100 pb-4">
            <div className="flex items-center space-x-2">
              <FileText className="w-6 h-6 text-purple-600" />
              <span className="font-black text-sm uppercase text-gray-700">Case File {currentCaseIndex + 1} of {auditCases.length}</span>
            </div>
            <span className="bg-purple-100 border-2 border-black px-3 py-1 rounded-xl text-xs font-black">
              {activeCase.department}
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-black text-gray-900">{activeCase.title}</h3>
            <p className="text-gray-700 font-medium text-lg mt-2 bg-gray-50 p-4 rounded-2xl border-2 border-black">
              {activeCase.description}
            </p>
          </div>

          <div className="space-y-4">
            {activeCase.options.map((opt) => {
              const isSelected = selectedChoices[activeCase.id] === opt.id;
              const isSubmitted = submittedCases[activeCase.id];

              let boxStyle = 'bg-white border-black hover:bg-gray-50';
              if (isSubmitted) {
                if (opt.isCorrect) boxStyle = 'bg-emerald-100 border-emerald-600';
                else if (isSelected && !opt.isCorrect) boxStyle = 'bg-red-100 border-red-600';
              } else if (isSelected) {
                boxStyle = 'bg-yellow-200 border-black';
              }

              return (
                <div
                  key={opt.id}
                  onClick={() => !isSubmitted && handleSelectOption(activeCase.id, opt.id)}
                  className={`p-4 rounded-2xl border-3 cursor-pointer transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${boxStyle}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center font-black mt-0.5 ${isSelected ? 'bg-black text-white' : 'bg-white'}`}>
                      {isSelected ? '✓' : ''}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{opt.text}</p>
                      {isSubmitted && (
                        <div className="mt-3 pt-3 border-t border-black/20 text-sm">
                          <p className={`font-black ${opt.isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                            {opt.isCorrect ? '✓ Correct Audit Action!' : '✗ Non-Conformity Mishandled'}
                          </p>
                          <p className="text-gray-700 font-medium mt-1">{opt.explanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            {!submittedCases[activeCase.id] ? (
              <button
                disabled={!selectedChoices[activeCase.id]}
                onClick={() => handleSubmitCase(activeCase.id)}
                className={`px-8 py-3 font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  selectedChoices[activeCase.id] ? 'bg-yellow-400 hover:bg-yellow-300 text-black cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Submit Audit Finding
              </button>
            ) : (
              <button
                onClick={handleNextCase}
                className="flex items-center space-x-2 px-8 py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-black rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                <span>{currentCaseIndex < auditCases.length - 1 ? 'Next Case File' : 'Complete Audit & Claim Certificate'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center space-y-6">
          <div className="w-24 h-24 bg-yellow-300 border-4 border-black rounded-full mx-auto flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Award className="w-12 h-12 text-black" />
          </div>

          <div>
            <span className="bg-emerald-200 border-2 border-black px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider">
              Simulation Completed Successfully!
            </span>
            <h3 className="text-3xl font-black text-gray-900 mt-3">Congratulations, {user.name}!</h3>
            <p className="text-gray-700 font-bold mt-2 text-lg">
              You have successfully completed all 7 chapters and passed the ISO 26001 Grand Audit simulation with an Ethical Index of <span className="text-emerald-600">{user.ethicalScore}/100</span>.
            </p>
          </div>

          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={onCompleteSimulation}
              className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-black font-black rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transform hover:-translate-y-1 transition-all text-lg flex items-center space-x-2"
            >
              <Award className="w-6 h-6" />
              <span>View Official ISO 26001 Certificate</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

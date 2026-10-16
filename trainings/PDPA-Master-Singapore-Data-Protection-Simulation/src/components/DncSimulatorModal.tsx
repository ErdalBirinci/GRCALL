import React, { useState } from 'react';
import {
  X,
  PhoneCall,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  ShieldCheck,
  FileSpreadsheet,
  AlertTriangle,
  Send
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface DncSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TestPhoneRecord {
  number: string;
  label: string;
  isRegisteredDnc: boolean;
  registerType: 'No-Voice' | 'No-Text' | 'Both' | 'None';
  lookupExpiryDays: number;
}

export const DncSimulatorModal: React.FC<DncSimulatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [phoneNumberInput, setPhoneNumberInput] = useState<string>('91234567');
  const [lookupResult, setLookupResult] = useState<TestPhoneRecord | null>(null);

  if (!isOpen) return null;

  const mockDatabase: Record<string, TestPhoneRecord> = {
    '91234567': {
      number: '+65 9123 4567',
      label: 'Consumer Resident A',
      isRegisteredDnc: true,
      registerType: 'Both',
      lookupExpiryDays: 30,
    },
    '98765432': {
      number: '+65 9876 5432',
      label: 'Consumer Resident B',
      isRegisteredDnc: true,
      registerType: 'No-Text',
      lookupExpiryDays: 30,
    },
    '81112222': {
      number: '+65 8111 2222',
      label: 'Business Contact (B2B)',
      isRegisteredDnc: false,
      registerType: 'None',
      lookupExpiryDays: 30,
    },
    '90001111': {
      number: '+65 9000 1111',
      label: 'Existing Customer (Exempt if clear opt-out provided)',
      isRegisteredDnc: true,
      registerType: 'No-Voice',
      lookupExpiryDays: 14,
    },
  };

  const handleSearch = () => {
    soundManager.playPop();
    const cleaned = phoneNumberInput.replace(/\D/g, '').slice(-8);
    if (cleaned.length === 8 && mockDatabase[cleaned]) {
      setLookupResult(mockDatabase[cleaned]);
      if (mockDatabase[cleaned].isRegisteredDnc) {
        soundManager.playWrong();
      } else {
        soundManager.playCorrect();
      }
    } else {
      // Dynamic mock result for unlisted number
      const isDnc = Math.random() > 0.5;
      setLookupResult({
        number: `+65 ${cleaned || '8000 9999'}`,
        label: 'Individual Mobile User',
        isRegisteredDnc: isDnc,
        registerType: isDnc ? 'Both' : 'None',
        lookupExpiryDays: 30,
      });
      if (isDnc) soundManager.playWrong();
      else soundManager.playCorrect();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-[10px_10px_0_#000] relative space-y-6 my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 bg-pink-300 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-pink-300 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base sm:text-lg text-black uppercase leading-tight">
                PDPC DO NOT CALL (DNC) REGISTRY SCRUBBER
              </h3>
              <p className="font-sans text-xs font-bold text-slate-800">
                Simulated DNC Compliance Portal (Part 9, PDPA Singapore)
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1.5 bg-white hover:bg-slate-100 border-2 border-black rounded-xl shadow-[2px_2px_0_#000] transition-all"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="bg-amber-50 border-2 border-black p-4 rounded-2xl shadow-[3px_3px_0_#000] space-y-3">
          <label className="font-mono text-xs font-extrabold text-black uppercase block">
            ENTER SINGAPORE 8-DIGIT TELEPHONE / MOBILE NUMBER TO SCRUB:
          </label>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-2.5 font-mono font-bold text-xs text-slate-500">
                +65
              </span>
              <input
                type="text"
                value={phoneNumberInput}
                onChange={(e) => setPhoneNumberInput(e.target.value)}
                placeholder="e.g. 91234567"
                className="w-full bg-white border-2 border-black rounded-xl py-2 pl-12 pr-3 font-mono font-bold text-sm text-black shadow-[2px_2px_0_#000] focus:outline-none"
              />
            </div>

            <button
              onClick={handleSearch}
              className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4 text-pink-400" />
              <span>SCRUB NUMBER</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] font-mono">
            <span className="text-slate-600 font-bold">Try Sample Numbers:</span>
            {['91234567', '98765432', '81112222', '90001111'].map((num) => (
              <button
                key={num}
                onClick={() => {
                  setPhoneNumberInput(num);
                  soundManager.playPop();
                }}
                className="bg-white hover:bg-yellow-200 border border-black px-2 py-0.5 rounded text-black font-extrabold"
              >
                +65 {num}
              </button>
            ))}
          </div>
        </div>

        {/* Lookup Result Box */}
        {lookupResult && (
          <div
            className={`p-5 rounded-2xl border-4 border-black shadow-[6px_6px_0_#000] space-y-3 ${
              lookupResult.isRegisteredDnc
                ? 'bg-rose-100 text-rose-950 border-rose-950'
                : 'bg-emerald-100 text-emerald-950 border-emerald-950'
            }`}
          >
            <div className="flex items-center justify-between font-mono font-black text-xs sm:text-sm uppercase border-b border-black/20 pb-2">
              <span className="flex items-center gap-2">
                {lookupResult.isRegisteredDnc ? (
                  <>
                    <XCircle className="w-5 h-5 text-rose-700" />
                    <span>DNC REGISTERED — DO NOT CONTACT FOR MARKETING</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 text-emerald-700" />
                    <span>CLEAR TO CONTACT (NOT ON DNC REGISTERS)</span>
                  </>
                )}
              </span>
              <span className="bg-black text-white px-2.5 py-0.5 rounded text-[10px]">
                {lookupResult.number}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="font-mono text-slate-600 font-bold uppercase block text-[10px]">REGISTERED REGISTERS:</span>
                <span className="font-bold text-sm">{lookupResult.registerType}</span>
              </div>
              <div>
                <span className="font-mono text-slate-600 font-bold uppercase block text-[10px]">LOOKUP VALIDITY PERIOD:</span>
                <span className="font-bold text-sm flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-black" />
                  Valid for 30 Days (PDPA Rule)
                </span>
              </div>
            </div>

            <p className="font-sans font-bold text-xs leading-relaxed border-t border-black/10 pt-2">
              {lookupResult.isRegisteredDnc
                ? 'COMPLIANCE DIRECTIVE: Sending telemarketing messages or voice calls to this number without clear opt-in consent carries a statutory penalty up to S$10,000 per violation under Part 9 of the PDPA.'
                : 'COMPLIANCE DIRECTIVE: Clear to send marketing communications for up to 30 days from lookup timestamp. Must include clear unsubscribe mechanism in all SMS/messages.'}
            </p>
          </div>
        )}

        {/* Statutory DNC Rule Quick Summary */}
        <div className="bg-slate-900 border-3 border-black text-white p-4 rounded-2xl shadow-[4px_4px_0_#000] space-y-2 text-xs">
          <h4 className="font-mono font-extrabold text-amber-400 uppercase flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            SINGAPORE DNC REGISTRY 3 GOLDEN RULES
          </h4>
          <ul className="list-disc list-inside space-y-1 text-slate-300 font-medium">
            <li><strong>30-Day Expiry Rule:</strong> Organizations must check numbers against the DNC Registry within 30 days before sending marketing messages.</li>
            <li><strong>B2B Marketing Exemption:</strong> Business-to-business marketing telecommunications are generally exempt from DNC restrictions.</li>
            <li><strong>Clear Opt-Out Obligation:</strong> Every marketing message must display a working Singapore unsubscribe route (e.g., "Reply STOP to 71111").</li>
          </ul>
        </div>

        {/* Action Close */}
        <div className="text-right">
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-black hover:bg-slate-800 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            CLOSE DNC PORTAL
          </button>
        </div>
      </div>
    </div>
  );
};

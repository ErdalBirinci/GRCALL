import React from 'react';
import {
  X,
  Search,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Sparkles,
  Database,
  Key,
  ShieldCheck,
  FileSearch,
} from 'lucide-react';
import { InspectionHotspot } from '../data/inspectionHotspotsData';
import { soundManager } from '../utils/audioUtils';

interface PrivacyInspectionModalProps {
  hotspot: InspectionHotspot;
  onClose: () => void;
  onRewardXp?: (xp: number) => void;
}

export const PrivacyInspectionModal: React.FC<PrivacyInspectionModalProps> = ({
  hotspot,
  onClose,
  onRewardXp,
}) => {
  const getSeverityBadge = () => {
    switch (hotspot.vulnerabilityType) {
      case 'CRITICAL NON-CONFORMITY':
        return 'bg-rose-500 text-white border-black';
      case 'UNPROTECTED PII EXPOSURE':
        return 'bg-amber-400 text-black border-black';
      case 'COMPLIANCE FLAG':
        return 'bg-cyan-300 text-black border-black';
      default:
        return 'bg-purple-900 text-yellow-300 border-black';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in zoom-in duration-200">
      <div className="bg-white border-4 border-black rounded-3xl max-w-xl w-full flex flex-col shadow-[12px_12px_0px_0px_#9333EA] overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-purple-900 text-yellow-300 p-4 sm:p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-300 text-black p-2.5 rounded-2xl border-2 border-black -skew-x-6 shadow-[2px_2px_0px_0px_#000] relative">
              <Search className="w-6 h-6 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border border-black animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase tracking-wider">
                  PRIVACY INSPECTION DETECTED
                </span>
                <span className="bg-emerald-400 text-black font-black text-[10px] px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_0px_#000] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  +{hotspot.xpBonus} XP DISCOVERY
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-yellow-300 mt-0.5">
                {hotspot.title}
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="bg-white hover:bg-gray-100 p-2 rounded-full border-2 border-black text-black cursor-pointer shadow-[2px_2px_0px_0px_#000] transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Severity Banner */}
        <div className="bg-amber-100 border-b-3 border-black px-5 py-2.5 flex items-center justify-between gap-3 text-xs font-black">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            <span className="text-black">{hotspot.isoClause}</span>
          </div>

          <span className={`px-2.5 py-0.5 rounded-full border-2 text-[10px] uppercase font-black shadow-[1px_1px_0px_0px_#000] ${getSeverityBadge()}`}>
            {hotspot.vulnerabilityType}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-4 bg-amber-50/50">
          {/* Detected PII Card */}
          <div className="bg-rose-100 border-3 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] space-y-1">
            <span className="text-[10px] font-black uppercase text-rose-950 flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-rose-700" />
              DETECTED EXPOSED PII CATEGORY
            </span>
            <p className="text-xs font-black text-black">
              {hotspot.detectedPii}
            </p>
          </div>

          {/* Vulnerability Description */}
          <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-1.5">
            <span className="text-[10px] font-black uppercase text-purple-900 flex items-center gap-1">
              <FileSearch className="w-3.5 h-3.5" />
              INSPECTION SCENE VULNERABILITY
            </span>
            <p className="text-xs font-extrabold text-black leading-relaxed">
              {hotspot.description}
            </p>
          </div>

          {/* ISO 29151 Remediation Control */}
          <div className="bg-emerald-100 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] space-y-1.5">
            <span className="text-[10px] font-black uppercase text-emerald-950 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
              MANDATORY ISO 29151 REMEDIATION CONTROL
            </span>
            <p className="text-xs font-extrabold text-emerald-950 leading-relaxed">
              {hotspot.remediation}
            </p>
          </div>

          {/* Action Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                soundManager.playSuccess();
                if (onRewardXp) {
                  onRewardXp(hotspot.xpBonus);
                }
                onClose();
              }}
              className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-xs px-6 py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <CheckCircle2 className="w-4 h-4 text-black" />
              <span>LOG FINDING & CLAIM +{hotspot.xpBonus} XP</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { GameMetrics } from '../types';
import { soundFX } from '../utils/soundEffects';
import { AlertTriangle, ShieldAlert, TrendingDown, CheckCircle2, ShieldCheck, Zap, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CriticalRiskAlertOverlayProps {
  metrics: GameMetrics;
  onNavigateToSandbox?: () => void;
}

export const CriticalRiskAlertOverlay: React.FC<CriticalRiskAlertOverlayProps> = ({
  metrics,
  onNavigateToSandbox
}) => {
  const [dismissedSecurity, setDismissedSecurity] = useState<boolean>(false);
  const [dismissedBusiness, setDismissedBusiness] = useState<boolean>(false);

  const isSecurityCritical = metrics.securityScore < 30;
  const isBusinessCritical = metrics.businessScore < 30;

  // Reset dismissal if score recovers back to >= 30
  useEffect(() => {
    if (metrics.securityScore >= 30 && dismissedSecurity) {
      setDismissedSecurity(false);
    }
    if (metrics.businessScore >= 30 && dismissedBusiness) {
      setDismissedBusiness(false);
    }
  }, [metrics.securityScore, metrics.businessScore, dismissedSecurity, dismissedBusiness]);

  const shouldShow = (isSecurityCritical && !dismissedSecurity) || (isBusinessCritical && !dismissedBusiness);

  // Play sound when overlay triggers
  useEffect(() => {
    if (shouldShow) {
      soundFX.playSound('RISK ELEVATED!');
    }
  }, [shouldShow]);

  if (!shouldShow) return null;

  const handleAcknowledge = () => {
    soundFX.playSound('CLICK');
    if (isSecurityCritical) setDismissedSecurity(true);
    if (isBusinessCritical) setDismissedBusiness(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm pointer-events-auto">
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="max-w-2xl w-full bg-zinc-950 border-4 border-red-600 shadow-[12px_12px_0px_#000] p-5 md:p-6 text-white relative overflow-hidden"
        >
          {/* Comic Alert Warning Background Banner Strip */}
          <div className="absolute top-0 left-0 right-0 h-3 bg-[repeating-linear-gradient(45deg,#dc2626,#dc2626_12px,#000_12px,#000_24px)]" />

          {/* Close button */}
          <button
            onClick={handleAcknowledge}
            className="absolute top-5 right-5 p-1.5 bg-zinc-800 text-zinc-300 hover:text-white hover:bg-red-600 border border-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Title */}
          <div className="mt-2 flex items-start gap-3 pb-3 border-b-2 border-red-600/60 mb-4">
            <div className="p-3 bg-red-600 text-yellow-300 border-2 border-black shadow-[3px_3px_0px_#000] animate-bounce shrink-0">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-red-600 text-white font-black text-[10px] px-2 py-0.5 uppercase border border-black tracking-wider">
                  NIST SP 800-39 TIER ELEVATION
                </span>
                <span className="bg-yellow-300 text-black font-black text-[10px] px-2 py-0.5 uppercase border border-black animate-pulse">
                  CRITICAL METRIC DROP
                </span>
              </div>
              <h2 className="font-black text-xl md:text-2xl text-yellow-300 uppercase tracking-tight mt-1">
                {isSecurityCritical && isBusinessCritical
                  ? '💥 DUAL ENTERPRISE CRISIS (<30%)'
                  : isSecurityCritical
                  ? '⚠️ SECURITY POSTURE COMPROMISED (<30%)'
                  : '📈 COMMERCIAL GROWTH STAGNATING (<30%)'}
              </h2>
            </div>
          </div>

          {/* Score Indicator Display Cards */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div
              className={`p-3 border-2 border-black font-black flex items-center justify-between ${
                isSecurityCritical
                  ? 'bg-red-950/80 text-red-300 border-red-600 shadow-[2px_2px_0px_#dc2626]'
                  : 'bg-zinc-900 text-zinc-400'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase block text-zinc-400">SECURITY POSTURE:</span>
                <span className="text-xl font-black">{metrics.securityScore}%</span>
              </div>
              <ShieldAlert className={`w-6 h-6 ${isSecurityCritical ? 'text-red-500 animate-pulse' : 'text-zinc-600'}`} />
            </div>

            <div
              className={`p-3 border-2 border-black font-black flex items-center justify-between ${
                isBusinessCritical
                  ? 'bg-red-950/80 text-red-300 border-red-600 shadow-[2px_2px_0px_#dc2626]'
                  : 'bg-zinc-900 text-zinc-400'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase block text-zinc-400">BUSINESS GROWTH:</span>
                <span className="text-xl font-black">{metrics.businessScore}%</span>
              </div>
              <TrendingDown className={`w-6 h-6 ${isBusinessCritical ? 'text-red-500 animate-pulse' : 'text-zinc-600'}`} />
            </div>
          </div>

          {/* Educational NIST SP 800-39 Recovery Guide */}
          <div className="bg-zinc-900 border-2 border-zinc-700 p-4 mb-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-black text-cyan-400 uppercase border-b border-zinc-800 pb-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>NIST SP 800-39 MULTI-TIER RECOVERY ADVISORY</span>
            </div>

            {isSecurityCritical && (
              <div className="space-y-2 text-xs font-semibold text-zinc-200">
                <p className="leading-relaxed">
                  <strong className="text-yellow-300">Tier 1 (Organization Level):</strong> Severe security deficit risks regulatory non-conformity (ISO 27001 / SOC 2). Escalate risk owner sign-off immediately.
                </p>
                <div className="bg-zinc-950 p-2 border border-zinc-800 text-[11px] space-y-1">
                  <div className="text-emerald-400 font-extrabold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>NIST Recovery Action:</span>
                  </div>
                  <p className="text-zinc-300 pl-4">
                    Select upcoming scenario choices with <strong>Architectural Safeguards</strong> or <strong>Risk Avoidance</strong> to rebuild security score by +20% to +35%.
                  </p>
                </div>
              </div>
            )}

            {isBusinessCritical && (
              <div className="space-y-2 text-xs font-semibold text-zinc-200">
                <p className="leading-relaxed">
                  <strong className="text-yellow-300">Tier 2 (Mission & Business Process Level):</strong> Overly restrictive security friction has severely bottlenecked sales pipelines and product deployment speed.
                </p>
                <div className="bg-zinc-950 p-2 border border-zinc-800 text-[11px] space-y-1">
                  <div className="text-emerald-400 font-extrabold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>NIST Recovery Action:</span>
                  </div>
                  <p className="text-zinc-300 pl-4">
                    Deploy <strong>Compensating Controls</strong> (e.g., SIEM canary logging, BYOK) in the Sandbox or upcoming scenarios to unblock speed without forfeiting safety.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Footer Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] font-bold text-zinc-400">
              Acknowledge alert to continue simulation or tweak risk profile in Sandbox.
            </p>

            <div className="flex items-center gap-2">
              {onNavigateToSandbox && (
                <button
                  onClick={() => {
                    handleAcknowledge();
                    onNavigateToSandbox();
                  }}
                  className="bg-yellow-300 text-black font-black text-xs px-3 py-2 border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-yellow-400 transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>OPEN SANDBOX MODE</span>
                </button>
              )}

              <button
                onClick={handleAcknowledge}
                className="bg-red-600 text-white font-black text-xs px-4 py-2 border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-red-700 transition-colors flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-yellow-300" />
                <span>ACKNOWLEDGE RECOVERY PLAN</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

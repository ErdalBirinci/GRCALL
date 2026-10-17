import { AlertTriangle } from 'lucide-react';
import { useStorageHealth } from '../lib/library';

/**
 * The one thing the shell must never do is claim a save it did not make.
 *
 * Private windows, blocked cookies and a full quota all make `localStorage.setItem` throw, and
 * the store used to swallow that. This banner appears only when a write has actually failed or
 * the saved record could not be read, so it is not a general "cookies" nag: it means progress
 * made in this tab is at risk right now.
 */
export function StorageWarning() {
  const health = useStorageHealth();
  if (health.ok) return null;

  return (
    <div
      role="alert"
      className="grcall-no-print flex items-start gap-3 px-4 py-3 border-b-4 border-black bg-[#ff6b6b] text-white"
    >
      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
      <p className="font-bold text-sm leading-snug">
        This browser is not accepting saved data — private mode, blocked site storage or a full
        quota. Progress in this tab will not be kept after you close it. If you need the record,
        export it from the training hub first.
      </p>
    </div>
  );
}

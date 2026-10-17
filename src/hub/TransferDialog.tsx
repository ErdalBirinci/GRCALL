import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Link2, Loader2, Smartphone, X } from 'lucide-react';
import { readErrors } from '../lib/diagnostics';
import { useFocusTrap } from '../lib/focusTrap';
import { readGoal } from '../lib/goal';
import { useLocale } from '../lib/i18n';
import { useLibrary } from '../lib/library';
import { readNotes } from '../lib/notes';
import { collectSessions } from '../lib/sessionStore';
import {
  encodeTransfer,
  MAX_QR_TOKEN,
  transferUrl,
  type TransferPayload,
} from '../lib/transfer';

interface Props {
  onClose: () => void;
}

/**
 * Move the record to another device, without an account.
 *
 * The token carries the same backup document the file export does, compressed, in the URL
 * fragment — so it is never sent to the host. A QR is offered only when the token fits; a large
 * record falls back to the link (and the file export).
 */
export function TransferDialog({ onClose }: Props) {
  const lib = useLibrary();
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(dialogRef);

  const [payload, setPayload] = useState<TransferPayload | null>(null);
  const [url, setUrl] = useState('');
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await encodeTransfer(lib, {
          sessions: collectSessions().keys,
          diagnostics: readErrors(),
          notes: readNotes(),
          goal: { weekly: readGoal().weekly },
        });
        if (cancelled) return;
        setPayload(result);
        const link = transferUrl(result.token);
        setUrl(link);
        if (result.token.length <= MAX_QR_TOKEN) {
          const module = await import('qrcode');
          const image = await module.toDataURL(link, {
            margin: 2,
            width: 260,
            errorCorrectionLevel: 'L',
          });
          if (!cancelled) setQr(image);
        }
      } catch {
        if (!cancelled) setError(t('Could not build the transfer code.'));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lib, t]);

  const copy = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard permission is not guaranteed; the selectable input is the fallback.
      window.prompt(t('Copy link'), url);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 p-4 sm:p-8 overflow-y-auto grcall-scroll">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="transfer-title"
        className="mx-auto max-w-lg bg-[#fdfbf7] border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6 my-6"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="transfer-title" className="font-heading text-2xl font-black uppercase flex items-center gap-2">
            <Smartphone className="w-6 h-6" /> {t('Move your record')}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('Close')}
            className="w-9 h-9 grid place-items-center rounded-full border-2 border-black bg-white hover:bg-[#ffdc58]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm font-bold text-black/70">
          {t(
            'Scan this code with the other device, or copy the link. It carries your progress, notes and saved sessions, and is never uploaded.'
          )}
        </p>

        {error ? (
          <p role="alert" className="mt-4 rounded-lg border-2 border-black bg-[#ff6b6b] text-white p-3 text-sm font-bold">
            {error}
          </p>
        ) : !payload ? (
          <p role="status" className="mt-6 flex items-center gap-2 text-sm font-bold text-black/60">
            <Loader2 className="w-4 h-4 animate-spin" /> {t('Checking')}…
          </p>
        ) : (
          <>
            {qr ? (
              <img
                src={qr}
                alt={t('Move your record')}
                width={260}
                height={260}
                className="mx-auto mt-5 border-4 border-black rounded-xl bg-white p-2"
              />
            ) : (
              <p className="mt-5 rounded-xl border-2 border-black bg-[#ffdc58] p-3 text-sm font-bold">
                {t('Too large for a QR code ({size} KB). Use the file export instead, or copy the link.', {
                  size: Math.max(1, Math.round(payload.bytes / 1024)),
                })}
              </p>
            )}

            <label className="block mt-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-black/70">
                {t('Copy link')}
              </span>
              <div className="mt-1 flex gap-2">
                <input
                  readOnly
                  value={url}
                  onFocus={(event) => event.currentTarget.select()}
                  aria-label={t('Copy link')}
                  className="min-w-0 flex-1 rounded-lg border-2 border-black bg-white px-2 py-2 text-xs font-bold"
                />
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex items-center gap-1.5 px-3 rounded-lg border-2 border-black bg-white font-black text-[11px] uppercase tracking-widest hover:bg-[#ffdc58]"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? t('Copied') : t('Copy link')}
                </button>
              </div>
            </label>

            <p className="mt-3 text-[11px] font-bold text-black/70 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" /> {Math.round(payload.bytes / 1024)} KB ·{' '}
              {payload.compressed ? 'gzip' : 'raw'}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

import type { LibraryState } from './library';
import {
  parseBackup,
  toBackup,
  type BackupExtras,
  type ParseBackup,
} from './progressBackup';

/**
 * Move the record between devices without a server.
 *
 * The payload is the same validated backup document the file export writes, gzipped when the
 * browser has `CompressionStream`, and placed in the URL **fragment** so it is never sent to
 * the host in a request or a referrer. A QR code carries the same token; the link is the
 * fallback for a payload a QR cannot hold.
 *
 * Import uses `parseBackup`, so a hand-edited or hostile token is held to exactly the same
 * rules as a file: known slugs only, size limits, additive merge, nothing removed.
 */

export const TRANSFER_HASH_PREFIX = 'transfer=';
/** Byte-mode QR at error-correction L holds 2953 bytes; stay well inside that. */
export const MAX_QR_TOKEN = 2400;

type Mode = 'gz' | 'raw';

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  // Chunked: spreading a 100 KB array into fromCharCode overflows the call stack.
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(token: string): Uint8Array {
  const padded = token.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function gzip(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function gunzip(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export interface TransferPayload {
  token: string;
  /** UTF-8 bytes before compression, for the size message. */
  bytes: number;
  compressed: boolean;
}

export async function encodeTransfer(
  state: LibraryState,
  extras: BackupExtras = {}
): Promise<TransferPayload> {
  const json = JSON.stringify(toBackup(state, extras));
  const raw = new TextEncoder().encode(json);
  const canCompress =
    typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';
  if (canCompress) {
    try {
      const packed = await gzip(raw);
      if (packed.length < raw.length) {
        return { token: `gz.${toBase64Url(packed)}`, bytes: raw.length, compressed: true };
      }
    } catch {
      /* Fall through to the uncompressed form. */
    }
  }
  return { token: `raw.${toBase64Url(raw)}`, bytes: raw.length, compressed: false };
}

export async function decodeTransfer(
  token: string,
  known: (slug: string) => boolean
): Promise<ParseBackup> {
  const separator = token.indexOf('.');
  if (separator <= 0) return { ok: false, error: 'The transfer link is not valid.' };
  const mode = token.slice(0, separator) as Mode;
  const body = token.slice(separator + 1);
  if ((mode !== 'gz' && mode !== 'raw') || body === '') {
    return { ok: false, error: 'The transfer link is not valid.' };
  }

  try {
    let bytes = fromBase64Url(body);
    if (mode === 'gz') {
      if (typeof DecompressionStream === 'undefined') {
        return { ok: false, error: 'This browser cannot read compressed transfer links.' };
      }
      bytes = await gunzip(bytes);
    }
    const text = new TextDecoder().decode(bytes);
    return parseBackup(text, known);
  } catch {
    return { ok: false, error: 'The transfer link is not valid.' };
  }
}

export function transferUrl(token: string, base = window.location.href): string {
  const url = new URL(base);
  url.hash = `${TRANSFER_HASH_PREFIX}${token}`;
  return url.toString();
}

export function readTransferToken(hash: string): string | null {
  const clean = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!clean.startsWith(TRANSFER_HASH_PREFIX)) return null;
  const token = clean.slice(TRANSFER_HASH_PREFIX.length);
  return token === '' ? null : token;
}

/** Keep the address bar clean after the token has been offered for import. */
export function clearTransferHash(): void {
  const url = new URL(window.location.href);
  url.hash = '';
  window.history.replaceState({}, '', `${url.pathname}${url.search}`);
}

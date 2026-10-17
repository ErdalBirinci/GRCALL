/**
 * Make one training available offline before it has been opened.
 *
 * The worker caches what the reader visits; that is enough for "the last thing you opened",
 * not for "the training I need on a train". This writes the training document and every
 * same-origin asset it references into the worker's runtime cache, so a later offline visit
 * hits the same cache the worker reads.
 *
 * The cache name mirrors `public/sw.js`. The worker is plain JavaScript with no module graph,
 * so the constant cannot be imported there; `tests/offline.test.mjs` keeps the two in step.
 */

export const RUNTIME_CACHE = 'grcall-v2-runtime';

export function canSaveOffline(): boolean {
  return typeof window !== 'undefined' && 'caches' in window && 'serviceWorker' in navigator;
}

/**
 * Same-origin asset URLs referenced by a training document, deduplicated.
 *
 * Relative references (`./assets/app.js`) are resolved against the document, and shared files
 * such as `/fonts/fonts.css` are kept: a training that cannot load its fonts is not really
 * available offline. Links to another document are dropped — the reader asked for this
 * training, not for the whole site.
 */
export function assetUrls(html: string, base: string): string[] {
  const origin = new URL(base, 'http://local.invalid').origin;
  const urls = new Set<string>();
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    let url: URL;
    try {
      url = new URL(match[1], new URL(base, origin));
    } catch {
      continue;
    }
    if (url.origin !== origin) continue;
    if (/\.html?$/.test(url.pathname)) continue;
    // A page link (`/trainings`) is not an asset. Every file this needs — script, stylesheet,
    // font, image — has an extension in its final segment.
    if (!(url.pathname.split('/').pop() ?? '').includes('.')) continue;
    urls.add(url.origin === 'http://local.invalid' ? url.pathname + url.search : url.href);
  }
  return [...urls];
}

/** Same-origin files a stylesheet pulls in: fonts, images, imports. */
export function cssAssetUrls(css: string, base: string): string[] {
  const origin = new URL(base, 'http://local.invalid').origin;
  const urls = new Set<string>();
  for (const match of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
    const value = match[2].trim();
    if (value.startsWith('data:') || value.startsWith('#')) continue;
    let url: URL;
    try {
      url = new URL(value, new URL(base, origin));
    } catch {
      continue;
    }
    if (url.origin !== origin) continue;
    urls.add(url.origin === 'http://local.invalid' ? url.pathname + url.search : url.href);
  }
  return [...urls];
}

export interface OfflineSaveResult {
  ok: boolean;
  /** Files written to the cache, including the document. */
  saved: number;
  error?: string;
}

export async function saveTrainingOffline(href: string): Promise<OfflineSaveResult> {
  if (!canSaveOffline()) return { ok: false, saved: 0, error: 'This browser has no cache API.' };
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    const response = await fetch(href, { cache: 'reload' });
    if (!response.ok) return { ok: false, saved: 0, error: `The document answered ${response.status}.` };
    const html = await response.clone().text();
    await cache.put(href, response);

    let saved = 1;
    const queue = assetUrls(html, href);
    const seen = new Set(queue);
    for (let index = 0; index < queue.length; index += 1) {
      const url = queue[index];
      try {
        const asset = await fetch(url, { cache: 'reload' });
        if (!asset.ok) continue;
        const type = (asset.headers.get('Content-Type') || '').toLowerCase();
        // Only the training's own stylesheets: the shared font sheet pulls 189 files, which
        // is not what "save this training" should cost. The shell caches that sheet already.
        if (type.includes('text/css') && url.startsWith(href)) {
          const css = await asset.clone().text();
          for (const nested of cssAssetUrls(css, url)) {
            if (seen.has(nested)) continue;
            seen.add(nested);
            queue.push(nested);
          }
        }
        await cache.put(url, asset);
        saved += 1;
      } catch {
        /* One missing asset must not lose the rest of the training. */
      }
    }
    return { ok: true, saved };
  } catch (error) {
    return { ok: false, saved: 0, error: String(error) };
  }
}

export async function isTrainingOffline(href: string): Promise<boolean> {
  if (!canSaveOffline()) return false;
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    return Boolean(await cache.match(href));
  } catch {
    return false;
  }
}

/**
 * Remove one training's offline copy.
 *
 * Only the document and files under the training's own path are deleted. The shared font sheet
 * is on the same origin and is referenced by every training; removing it here would silently
 * break the offline copies of all the others.
 */
export async function removeTrainingOffline(href: string): Promise<number> {
  if (!canSaveOffline()) return 0;
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    const urls = new Set<string>([href]);
    const document = await cache.match(href);
    if (document) {
      for (const asset of assetUrls(await document.text(), href)) {
        if (asset.startsWith(href)) urls.add(asset);
      }
    }
    let removed = 0;
    for (const url of urls) {
      if (await cache.delete(url)) removed += 1;
    }
    return removed;
  } catch {
    return 0;
  }
}

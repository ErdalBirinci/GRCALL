/**
 * The shell router turns a pathname into a route before anything renders.
 *
 * That makes it a place where a user-controlled string can throw: `decodeURIComponent` raises
 * `URIError` on malformed escapes, and an exception during the first render is exactly the
 * failure the ErrorBoundary cannot catch (it lives inside the tree it would protect). A pasted
 * `/trainings/100%` therefore has to become the not-found route, not a blank document.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, before } from 'node:test';
import esbuild from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {typeof import('../src/lib/router.tsx')} */
let router;

before(async () => {
  const bundled = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/lib/router.tsx')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    jsx: 'automatic',
    write: false,
    logLevel: 'silent',
  });
  router = await import(
    `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
  );
});

describe('router: paths that must not crash the shell', () => {
  it('reads the three real routes', () => {
    assert.deepEqual(router.parsePath('/'), { name: 'home' });
    assert.deepEqual(router.parsePath('/trainings'), { name: 'catalog' });
    assert.deepEqual(router.parsePath('/trainings/GDPR-Comic-Quest'), {
      name: 'training',
      slug: 'GDPR-Comic-Quest',
    });
  });

  it('treats a malformed percent escape as not found instead of throwing', () => {
    for (const pathname of ['/trainings/100%', '/trainings/%', '/trainings/%E0%A4%A']) {
      assert.doesNotThrow(() => router.parsePath(pathname), pathname);
      assert.equal(router.parsePath(pathname).name, 'notFound', pathname);
    }
  });

  it('still decodes a valid escaped slug', () => {
    assert.deepEqual(router.parsePath('/trainings/ISO%2027001'), {
      name: 'training',
      slug: 'ISO 27001',
    });
  });

  it('ignores trailing slashes and unknown paths', () => {
    assert.equal(router.parsePath('/trainings/').name, 'catalog');
    assert.equal(router.parsePath('/nope').name, 'notFound');
  });
});

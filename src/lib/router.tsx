import { useCallback, useEffect, useState } from 'react';

/**
 * A tiny History-API router.
 *
 * GRCALL deliberately avoids pulling in a routing library: the shell only needs three
 * routes and adding react-router would mean another dependency in a tree that already
 * has to build 93 applications from one install.
 */

export type Route =
  | { name: 'home' }
  | { name: 'catalog' }
  | { name: 'training'; slug: string }
  | { name: 'notFound'; path: string };

const NAVIGATE_EVENT = 'grcall:navigate';

export function parsePath(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { name: 'home' };
  if (clean === '/trainings') return { name: 'catalog' };

  const training = /^\/trainings\/([^/]+)$/.exec(clean);
  if (training) {
    // A pasted URL such as `/trainings/100%` is not a training, not a crash. Decoding is a
    // user-controlled operation, so a malformed escape becomes the not-found route instead
    // of an uncaught `URIError` during render (which would blank the whole shell).
    try {
      return { name: 'training', slug: decodeURIComponent(training[1]) };
    } catch {
      return { name: 'notFound', path: clean };
    }
  }

  return { name: 'notFound', path: clean };
}

/** Navigate client-side, or let the browser handle external URLs. */
export function navigate(to: string, options: { replace?: boolean } = {}) {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.href = to;
    return;
  }
  const method = options.replace ? 'replaceState' : 'pushState';
  window.history[method]({}, '', url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parsePath(window.location.pathname));

  useEffect(() => {
    const sync = () => setRoute(parsePath(window.location.pathname));
    window.addEventListener('popstate', sync);
    window.addEventListener(NAVIGATE_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAVIGATE_EVENT, sync);
    };
  }, []);

  return route;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

/**
 * Anchor that routes client-side. Staying a real `<a href>` keeps middle-click,
 * "open in new tab" and right-click-copy-address working.
 */
export function Link({ to, replace, onClick, children, ...rest }: LinkProps) {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(to, { replace });
    },
    [to, replace, onClick]
  );

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

/** Scroll to a section on the home page, navigating there first when necessary. */
export function goToSection(hash: string) {
  const id = hash.replace(/^#/, '');
  if (window.location.pathname !== '/' && window.location.pathname !== '') {
    navigate(`/#${id}`);
    // Wait for the home route to mount before scrolling.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
    });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

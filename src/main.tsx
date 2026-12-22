import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import App from './App';
import { installErrorCapture, recordError } from './lib/diagnostics';
import './index.css';

// Before React mounts, so a crash during the first render is also recorded.
installErrorCapture();

const container = document.getElementById('root');
if (!container) throw new Error('#root container is missing from index.html');

/**
 * Register the offline worker in production builds only.
 *
 * In development it would cache Vite's module responses and serve stale code across edits, so
 * the worker is simply not installed there. Registration failures are recorded rather than
 * thrown: the app works online without it.
 */
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch((error: unknown) => {
      recordError(String(error), 'service-worker');
    });
  });
}

createRoot(container).render(
  <StrictMode>
    {/*
      `reducedMotion="user"` makes every motion component in the shell honour the reader's
      prefers-reduced-motion setting in one place: transforms and layout animations are
      dropped while opacity fades remain, so nothing appears abruptly. Two components decide
      for themselves as well (the framework strip stops moving and the warm-up quiz skips its
      delay), because a marquee and a timer are not things this setting can fix for them.
    */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);

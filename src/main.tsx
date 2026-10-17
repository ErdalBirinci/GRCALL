import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('#root container is missing from index.html');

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

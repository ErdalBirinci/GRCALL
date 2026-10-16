import { useState, useEffect, useCallback, useRef } from 'react';

interface UseIdleTimerOptions {
  timeoutMs?: number; // Default 30,000ms (30 seconds)
  enabled?: boolean;
  onIdle?: () => void;
}

export function useIdleTimer({
  timeoutMs = 30000,
  enabled = true,
  onIdle,
}: UseIdleTimerOptions) {
  const [isIdle, setIsIdle] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!enabled) {
      setIsIdle(false);
      return;
    }

    timerRef.current = setTimeout(() => {
      setIsIdle(true);
      if (onIdle) {
        onIdle();
      }
    }, timeoutMs);
  }, [enabled, timeoutMs, onIdle]);

  const dismissIdle = useCallback(() => {
    setIsIdle(false);
    resetTimer();
  }, [resetTimer]);

  useEffect(() => {
    if (!enabled) {
      setIsIdle(false);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    // Reset timer immediately on enable or timeout change
    resetTimer();

    const handleUserActivity = () => {
      // Only reset if timer is running; if already idle, user has to dismiss or interact
      resetTimer();
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'];
    events.forEach((event) => {
      window.addEventListener(event, handleUserActivity, { passive: true });
    });

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      events.forEach((event) => {
        window.removeEventListener(event, handleUserActivity);
      });
    };
  }, [enabled, resetTimer]);

  return { isIdle, resetTimer, dismissIdle, setIsIdle };
}

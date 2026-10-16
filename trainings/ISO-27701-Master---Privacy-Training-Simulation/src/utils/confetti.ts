import confetti from 'canvas-confetti';

/**
 * Fires a high-energy celebratory confetti explosion with multiple cannons and vibrant colors!
 */
export function fireCelebratoryConfetti() {
  // Main center burst
  confetti({
    particleCount: 100,
    spread: 90,
    origin: { y: 0.6 },
    colors: ['#facc15', '#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f97316']
  });

  // Left side cannon
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.65 },
      colors: ['#facc15', '#3b82f6', '#ec4899']
    });
  }, 150);

  // Right side cannon
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.65 },
      colors: ['#facc15', '#10b981', '#a855f7']
    });
  }, 300);
}

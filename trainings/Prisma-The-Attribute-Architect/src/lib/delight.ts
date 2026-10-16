export function triggerPrismExplosion(x?: number, y?: number) {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const originX = x ?? canvas.width / 2;
  const originY = y ?? canvas.height / 2;

  const particles: any[] = [];
  // Comic style colors
  const colors = ['#06b6d4', '#fef08a', '#f472b6', '#a855f7', '#22c55e', '#ef4444'];
  const shapes = ['star', 'circle', 'pow', 'line'];

  for (let i = 0; i < 40; i++) {
    particles.push({
      x: originX,
      y: originY,
      vx: (Math.random() - 0.5) * 30,
      vy: (Math.random() - 0.5) * 30,
      life: 1,
      decay: Math.random() * 0.02 + 0.015,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 20 + 10,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.2
    });
  }

  function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, points: number, inset: number) {
    ctx.save();
    ctx.beginPath();
    ctx.translate(x, y);
    ctx.moveTo(0, 0 - r);
    for (let i = 0; i < points; i++) {
      ctx.rotate(Math.PI / points);
      ctx.lineTo(0, 0 - (r * inset));
      ctx.rotate(Math.PI / points);
      ctx.lineTo(0, 0 - r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  
  function drawPow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    const points = 8;
    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? r : r * 0.5 + Math.random() * r * 0.3;
      const angle = (i * Math.PI) / points;
      ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function animate() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let allDead = true;

    for (const p of particles) {
      if (p.life <= 0) continue;
      allDead = false;

      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      p.rotation += p.rotationSpeed;
      
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 4;
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const currentSize = p.size * (p.life + 0.5); // scale down a bit as it dies
      
      if (p.shape === 'star') {
        drawStar(ctx, 0, 0, currentSize, 5, 0.5);
      } else if (p.shape === 'pow') {
        drawPow(ctx, 0, 0, currentSize * 1.5);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, currentSize * 0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.shape === 'line') {
        ctx.beginPath();
        ctx.moveTo(-currentSize, 0);
        ctx.lineTo(currentSize, 0);
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      
      ctx.restore();
    }

    if (allDead) {
      canvas.remove();
    } else {
      requestAnimationFrame(animate);
    }
  }

  animate();
}

export type ToastMessage = {
  id: number;
  title: string;
  message?: string;
  type?: 'success' | 'info';
};

type Listener = (toast: ToastMessage) => void;
let listeners: Listener[] = [];
let nextId = 0;

export const toast = (title: string, message?: string, type: 'success' | 'info' = 'success') => {
  const t = { id: nextId++, title, message, type };
  listeners.forEach(l => l(t));
};

export const subscribeToasts = (listener: Listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
};

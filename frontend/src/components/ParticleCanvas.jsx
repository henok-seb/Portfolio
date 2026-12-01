import { useEffect, useRef } from 'react';

/**
 * Constellation / particle network canvas inspired by Nexus Tutorial.
 * Adapts dot & line palette to light/dark themes, pauses when tab is hidden,
 * and freezes gently when prefers-reduced-motion is enabled.
 */
export function ParticleCanvas({ variant = 'page', theme = 'light', className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHero = variant === 'hero';
    const isDark = isHero || theme === 'dark';

    let animationId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    const palette = isDark
      ? ['rgba(56, 189, 248, 0.55)', 'rgba(59, 130, 246, 0.5)', 'rgba(16, 185, 129, 0.48)', 'rgba(165, 180, 252, 0.45)']
      : ['rgba(59, 130, 246, 0.28)', 'rgba(99, 102, 241, 0.24)', 'rgba(14, 165, 233, 0.26)', 'rgba(16, 185, 129, 0.24)'];

    const lineRgb = isDark ? '125, 211, 252' : '99, 102, 241';
    const maxLineAlpha = isDark ? (isHero ? 0.22 : 0.16) : 0.13;

    const initParticles = () => {
      const area = width * height;
      const densityDivisor = isHero ? 16000 : 24000;
      const maxCount = isHero ? 55 : 85;
      const minCount = isHero ? 22 : 28;
      const count = Math.min(maxCount, Math.max(minCount, Math.floor(area / densityDivisor)));

      particles = Array.from({ length: count }, (_, idx) => {
        const speedScale = isHero ? 0.34 : 0.26;
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 0.65) * speedScale;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.4 + Math.random() * 1.8,
          color: palette[idx % palette.length],
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = (shouldMove) => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = width < 640 ? 105 : 138;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (shouldMove) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * maxLineAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      if (document.hidden) {
        animationId = null;
        return;
      }
      drawFrame(true);
      animationId = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      } else if (!prefersReduced && !animationId) {
        animationId = requestAnimationFrame(loop);
      }
    };

    resize();
    if (prefersReduced) {
      drawFrame(false);
    } else {
      animationId = requestAnimationFrame(loop);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawFrame(false);
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [variant, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}

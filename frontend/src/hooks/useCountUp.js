import { useEffect, useState } from 'react';

export function useCountUp(target, shouldStart, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || target <= 0) {
      setCount(target);
      return;
    }

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, shouldStart, duration]);

  return count;
}

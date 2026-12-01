import { useEffect, useState } from 'react';
import { Code2, Database, Server } from 'lucide-react';
import { FLOATING_CODE_CARDS } from '../data/portfolioData';

const ICON_MAP = {
  frontend: Code2,
  backend: Server,
  database: Database,
};

const SLOT_TRANSFORMS = [
  { x: 0, y: 0, zIndex: 30, scale: 1, opacity: 1 },
  { x: 24, y: -18, zIndex: 20, scale: 0.95, opacity: 0.88 },
  { x: 48, y: -36, zIndex: 10, scale: 0.9, opacity: 0.72 },
];

export function FloatingCodeCards() {
  const [order, setOrder] = useState([0, 1, 2]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      if (document.hidden) return;
      setOrder((prev) => [prev[1], prev[2], prev[0]]);
    }, 3200);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-[260px] sm:w-[300px] h-[185px] mx-auto select-none" aria-label="Full stack layers preview">
      {FLOATING_CODE_CARDS.map((card, cardIdx) => {
        const slotIndex = order.indexOf(cardIdx);
        const slot = SLOT_TRANSFORMS[slotIndex];
        const Icon = ICON_MAP[card.id] || Code2;

        return (
          <div
            key={card.id}
            onClick={() => setOrder((prev) => [prev[1], prev[2], prev[0]])}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOrder((prev) => [prev[1], prev[2], prev[0]]);
              }
            }}
            aria-label={`${card.title} code snippet card`}
            style={{
              transform: `translate(${slot.x}px, ${slot.y}px) scale(${slot.scale})`,
              zIndex: slot.zIndex,
              opacity: slot.opacity,
              boxShadow: `0 16px 35px -8px ${card.glow}`,
            }}
            className={`absolute left-0 bottom-0 w-[210px] sm:w-[245px] rounded-2xl bg-gradient-to-br ${card.gradient} backdrop-blur-md border border-white/50 dark:border-white/20 p-4 text-slate-900 dark:text-white cursor-pointer transition-all duration-700 ease-out`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5" />
                <span className="text-xs font-bold tracking-tight">{card.title}</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/60 dark:bg-black/30 text-slate-800 dark:text-white/90">
                {card.badge}
              </span>
            </div>
            <pre className="text-[10px] font-mono leading-tight bg-white/75 dark:bg-slate-950/75 text-slate-800 dark:text-slate-100 rounded-lg p-2.5 overflow-hidden">
              {card.lines.join('\n')}
            </pre>
          </div>
        );
      })}
    </div>
  );
}

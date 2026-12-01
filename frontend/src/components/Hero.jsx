import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ParticleCanvas } from './ParticleCanvas';
import { FloatingCodeCards } from './FloatingCodeCards';
import { PROFILE } from '../data/portfolioData';

const TYPING_LINES = [
  'const henok = {',
  '  role: "Full Stack Developer",',
  '  stack: ["React", "Node", "MongoDB", "SQLite"],',
  '  location: "Addis Ababa, ET",',
  '  mission: "Build what people use in real life"',
  '};',
];

const FULL_SNIPPET = TYPING_LINES.join('\n');

export function Hero({ theme }) {
  const prefersReduced = useReducedMotion();
  const [charCount, setCharCount] = useState(prefersReduced ? FULL_SNIPPET.length : 0);

  useEffect(() => {
    if (prefersReduced) {
      setCharCount(FULL_SNIPPET.length);
      return;
    }

    let timeoutId;
    if (charCount < FULL_SNIPPET.length) {
      timeoutId = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 24);
    } else {
      timeoutId = setTimeout(() => {
        setCharCount(0);
      }, 4500);
    }
    return () => clearTimeout(timeoutId);
  }, [charCount, prefersReduced]);

  const displayedCode = FULL_SNIPPET.slice(0, charCount);

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Slanted Nexus Hero Polygon */}
      <div className="relative min-h-[600px] lg:min-h-[640px] flex items-center">
        <svg
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          viewBox="0 0 1600 640"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B4252" stopOpacity="0.92" />
              <stop offset="18%" stopColor="#23272F" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#1A1D23" stopOpacity="1" />
            </linearGradient>
          </defs>
          <polygon
            className="hidden md:block"
            points="0,0 1600,0 1600,640 0,520"
            fill="url(#heroGradient)"
          />
          <polygon
            className="md:hidden"
            points="0,0 1600,0 1600,640 0,550"
            fill="url(#heroGradient)"
          />
        </svg>

        <ParticleCanvas variant="hero" theme={theme} className="z-[1]" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Tilted Code Window first on mobile (matches Nexus), right on desktop */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
            >
              <div className="animate-float-bob">
                <div className="w-[290px] sm:w-[380px] md:w-[420px] rounded-2xl bg-white dark:bg-gray-900 p-3 shadow-2xl border border-white/20 dark:border-gray-800 transform -rotate-3 sm:-rotate-6 hover:rotate-0 transition-transform duration-500">
                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Terminal className="w-3 h-3 text-emerald-500" />
                        portfolio.js
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 min-h-[168px] sm:min-h-[180px]">
                      <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-wrap break-words">
                        <code>
                          {displayedCode}
                          <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-emerald-500 animate-pulse" />
                        </code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Hero Text Column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
              className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-gray-200 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{PROFILE.title}</span>
                <span className="text-white/30">•</span>
                <span className="inline-flex items-center gap-1 text-gray-300">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white tracking-tight">
                Hi, I&apos;m{' '}
                <span className="text-emerald-400">{PROFILE.name}</span>
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {PROFILE.tagline}. Crafting fast React frontends, clean Node.js backends, and dependable SQLite &amp; MongoDB systems.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-base sm:text-lg font-medium px-7 py-3.5 shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white text-gray-900 hover:bg-gray-100 text-base sm:text-lg font-medium px-7 py-3.5 shadow-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  Contact
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Start Exploring-style Stack Preview Band with Floating Code Cards */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 -mt-12 sm:-mt-16 mb-8">
        <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 text-center md:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400 font-semibold">
              End-to-End Architecture
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-foreground">
              From pixel to persistence
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              Every project connects an intuitive interface with predictable APIs and clean storage. Click the floating cards to cycle through the layers.
            </p>
            <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
              {['Frontend', 'Backend', 'Database'].map((layer) => (
                <span
                  key={layer}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#E0EAFF] text-[#2196F3] dark:bg-blue-500/15 dark:text-blue-300"
                >
                  {layer}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-6 pt-6 md:pt-2">
            <FloatingCodeCards />
          </div>
        </div>
      </div>
    </section>
  );
}

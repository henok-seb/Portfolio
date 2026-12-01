import { useRef } from 'react';
import { Code2, FolderGit2, GitCommitHorizontal, MapPin } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { PROFILE, STATS } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';

const STAT_ICONS = {
  projects: FolderGit2,
  technologies: Code2,
  commits: GitCommitHorizontal,
};

function StatCard({ stat, shouldStart }) {
  const count = useCountUp(stat.value, shouldStart);
  const Icon = STAT_ICONS[stat.id] || Code2;

  return (
    <div className="rounded-lg bg-white dark:bg-gray-900 p-6 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-100 dark:border-gray-800/80 text-center">
      <div className="mx-auto mb-3 w-11 h-11 rounded-lg bg-[#E0EAFF] text-[#2196F3] dark:bg-blue-500/15 dark:text-blue-300 flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
        {count}
        {stat.suffix}
      </div>
      <div className="mt-1 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
        {stat.label}
      </div>
    </div>
  );
}

export function About({ commitCountOverride }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();

  const stats = STATS.map((item) =>
    item.id === 'commits' && commitCountOverride
      ? { ...item, value: commitCountOverride, suffix: '' }
      : item
  );

  return (
    <section id="about" ref={sectionRef} className="relative z-10 py-16 sm:py-24">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-800 bg-[#1A1D23] group">
              <img
                src="/henok-portrait.jpg"
                alt="Portrait illustration of Henok Sebratu, Full Stack Developer"
                loading="lazy"
                width="320"
                height="320"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Counters Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-4">
              About Me
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              {PROFILE.tagline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {PROFILE.bio}
            </p>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              Whether it&apos;s an everyday utility, a neighborhood ledger, or a full-stack web service, I care about clear code, accessible interfaces, and shipping things people genuinely rely on.
            </p>

            {/* Animated Counters */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {stats.map((stat) => (
                <StatCard key={stat.id} stat={stat} shouldStart={isInView} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

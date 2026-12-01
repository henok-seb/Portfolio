import { ChevronRight, Database, Layout, Server } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS = {
  frontend: Layout,
  backend: Server,
  databases: Database,
};

export function Skills() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 py-16 sm:py-24">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-3">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Focused tools across frontend, backend, and databases to take products from concept to production.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Layout;
            return (
              <motion.div
                key={group.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-lg bg-white dark:bg-gray-900 dark:hover:bg-gray-800/90 p-6 sm:p-8 shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300 border border-gray-100 dark:border-gray-800 flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg bg-[#E0EAFF] text-[#2196F3] dark:bg-blue-500/15 dark:text-blue-300 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-foreground">{group.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold bg-[#E0EAFF] text-[#2196F3] dark:bg-blue-500/15 dark:text-blue-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href="#projects"
                  className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  <span>See in projects</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

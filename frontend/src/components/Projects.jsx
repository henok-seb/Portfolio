import { ExternalLink, FolderGit2, Github, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

function ProjectSkeleton() {
  return (
    <div className="rounded-lg bg-white dark:bg-gray-900 shadow-md border border-gray-100 dark:border-gray-800 p-6 animate-pulse">
      <div className="h-5 w-24 rounded bg-gray-200 dark:bg-gray-800 mb-4" />
      <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-800 mb-3" />
      <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800 mb-2" />
      <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-800 mb-6" />
      <div className="flex gap-2 mb-6">
        <div className="h-6 w-16 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-6 w-20 rounded bg-gray-200 dark:bg-gray-800" />
      </div>
      <div className="flex gap-3">
        <div className="h-9 w-24 rounded-md bg-gray-200 dark:bg-gray-800" />
        <div className="h-9 w-24 rounded-md bg-gray-200 dark:bg-gray-800" />
      </div>
    </div>
  );
}

export function Projects({ projects, loading, source }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="projects" className="relative z-10 py-16 sm:py-24">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-3">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Featured Projects
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Real-world web tools, APIs, and full-stack applications built from scratch.
          </p>
          {source === 'api' && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              Loaded live from MongoDB API
            </p>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 3 }).map((_, idx) => <ProjectSkeleton key={idx} />)
            : projects.map((project, idx) => (
                <motion.article
                  key={project._id || project.slug || project.title}
                  id={`project-${project.slug || idx}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
                  className="group relative rounded-lg bg-white dark:bg-gray-900 dark:hover:bg-gray-800/90 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col"
                >
                  {/* Nexus Course Card Top Wash */}
                  <div className="relative px-6 pt-6 pb-4">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-300"
                    />
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 text-xs font-semibold shadow-sm">
                        <FolderGit2 className="w-3.5 h-3.5" />
                        {project.category || 'Full Stack'}
                      </span>
                      <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-6 pb-6 pt-2 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {(project.tech || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md px-2.5 py-1 text-xs font-semibold bg-[#E0EAFF] text-[#2196F3] dark:bg-blue-500/15 dark:text-blue-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6 flex items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2.5 shadow-sm transition-all"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-white dark:bg-white text-gray-900 border border-gray-200 hover:bg-gray-100 dark:hover:bg-gray-200 text-sm font-medium px-4 py-2.5 shadow-sm transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
        </div>
      </div>
    </section>
  );
}

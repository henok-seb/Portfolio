import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, BookMarked, ExternalLink, GitCommitHorizontal, Github, RefreshCw } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import { fetchGitHubActivity } from '../utils/api';

const LEVEL_CLASSES = {
  0: 'bg-slate-100 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/40',
  1: 'bg-emerald-200 dark:bg-emerald-950 border border-emerald-300/60 dark:border-emerald-800/60',
  2: 'bg-emerald-300 dark:bg-emerald-800 border border-emerald-400/60 dark:border-emerald-700/60',
  3: 'bg-emerald-500 dark:bg-emerald-600 border border-emerald-600/60 dark:border-emerald-500/60',
  4: 'bg-emerald-600 dark:bg-emerald-400 border border-emerald-700/60 dark:border-emerald-300/60',
};

function getContributionLevel(count) {
  if (!count || count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function GitHubActivity({ onCommitsLoaded }) {
  const prefersReduced = useReducedMotion();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadGitHub = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchGitHubActivity();
      setData(result);
      if (result?.totalContributions && onCommitsLoaded) {
        onCommitsLoaded(result.totalContributions);
      }
    } catch (err) {
      setError(err.message || 'Unable to reach GitHub activity service right now.');
    } finally {
      setLoading(false);
    }
  }, [onCommitsLoaded]);

  useEffect(() => {
    loadGitHub();
  }, [loadGitHub]);

  return (
    <section id="activity" className="relative z-10 py-16 sm:py-24">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-3">
              Open Source &amp; Consistency
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              GitHub Activity
            </h2>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-2 text-sm font-mono text-foreground hover:border-emerald-500/50 shadow-sm transition-colors"
          >
            <Github className="w-4 h-4 text-emerald-500" />
            <span>@{PROFILE.githubUsername}</span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
          </a>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-md p-6 sm:p-8"
        >
          {loading ? (
            <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading GitHub activity">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map((k) => (
                  <div key={k} className="h-20 rounded-xl bg-gray-100 dark:bg-gray-800" />
                ))}
              </div>
              <div className="h-32 rounded-xl bg-gray-100 dark:bg-gray-800" />
            </div>
          ) : error ? (
            <div className="py-8 text-center max-w-md mx-auto">
              <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Live GitHub stats unavailable
              </h3>
              <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">
                {error} Make sure the Express backend is running with a valid <code className="font-mono text-xs">GITHUB_TOKEN</code>.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={loadGitHub}
                  className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry</span>
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium text-foreground hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Summary row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-gray-200/70 dark:border-gray-700/60 p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#E0EAFF] text-[#2196F3] dark:bg-blue-500/15 dark:text-blue-300 flex items-center justify-center shrink-0">
                    <GitCommitHorizontal className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground tabular-nums">
                      {data.totalContributions ?? 0}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Contributions (past year)
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-gray-200/70 dark:border-gray-700/60 p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground tabular-nums">
                      {data.publicRepos ?? 0}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Public Repositories
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-gray-200/70 dark:border-gray-700/60 p-4">
                  <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Top Languages
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(data.topLanguages || []).length > 0 ? (
                      data.topLanguages.map((lang) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center gap-1.5 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-2 py-0.5 text-xs font-medium text-foreground"
                        >
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: lang.color || '#10B981' }}
                          />
                          {lang.name}
                          <span className="text-[11px] text-gray-500 dark:text-gray-400">
                            {lang.percentage}%
                          </span>
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-500">No language data yet</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Contribution Calendar Heatmap */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    52-week contribution calendar {data.cached ? '(cached)' : '(live)'}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((lvl) => (
                      <span
                        key={lvl}
                        className={`w-3 h-3 rounded-[3px] ${LEVEL_CLASSES[lvl]}`}
                      />
                    ))}
                    <span>More</span>
                  </div>
                </div>

                <div className="overflow-x-auto pb-2">
                  <div
                    className="inline-flex gap-[3px] min-w-max"
                    role="img"
                    aria-label={`GitHub contribution graph for ${PROFILE.githubUsername}`}
                  >
                    {(data.weeks || []).map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {week.contributionDays.map((day) => {
                          const lvl = getContributionLevel(day.contributionCount);
                          return (
                            <div
                              key={day.date}
                              title={`${day.contributionCount} contribution${
                                day.contributionCount === 1 ? '' : 's'
                              } on ${day.date}`}
                              className={`w-3 h-3 rounded-[3px] transition-transform hover:scale-125 ${LEVEL_CLASSES[lvl]}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

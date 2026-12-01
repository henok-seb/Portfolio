import { ArrowUp, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Logo } from './Logo';
import { PROFILE } from '../data/portfolioData';

export function Footer({ projects = [] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 theme-ink border-t border-paper/10">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Brand Block */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#top" className="inline-flex items-center gap-3 text-paper">
              <Logo className="w-12 h-12 shrink-0" />
              <span className="font-display text-3xl tracking-tight text-paper">
                {PROFILE.name}
              </span>
            </a>
            <p className="text-sm sm:text-base text-paper/75 max-w-sm leading-relaxed">
              {PROFILE.tagline}. Full stack developer crafting fast web apps with React, Node.js, MongoDB, and SQLite.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full border border-paper/15 bg-white/5 hover:bg-white/10 text-paper flex items-center justify-center transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-11 h-11 rounded-full border border-paper/15 bg-white/5 hover:bg-white/10 text-paper flex items-center justify-center transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full border border-paper/15 bg-white/5 hover:bg-white/10 text-paper flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="w-11 h-11 rounded-full border border-paper/15 bg-white/5 hover:bg-white/10 text-paper flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 3-Column Directory */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper/60 mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-paper/75">
                <li><a href="#top" className="hover:text-paper transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-paper transition-colors">About</a></li>
                <li><a href="#skills" className="hover:text-paper transition-colors">Skills</a></li>
                <li><a href="#projects" className="hover:text-paper transition-colors">Projects</a></li>
                <li><a href="#activity" className="hover:text-paper transition-colors">GitHub Activity</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper/60 mb-4">
                Projects
              </h3>
              <ul className="space-y-2.5 text-sm text-paper/75">
                {projects.slice(0, 4).map((p, idx) => (
                  <li key={p._id || p.slug || idx}>
                    <a
                      href={`#project-${p.slug || idx}`}
                      className="hover:text-paper transition-colors"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper/60 mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-sm text-paper/75">
                <li>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-paper transition-colors break-all">
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a href={PROFILE.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-paper transition-colors">
                    Telegram: {PROFILE.telegram}
                  </a>
                </li>
                <li>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-paper transition-colors">
                    github.com/{PROFILE.githubUsername}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-paper/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-paper/60">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper/45">
              ADDIS ABABA, ETHIOPIA
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-paper/75 hover:text-emerald-400 transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

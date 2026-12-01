import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { GitHubActivity } from './components/GitHubActivity';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { FALLBACK_PROJECTS } from './data/portfolioData';
import { fetchProjects } from './utils/api';

const SECTION_IDS = ['top', 'about', 'skills', 'projects', 'activity', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(SECTION_IDS);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsSource, setProjectsSource] = useState('fallback');
  const [liveCommits, setLiveCommits] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res?.projects) && res.projects.length > 0) {
          setProjects(res.projects);
          setProjectsSource(res.source || 'api');
        }
      })
      .catch(() => {
        if (!active) return;
        setProjects(FALLBACK_PROJECTS);
        setProjectsSource('fallback');
      })
      .finally(() => {
        if (active) setProjectsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
        {/* Global Full-Page Animated Particle Background */}
        <ParticleCanvas variant="page" theme={theme} className="z-0" />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="relative z-10 flex-1">
          <Hero theme={theme} />
          <About commitCountOverride={liveCommits} />
          <Skills />
          <Projects
            projects={projects}
            loading={projectsLoading}
            source={projectsSource}
          />
          <GitHubActivity onCommitsLoaded={setLiveCommits} />
          <Contact />
        </main>

        <Footer projects={projects} />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          projects={projects}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>
    </MotionConfig>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FolderGit2, Moon, Search, Sun, X } from 'lucide-react';

const SECTION_ITEMS = [
  { id: 'sec-top', label: 'Hero / Home', group: 'Sections', href: '#top' },
  { id: 'sec-about', label: 'About Me & Counters', group: 'Sections', href: '#about' },
  { id: 'sec-skills', label: 'Skills & Technologies', group: 'Sections', href: '#skills' },
  { id: 'sec-projects', label: 'Featured Projects', group: 'Sections', href: '#projects' },
  { id: 'sec-activity', label: 'GitHub Activity', group: 'Sections', href: '#activity' },
  { id: 'sec-contact', label: 'Contact & Socials', group: 'Sections', href: '#contact' },
];

export function CommandPalette({ open, onClose, projects = [], theme, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const projectItems = projects.map((p, idx) => ({
      id: `proj-${p.slug || idx}`,
      label: p.title,
      sublabel: (p.tech || []).join(' · '),
      group: 'Projects',
      href: `#project-${p.slug || idx}`,
    }));

    const themeItem = {
      id: 'action-theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      group: 'Actions',
      action: onToggleTheme,
    };

    const all = [...SECTION_ITEMS, ...projectItems, themeItem];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.sublabel && item.sublabel.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [projects, query, theme, onToggleTheme]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    if (item.action) {
      item.action();
      onClose();
      return;
    }
    if (item.href) {
      onClose();
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[activeIndex]) {
      e.preventDefault();
      executeItem(items[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-200 dark:border-gray-800">
          <Search className="w-4 h-4 text-emerald-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or toggle theme..."
            aria-label="Search sections and projects"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-gray-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-md text-gray-400 hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              No matching sections or projects.
            </div>
          ) : (
            <ul role="listbox">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => executeItem(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'text-foreground hover:bg-gray-50 dark:hover:bg-gray-800/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.id === 'action-theme' ? (
                          theme === 'dark' ? (
                            <Sun className="w-4 h-4 shrink-0 text-amber-400" />
                          ) : (
                            <Moon className="w-4 h-4 shrink-0 text-blue-500" />
                          )
                        ) : item.group === 'Projects' ? (
                          <FolderGit2 className="w-4 h-4 shrink-0 text-[#2196F3]" />
                        ) : (
                          <ArrowRight className="w-4 h-4 shrink-0 text-emerald-500" />
                        )}
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{item.label}</div>
                          {item.sublabel && (
                            <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                              {item.sublabel}
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-gray-400 shrink-0">
                        {item.group}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-950/60 flex items-center justify-between text-[11px] font-mono text-gray-500 dark:text-gray-400">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Copy, FileDown, Globe, Search, X } from 'lucide-react';
import { CaseStudyKey, Language, PortfolioLocaleContent } from '../data/portfolioData';

interface CommandPaletteModalProps {
  open: boolean;
  lang: Language;
  content: PortfolioLocaleContent;
  onClose: () => void;
  onSelectProject: (id: CaseStudyKey) => void;
  onToggleLanguage: () => void;
  onCopyEmail: () => void;
  onPrint: () => void;
}

export function CommandPaletteModal({
  open,
  lang,
  content,
  onClose,
  onSelectProject,
  onToggleLanguage,
  onCopyEmail,
  onPrint,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const sections = [
    { id: '#about', label: content.nav.about },
    { id: '#works', label: content.nav.works },
    { id: '#simulator', label: content.nav.simulator },
    { id: '#background', label: content.nav.background },
    { id: '#contact', label: content.nav.contact },
  ].filter((s) => !q || s.label.toLowerCase().includes(q));

  const projects = content.works.items.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.tags.some((tag) => tag.toLowerCase().includes(q))
  );

  const actions = [
    {
      id: 'copy-email',
      label: `${content.hero.ctaEmail} (${content.contact.email})`,
      icon: Copy,
      run: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: 'switch-lang',
      label:
        lang === 'vi'
          ? 'Switch to English (EN)'
          : 'Chuyển sang Tiếng Việt (VI)',
      icon: Globe,
      run: () => {
        onToggleLanguage();
        onClose();
      },
    },
    {
      id: 'print-pdf',
      label: content.toolbar.exportPdf,
      icon: FileDown,
      run: () => {
        onClose();
        window.setTimeout(onPrint, 120);
      },
    },
  ].filter((a) => !q || a.label.toLowerCase().includes(q));

  const hasResults =
    sections.length > 0 || projects.length > 0 || actions.length > 0;

  return (
    <div
      className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label={content.toolbar.searchButton}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[600px] bg-[var(--surface)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={content.command.placeholder}
            className="w-full bg-transparent border-0 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={content.command.close}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-white/5 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-3 space-y-4">
          {!hasResults && (
            <p className="py-8 text-center text-sm text-[var(--ink-muted)]">
              {content.command.empty}
            </p>
          )}

          {projects.length > 0 && (
            <div>
              <p className="px-2.5 pb-1.5 text-xs font-medium text-[var(--ink-subtle)]">
                {content.command.projectsGroup}
              </p>
              <div className="space-y-1">
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => {
                      onSelectProject(proj.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--ink)] truncate">
                        {proj.title}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] truncate">
                        {proj.categoryLabel} · {proj.period}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--ink-subtle)] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {sections.length > 0 && (
            <div>
              <p className="px-2.5 pb-1.5 text-xs font-medium text-[var(--ink-subtle)]">
                {content.command.sectionsGroup}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={sec.id}
                    onClick={onClose}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-white/5 transition-colors"
                  >
                    <span>{sec.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-subtle)]" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {actions.length > 0 && (
            <div>
              <p className="px-2.5 pb-1.5 text-xs font-medium text-[var(--ink-subtle)]">
                {content.command.actionsGroup}
              </p>
              <div className="space-y-1">
                {actions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={act.run}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[var(--ink)] hover:bg-white/5 transition-colors text-left cursor-pointer"
                    >
                      <Icon className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
                      <span className="truncate">{act.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-between text-xs text-[var(--ink-subtle)]">
          <span>{content.command.hint}</span>
          <span className="font-mono-nums">Ctrl/⌘ + K</span>
        </div>
      </div>
    </div>
  );
}

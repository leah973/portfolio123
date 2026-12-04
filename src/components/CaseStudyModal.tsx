import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, X } from 'lucide-react';
import { CaseStudyKey, PortfolioLocaleContent } from '../data/portfolioData';

interface CaseStudyModalProps {
  caseKey: CaseStudyKey | null;
  content: PortfolioLocaleContent;
  orderedKeys: CaseStudyKey[];
  onClose: () => void;
  onNavigate: (nextKey: CaseStudyKey) => void;
  onCopySummary: (text: string) => void;
}

type ModalTab = 'context' | 'execution' | 'skills';

export function CaseStudyModal({
  caseKey,
  content,
  orderedKeys,
  onClose,
  onNavigate,
  onCopySummary,
}: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('context');
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setActiveTab('context');
  }, [caseKey]);

  useEffect(() => {
    if (!caseKey) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const currentIndex = orderedKeys.indexOf(caseKey);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onNavigate(orderedKeys[currentIndex - 1]);
      } else if (
        e.key === 'ArrowRight' &&
        currentIndex < orderedKeys.length - 1
      ) {
        onNavigate(orderedKeys[currentIndex + 1]);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [caseKey, orderedKeys, onClose, onNavigate]);

  if (!caseKey) return null;

  const data = content.cases[caseKey];
  const currentIndex = orderedKeys.indexOf(caseKey);
  const prevKey = currentIndex > 0 ? orderedKeys[currentIndex - 1] : null;
  const nextKey =
    currentIndex < orderedKeys.length - 1 ? orderedKeys[currentIndex + 1] : null;

  const formattedSummary = `${data.title}\n${data.sub}\n- ${data.actions.join('\n- ')}`;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="caseModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[700px] max-h-[88vh] overflow-y-auto bg-[var(--surface)] border border-[var(--border-strong)] rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1.5">
              {data.kicker}
            </p>
            <h3
              id="caseModalTitle"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug headline-balance"
            >
              {data.title}
            </h3>
            <p className="text-sm text-[var(--ink-muted)] mt-1">{data.sub}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={content.modal.closeAria}
            className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] inline-flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-xl mb-6"
          role="tablist"
        >
          {(
            [
              { key: 'context', label: content.modal.tabs.context },
              { key: 'execution', label: content.modal.tabs.execution },
              { key: 'skills', label: content.modal.tabs.skills },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === tab.key
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[190px]">
          {activeTab === 'context' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-[var(--ink)] mb-2">
                  {content.modal.contextHeading}
                </h4>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {data.context}
                </p>
              </div>
              <div className="pt-4 border-t border-[var(--border)]">
                <h4 className="text-sm font-semibold text-[var(--ink)] mb-2">
                  {content.modal.deliverablesHeading}
                </h4>
                <ul className="space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {data.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[var(--accent-bright)] font-mono-nums">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'execution' && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-[var(--ink)]">
                {content.modal.actionHeading}
              </h4>
              <ul className="space-y-3">
                {data.actions.map((action, idx) => (
                  <li
                    key={action}
                    className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-sm text-[var(--ink-muted)] flex items-start gap-3"
                  >
                    <span className="font-mono-nums text-xs text-[var(--accent-bright)] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-[var(--ink)]">
                {content.modal.skillsHeading}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-sm font-medium text-[var(--ink)]"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-7 pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onCopySummary(formattedSummary)}
            className="btn-secondary-futuristic text-xs px-3.5 py-2 min-h-[40px]"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{content.modal.copySummary}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!prevKey}
              onClick={() => prevKey && onNavigate(prevKey)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--ink)] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-white/5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{content.modal.prevProject}</span>
            </button>
            <button
              type="button"
              disabled={!nextKey}
              onClick={() => nextKey && onNavigate(nextKey)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--ink)] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-white/5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{content.modal.nextProject}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

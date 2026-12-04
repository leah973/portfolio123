import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import {
  PortfolioLocaleContent,
  ToneKey,
  WorkflowTabKey,
} from '../data/portfolioData';

interface ContentStudioSectionProps {
  content: PortfolioLocaleContent;
  onCopyOutput: (text: string) => void;
}

export function ContentStudioSection({
  content,
  onCopyOutput,
}: ContentStudioSectionProps) {
  const [activeFormat, setActiveFormat] = useState<WorkflowTabKey>('social');
  const [activeTone, setActiveTone] = useState<ToneKey>('student');

  const formatData = content.simulator.tabContent[activeFormat];
  const liveOutput = formatData.tones[activeTone];

  const handleCopyPreview = () => {
    const formatted = `[${formatData.title} — ${formatData.channel}]\n${content.simulator.labels.hook}: ${liveOutput.hook}\n${content.simulator.labels.body}: ${liveOutput.body}\n${content.simulator.labels.cta}: ${liveOutput.cta}\n${content.simulator.labels.visual}: ${liveOutput.visualCue}`;
    onCopyOutput(formatted);
  };

  return (
    <section
      id="simulator"
      className="py-20 border-y border-[var(--border)] bg-[var(--bg-elevated)]"
    >
      <div className="app-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-2">
            {content.simulator.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] headline-balance mb-3">
            {content.simulator.title}
          </h2>
          <p className="text-[15px] text-[var(--ink-muted)]">
            {content.simulator.desc}
          </p>
        </div>

        <div className="surface-card p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[var(--border)]">
            <div>
              <p className="text-xs font-medium text-[var(--ink-subtle)] mb-2">
                {content.simulator.formatLabel}
              </p>
              <div
                className="inline-flex flex-wrap gap-1.5 p-1 bg-[var(--bg)] border border-[var(--border)] rounded-xl"
                role="tablist"
                aria-label={content.simulator.formatLabel}
              >
                {content.simulator.tabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeFormat === tab.key}
                    onClick={() => setActiveFormat(tab.key)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeFormat === tab.key
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[var(--ink-subtle)] mb-2">
                {content.simulator.toneLabel}
              </p>
              <div
                className="inline-flex flex-wrap gap-1.5 p-1 bg-[var(--bg)] border border-[var(--border)] rounded-xl"
                role="group"
                aria-label={content.simulator.toneLabel}
              >
                {content.simulator.tones.map((tone) => (
                  <button
                    key={tone.key}
                    type="button"
                    aria-pressed={activeTone === tone.key}
                    onClick={() => setActiveTone(tone.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeTone === tone.key
                        ? 'bg-white/15 text-[var(--ink)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tone.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.15fr] gap-8 pt-7 items-start">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1.5">
                  {formatData.channel}
                </p>
                <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-2">
                  {formatData.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {formatData.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border)]">
                <p className="text-xs font-semibold text-[var(--ink)] mb-3">
                  {content.simulator.labels.checklist}
                </p>
                <ul className="space-y-2.5">
                  {formatData.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-muted)]"
                    >
                      <Check className="w-4 h-4 text-[var(--accent-bright)] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={handleCopyPreview}
                className="btn-secondary-futuristic text-xs"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{content.simulator.copyPreview}</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFormat}-${activeTone}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1">
                    {content.simulator.labels.hook}
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)] leading-relaxed">
                    {liveOutput.hook}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1">
                    {content.simulator.labels.body}
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {liveOutput.body}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                    <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1">
                      {content.simulator.labels.cta}
                    </p>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      {liveOutput.cta}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                    <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1">
                      {content.simulator.labels.visual}
                    </p>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      {liveOutput.visualCue}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

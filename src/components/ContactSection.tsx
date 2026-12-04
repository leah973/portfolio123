import { useState } from 'react';
import { Copy, Mail, Send } from 'lucide-react';
import { PortfolioLocaleContent } from '../data/portfolioData';

interface ContactSectionProps {
  content: PortfolioLocaleContent;
  onCopy: (text: string) => void;
}

export function ContactSection({ content, onCopy }: ContactSectionProps) {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const [selectedModeIdx, setSelectedModeIdx] = useState(0);
  const [customNote, setCustomNote] = useState('');

  const selectedRole =
    content.contact.roles[selectedRoleIdx] ?? content.contact.roles[0];
  const selectedMode =
    content.contact.modes[selectedModeIdx] ?? content.contact.modes[0];

  const greeting = content.contact.greetingTemplate
    .replace('{role}', selectedRole)
    .replace('{mode}', selectedMode);

  const fullDraft = customNote.trim()
    ? `${greeting}\n\n${customNote.trim()}`
    : greeting;

  const subject = `${content.contact.subjectPrefix}: ${selectedRole} (${selectedMode})`;
  const mailtoHref = `mailto:${content.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(fullDraft)}`;

  return (
    <section id="contact" className="py-20 pb-24">
      <div className="app-container">
        <div className="surface-card p-6 sm:p-10 perspective-grid">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-start">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-2">
                  {content.contact.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] headline-balance mb-3">
                  {content.contact.title}
                </h2>
                <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                  {content.contact.desc}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[var(--border)]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
                  <div>
                    <p className="text-xs text-[var(--ink-subtle)] mb-0.5">
                      {content.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent-bright)] transition-colors"
                    >
                      {content.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(content.contact.email)}
                    className="btn-secondary-futuristic text-xs px-3.5 py-2 min-h-[40px]"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{content.contact.copyEmail}</span>
                  </button>
                </div>

                <div className="pb-3 border-b border-[var(--border)]">
                  <p className="text-xs text-[var(--ink-subtle)] mb-0.5">
                    {content.contact.phoneLabel}
                  </p>
                  <p className="text-sm text-[var(--ink-muted)]">
                    {content.contact.phoneHiddenNote}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[var(--ink-subtle)] mb-0.5">
                    {content.contact.locLabel}
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)]">
                    {content.contact.locVal}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg)] border border-[var(--border)] space-y-5">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
                <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                  {content.contact.composerTitle}
                </h3>
              </div>

              <div>
                <p className="text-xs text-[var(--ink-subtle)] mb-2">
                  {content.contact.roleSelectLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {content.contact.roles.map((role, idx) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRoleIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                        selectedRoleIdx === idx
                          ? 'bg-[var(--accent)] border-transparent text-white'
                          : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-[var(--ink-subtle)] mb-2">
                  {content.contact.modeSelectLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {content.contact.modes.map((mode, idx) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSelectedModeIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                        selectedModeIdx === idx
                          ? 'bg-white/15 border-[var(--border-strong)] text-[var(--ink)]'
                          : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <textarea
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder={content.contact.notePlaceholder}
                  className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-bright)] resize-none"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--ink-muted)] whitespace-pre-line">
                {fullDraft}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a href={mailtoHref} className="btn-primary-futuristic text-xs">
                  <Send className="w-3.5 h-3.5" />
                  <span>{content.contact.openMail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(`${subject}\n\n${fullDraft}`)}
                  className="btn-secondary-futuristic text-xs"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{content.contact.copyInvite}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

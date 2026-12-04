/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Copy,
  FileDown,
  Globe,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  CaseStudyKey,
  FilterCategory,
  Language,
  PORTFOLIO_CONTENT,
} from './data/portfolioData';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContentStudioSection } from './components/ContentStudioSection';
import { ContactSection } from './components/ContactSection';

type DossierTab = 'overview' | 'courses' | 'channels';
type BackgroundTab = 'timeline' | 'skills';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [dossierTab, setDossierTab] = useState<DossierTab>('overview');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [worksQuery, setWorksQuery] = useState('');
  const [bgTab, setBgTab] = useState<BackgroundTab>('timeline');
  const [selectedSkillIdx, setSelectedSkillIdx] = useState<number>(0);
  const [activeCase, setActiveCase] = useState<CaseStudyKey | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = PORTFOLIO_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (!isInput && e.key === '/' && !activeCase && !commandOpen) {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCase, commandOpen]);

  useEffect(() => {
    const sectionIds = ['about', 'works', 'simulator', 'background', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 2400);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(
        lang === 'vi'
          ? 'Đã sao chép vào bộ nhớ tạm'
          : 'Copied to clipboard'
      );
    } catch {
      showToast(text);
    }
  };

  const filteredWorks = useMemo(() => {
    const q = worksQuery.trim().toLowerCase();
    return t.works.items.filter((item) => {
      const matchesCat =
        activeFilter === 'all' || item.categories.includes(activeFilter);
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [t.works.items, activeFilter, worksQuery]);

  const orderedCaseKeys = useMemo(
    () => t.works.items.map((item) => item.id),
    [t.works.items]
  );

  const selectedSkill =
    t.bg.skillLinks[selectedSkillIdx] ?? t.bg.skillLinks[0];

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="skip-link">
        {t.skip}
      </a>

      {/* TOP BAR: Strictly 3 zones separated by gap-8 */}
      <header className="header-glass" id="top">
        <div className="app-container flex items-center justify-between gap-8 h-[72px]">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            {t.hero.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
          >
            <a
              href="#about"
              className={`nav-item ${activeSection === 'about' ? 'is-active' : ''}`}
            >
              {t.nav.about}
            </a>
            <a
              href="#works"
              className={`nav-item ${activeSection === 'works' ? 'is-active' : ''}`}
            >
              {t.nav.works}
            </a>
            <a
              href="#simulator"
              className={`nav-item ${activeSection === 'simulator' ? 'is-active' : ''}`}
            >
              {t.nav.simulator}
            </a>
            <a
              href="#background"
              className={`nav-item ${activeSection === 'background' ? 'is-active' : ''}`}
            >
              {t.nav.background}
            </a>
            <a
              href="#contact"
              className={`nav-item ${activeSection === 'contact' ? 'is-active' : ''}`}
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on narrow screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex btn-primary-futuristic px-4 py-2 min-h-[40px] text-xs"
            >
              {t.nav.contact}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={lang === 'vi' ? 'Mở menu' : 'Toggle menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 flex flex-col gap-1">
            {[
              { href: '#about', label: t.nav.about },
              { href: '#works', label: t.nav.works },
              { href: '#simulator', label: t.nav.simulator },
              { href: '#background', label: t.nav.background },
              { href: '#contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="main" className="flex-1">
        {/* HERO SECTION */}
        <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="app-container">
            {/* Workspace interactive controls bar (below header to preserve 3-zone Top Bar Contract) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-8 border-b border-[var(--border)] no-print">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="inline-flex items-center gap-3 px-3.5 py-2 min-h-[40px] rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs text-[var(--ink-muted)] cursor-pointer transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-[var(--accent-bright)] shrink-0" />
                <span className="truncate max-w-[220px] sm:max-w-none">
                  {t.toolbar.searchPlaceholder}
                </span>
                <span className="hidden sm:inline font-mono-nums text-[11px] text-[var(--ink-subtle)] pl-2 border-l border-[var(--border)]">
                  ⌘K
                </span>
              </button>

              <div className="flex items-center gap-2">
                <div
                  className="inline-flex items-center p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
                  role="group"
                  aria-label={t.toolbar.langSwitchLabel}
                >
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      lang === 'vi'
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    VI
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      lang === 'en'
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--ink)] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                  <span>{t.toolbar.exportPdf}</span>
                </button>
              </div>
            </div>

            {/* Split Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-center"
              >
                <p className="text-sm font-medium text-[var(--accent-bright)] mb-3">
                  {t.hero.eyebrow}
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.5rem)] font-bold tracking-tight leading-[1.12] text-[var(--ink)] headline-balance mb-5">
                  {t.hero.subHeadline}
                </h1>

                <p className="text-[15px] sm:text-base text-[var(--ink-muted)] max-w-[60ch] mb-7 leading-relaxed">
                  {lang === 'vi' ? (
                    <>
                      Sinh viên năm 2 chuyên ngành{' '}
                      <strong className="text-[var(--ink)] font-semibold">
                        Digital Marketing
                      </strong>{' '}
                      tại{' '}
                      <strong className="text-[var(--ink)] font-semibold">
                        Đại học Ngoại thương (FTU)
                      </strong>
                      . Có kinh nghiệm lên content angle, biên tập bài truyền
                      thông fanpage, viết bài PR hội thảo và thiết kế ấn phẩm
                      Canva.
                    </>
                  ) : (
                    <>
                      Second-year{' '}
                      <strong className="text-[var(--ink)] font-semibold">
                        Digital Marketing
                      </strong>{' '}
                      student at{' '}
                      <strong className="text-[var(--ink)] font-semibold">
                        Foreign Trade University (FTU)
                      </strong>
                      . Experienced in developing content angles, editing
                      fanpage posts, writing seminar PR recaps, and designing
                      social assets in Canva.
                    </>
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a href="#works" className="btn-primary-futuristic">
                    <span>{t.hero.ctaWorks}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(t.contact.email)}
                    className="btn-secondary-futuristic"
                  >
                    <Copy className="w-4 h-4 text-[var(--accent-bright)]" />
                    <span>{t.hero.ctaEmail}</span>
                  </button>
                </div>
              </motion.div>

              {/* Interactive Futuristic Hero Dossier Card */}
              <motion.aside
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                aria-label={lang === 'vi' ? 'Hồ sơ tương tác' : 'Interactive dossier'}
                className="surface-card perspective-grid p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
                    <div className="flex items-center gap-3.5">
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-xl bg-[var(--accent-surface)] border border-[var(--accent)]/40 text-[var(--accent-bright)] font-display font-bold text-lg flex items-center justify-center shrink-0"
                      >
                        HN
                      </div>
                      <div>
                        <p className="font-display font-semibold text-base text-[var(--ink)]">
                          {t.hero.name}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                          {t.hero.locationOnly}
                        </p>
                      </div>
                    </div>
                    <Globe className="w-4 h-4 text-[var(--ink-subtle)] shrink-0" />
                  </div>

                  {/* Interactive internal tabs inside Hero card */}
                  <div
                    className="flex items-center gap-1 p-1 bg-[var(--bg)] border border-[var(--border)] rounded-xl my-5"
                    role="tablist"
                  >
                    {(
                      [
                        { key: 'overview', label: t.hero.dossierTabs.overview },
                        { key: 'courses', label: t.hero.dossierTabs.courses },
                        { key: 'channels', label: t.hero.dossierTabs.channels },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={dossierTab === tab.key}
                        onClick={() => setDossierTab(tab.key)}
                        className={`flex-1 px-2.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                          dossierTab === tab.key
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {dossierTab === 'overview' && (
                    <dl className="space-y-3">
                      {t.hero.dossierOverview.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-baseline justify-between gap-4 text-sm pb-2.5 border-b border-[var(--border)] last:border-b-0 last:pb-0"
                        >
                          <dt className="text-[var(--ink-muted)] shrink-0">
                            {row.label}
                          </dt>
                          <dd className="font-medium text-[var(--ink)] text-right">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {dossierTab === 'courses' && (
                    <ul className="space-y-2.5">
                      {t.hero.dossierCourses.map((course, idx) => (
                        <li
                          key={course}
                          className="flex items-center gap-3 text-sm text-[var(--ink)] pb-2 border-b border-[var(--border)] last:border-b-0 last:pb-0"
                        >
                          <span className="font-mono-nums text-xs text-[var(--accent-bright)]">
                            0{idx + 1}
                          </span>
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {dossierTab === 'channels' && (
                    <div className="space-y-3">
                      {t.hero.dossierChannels.map((ch) => (
                        <div
                          key={ch.name}
                          className="pb-2.5 border-b border-[var(--border)] last:border-b-0 last:pb-0"
                        >
                          <p className="text-sm font-semibold text-[var(--ink)]">
                            {ch.name}
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                            {ch.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <p className="mt-6 pt-4 border-t border-[var(--border)] text-xs text-[var(--ink-muted)] leading-relaxed">
                  {t.hero.quote}
                </p>
              </motion.aside>
            </div>

            {/* Full-width 4-Column KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {t.hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="surface-card px-5 py-4 flex flex-col justify-between"
                >
                  <p className="text-xs text-[var(--ink-muted)] mb-1">
                    {metric.label}
                  </p>
                  <p className="font-display font-mono-nums text-2xl sm:text-[1.75rem] font-bold text-[var(--ink)] tracking-tight">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[var(--ink-subtle)] mt-1">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: CORE STRENGTHS */}
        <section
          id="about"
          className="py-20 border-y border-[var(--border)] bg-[var(--bg-elevated)]"
        >
          <div className="app-container">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-2">
                {t.about.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] headline-balance mb-3">
                {t.about.title}
              </h2>
              <p className="text-[15px] text-[var(--ink-muted)]">
                {t.about.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {t.about.pillars.map((pillar) => (
                <article
                  key={pillar.num}
                  className="surface-card surface-card-interactive p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono-nums text-sm font-semibold text-[var(--accent-bright)] mb-4">
                      {pillar.num}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-[var(--border)] text-xs text-[var(--ink-subtle)]">
                    {pillar.highlight}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 02: PROJECTS & EXPERIENCE */}
        <section id="works" className="py-20">
          <div className="app-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-2">
                  {t.works.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] headline-balance">
                  {t.works.title}
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={worksQuery}
                    onChange={(e) => setWorksQuery(e.target.value)}
                    placeholder={t.works.searchPlaceholder}
                    aria-label={t.works.searchPlaceholder}
                    className="w-full sm:w-[250px] min-h-[42px] pl-9 pr-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-bright)]"
                  />
                </div>

                <div
                  className="inline-flex flex-wrap gap-1 p-1 bg-[var(--surface)] border border-[var(--border)] rounded-xl"
                  role="group"
                  aria-label={
                    lang === 'vi' ? 'Lọc theo nhóm dự án' : 'Filter projects'
                  }
                >
                  {t.works.filters.map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setActiveFilter(filter.key)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        activeFilter === filter.key
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredWorks.length === 0 ? (
              <div className="surface-card p-10 text-center space-y-4">
                <p className="text-sm text-[var(--ink-muted)]">
                  {t.works.emptyState}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setWorksQuery('');
                  }}
                  className="btn-secondary-futuristic text-xs"
                >
                  {t.works.clearFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredWorks.map((work) => (
                  <motion.article
                    key={work.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="surface-card surface-card-interactive p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      {/* Clean unboxed metadata with typographic separators (no pills) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)] mb-3">
                        <span className="font-mono-nums text-[var(--accent-bright)]">
                          {work.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{work.categoryLabel}</span>
                      </div>

                      <p className="text-xs font-medium text-[var(--ink-subtle)] mb-1.5">
                        {work.role}
                      </p>

                      <h3 className="font-display text-xl font-bold text-[var(--ink)] leading-snug mb-3">
                        {work.title}
                      </h3>

                      <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                        {work.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-[var(--ink-subtle)]">
                        {work.tags.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveCase(work.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-bright)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>{t.works.viewDetail}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 03: INTERACTIVE CONTENT STUDIO */}
        <ContentStudioSection content={t} onCopyOutput={handleCopy} />

        {/* SECTION 04: CREDENTIALS & INTERACTIVE SKILL MATRIX */}
        <section id="background" className="py-20">
          <div className="app-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-2">
                  {t.bg.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] headline-balance">
                  {t.bg.title}
                </h2>
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 bg-[var(--surface)] border border-[var(--border)] rounded-xl self-start"
                role="tablist"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={bgTab === 'timeline'}
                  onClick={() => setBgTab('timeline')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    bgTab === 'timeline'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.bg.tabs.timeline}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={bgTab === 'skills'}
                  onClick={() => setBgTab('skills')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    bgTab === 'skills'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.bg.tabs.skills}
                </button>
              </div>
            </div>

            {bgTab === 'timeline' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="surface-card p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-6">
                    {t.bg.eduTitle}
                  </h3>
                  <div className="timeline-rail">
                    {t.bg.education.map((edu) => (
                      <div key={edu.institution} className="timeline-node">
                        <p className="font-mono-nums text-xs text-[var(--accent-bright)] mb-1">
                          {edu.period}
                        </p>
                        <h4 className="font-display text-base font-bold text-[var(--ink)]">
                          {edu.institution}
                        </h4>
                        <p className="text-sm font-medium text-[var(--ink-muted)] mt-0.5">
                          {edu.sub}
                        </p>
                        <p className="text-sm text-[var(--ink-subtle)] mt-1.5 leading-relaxed">
                          {edu.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="surface-card p-6 sm:p-8">
                    <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-6">
                      {t.bg.expTitle}
                    </h3>
                    <div className="timeline-rail">
                      {t.bg.experiences.map((exp) => (
                        <div key={exp.title} className="timeline-node">
                          <p className="font-mono-nums text-xs text-[var(--accent-bright)] mb-1">
                            {exp.period}
                          </p>
                          <h4 className="font-display text-base font-bold text-[var(--ink)]">
                            {exp.title}
                          </h4>
                          <p className="text-sm text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                            {exp.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="surface-card p-6 sm:p-7">
                    <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-4">
                      {t.bg.langHead}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {t.bg.languages.map((item) => (
                        <div
                          key={item.name}
                          className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"
                        >
                          <div className="flex items-baseline justify-between gap-2 mb-1.5">
                            <span className="text-sm font-bold text-[var(--ink)]">
                              {item.name}
                            </span>
                            <span className="font-mono-nums text-xs text-[var(--accent-bright)]">
                              {item.level}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start">
                <div className="space-y-3">
                  <p className="text-sm text-[var(--ink-muted)] mb-2">
                    {t.bg.skillMapTitle}
                  </p>
                  {t.bg.skillLinks.map((skill, idx) => (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkillIdx(idx)}
                      className={`w-full text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                        selectedSkillIdx === idx
                          ? 'bg-[var(--surface-hover)] border-[var(--accent)]/60'
                          : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <p className="text-xs text-[var(--accent-bright)] mb-1">
                        {skill.category}
                      </p>
                      <p className="font-display text-base font-bold text-[var(--ink)]">
                        {skill.name}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="surface-card p-6 sm:p-7 space-y-6">
                  <div>
                    <p className="text-xs font-mono-nums text-[var(--accent-bright)] mb-1">
                      {selectedSkill.category}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-2">
                      {selectedSkill.name}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      {selectedSkill.note}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-[var(--border)]">
                    {selectedSkill.relatedCases.map((caseId) => {
                      const caseItem = t.cases[caseId];
                      return (
                        <button
                          key={caseId}
                          type="button"
                          onClick={() => setActiveCase(caseId)}
                          className="w-full flex items-center justify-between gap-3 p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--accent)]/50 text-left cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-[var(--ink-subtle)] mb-0.5">
                              {caseItem.kicker}
                            </p>
                            <p className="text-sm font-semibold text-[var(--ink)] truncate">
                              {caseItem.title}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-[var(--border)]">
                    <p className="text-xs font-semibold text-[var(--ink)] mb-2">
                      {t.bg.toolsHead}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                      {t.bg.toolChips.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 05: CONTACT & INTERACTIVE BRIEF COMPOSER */}
        <ContactSection content={t} onCopy={handleCopy} />
      </main>

      <footer className="border-t border-[var(--border)] py-6 text-xs text-[var(--ink-muted)]">
        <div className="app-container flex flex-wrap items-center justify-between gap-4">
          <p>{t.footer.copyright}</p>
          <a
            href="#top"
            className="min-h-[40px] inline-flex items-center font-medium hover:text-[var(--ink)] transition-colors"
          >
            {t.footer.top}
          </a>
        </div>
      </footer>

      <CaseStudyModal
        caseKey={activeCase}
        content={t}
        orderedKeys={orderedCaseKeys}
        onClose={() => setActiveCase(null)}
        onNavigate={(nextKey) => setActiveCase(nextKey)}
        onCopySummary={handleCopy}
      />

      <CommandPaletteModal
        open={commandOpen}
        lang={lang}
        content={t}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(id) => setActiveCase(id)}
        onToggleLanguage={() =>
          setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))
        }
        onCopyEmail={() => handleCopy(t.contact.email)}
        onPrint={() => window.print()}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--accent)]/50 text-xs font-medium text-[var(--ink)] shadow-xl no-print"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { SITE_CONTENT } from '../content';
import { DarkModeToggle } from './DarkModeToggle';

export type PageRoute = 'home' | 'cv';

interface QuietPersonalProps {
  route: PageRoute;
  isDark: boolean;
  onToggleDark: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const QuietPersonal: React.FC<QuietPersonalProps> = ({
  route,
  isDark,
  onToggleDark,
  onNavigate,
}) => {
  const { cv } = SITE_CONTENT;

  const handleRoute = (target: PageRoute) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(target);
  };

  /* ── CV Route ─────────────────────────────────────────────────────────── */
  if (route === 'cv') {
    return (
      <div className="min-h-screen quiet-surface">
        <div className="max-w-[660px] mx-auto px-6 py-12 sm:py-20">
          <header className="flex items-center justify-between gap-4 mb-12 print:hidden">
            <a
              href="/"
              onClick={handleRoute('home')}
              className="text-[0.875rem] quiet-muted hover:text-[var(--quiet-ink)] transition-colors inline-flex items-center gap-1.5"
            >
              <span aria-hidden="true">←</span>
              <span>{SITE_CONTENT.name}</span>
            </a>

            <div className="flex items-center gap-4">
              <a
                href="/Diomidis-Anadiotis-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.875rem] quiet-link"
              >
                PDF
                <span className="ml-0.5 text-[0.8em] opacity-65" aria-hidden="true">↗</span>
              </a>
              <DarkModeToggle isDark={isDark} onToggle={onToggleDark} />
            </div>
          </header>

          <main className="space-y-12">
            <section>
              <h1 className="text-[1.625rem] font-semibold tracking-[-0.02em] m-0">
                {SITE_CONTENT.name}
              </h1>
              <p className="mt-1.5 mb-6 text-[0.9375rem] quiet-muted">
                {SITE_CONTENT.title} · {SITE_CONTENT.location} ·{' '}
                <a
                  id="primary-contact"
                  href={`mailto:${SITE_CONTENT.email}`}
                  className="quiet-link"
                >
                  {SITE_CONTENT.email}
                </a>
              </p>

              <div className="space-y-3.5 text-[0.96875rem] leading-[1.7] quiet-secondary">
                {cv.intro.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="qp-exp">
              <h2 id="qp-exp" className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] quiet-muted mb-6">
                Experience
              </h2>

              <div className="space-y-9">
                {cv.experience.map((item) => (
                  <article key={`${item.role}-${item.dates}`}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2.5">
                      <h3 className="text-[1rem] font-semibold m-0">{item.role}</h3>
                      <span className="text-[0.875rem] quiet-muted">{item.dates}</span>
                    </div>
                    <ul className="editorial-list space-y-2 text-[0.9375rem] leading-[1.65] quiet-secondary">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="qp-skills">
              <h2 id="qp-skills" className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] quiet-muted mb-5">
                Skills
              </h2>
              <dl className="divide-y divide-[var(--quiet-rule)] m-0">
                {cv.skills.map((s) => (
                  <div key={s.area} className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-y-1 sm:gap-x-6 py-3">
                    <dt className="text-[0.9rem] font-medium">{s.area}</dt>
                    <dd className="m-0 text-[0.9rem] leading-[1.6] quiet-secondary">{s.items}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="qp-research">
              <h2 id="qp-research" className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] quiet-muted mb-5">
                Research
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h3 className="text-[1rem] font-semibold m-0">{cv.research.role}</h3>
                <span className="text-[0.875rem] quiet-muted">{cv.research.dates}</span>
              </div>
              <p className="text-[0.9rem] quiet-muted mt-0 mb-3">{cv.research.institution}</p>
              <ul className="editorial-list space-y-2 text-[0.9375rem] leading-[1.65] quiet-secondary mb-4">
                {cv.research.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="m-0 text-[0.875rem] leading-[1.6] quiet-secondary">
                {cv.research.citation}{' '}
                <a
                  href={cv.research.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quiet-link"
                >
                  {cv.research.doiLabel} ↗
                </a>
              </p>
            </section>

            <section aria-labelledby="qp-edu">
              <h2 id="qp-edu" className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] quiet-muted mb-5">
                Education
              </h2>
              <div className="space-y-4">
                {cv.education.map((e) => (
                  <div key={e.degree}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="text-[0.96875rem] font-semibold m-0">{e.degree}</h3>
                      <span className="text-[0.875rem] quiet-muted">{e.dates}</span>
                    </div>
                    <p className="mt-1 mb-0 text-[0.9rem] quiet-secondary">{e.institution}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="qp-vol">
              <h2 id="qp-vol" className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] quiet-muted mb-3">
                Volunteering
              </h2>
              <p className="m-0 text-[0.9375rem] leading-[1.65] quiet-secondary">
                {cv.volunteering}
              </p>
            </section>
          </main>
        </div>
      </div>
    );
  }

  /* ── Home Route (Quiet, intimate, human-crafted) ─────────────────────── */
  return (
    <div className="min-h-screen quiet-surface flex flex-col justify-center">
      <div className="max-w-[580px] w-full mx-auto px-6 py-16 sm:py-24">
        <header className="flex items-start justify-between gap-4 mb-9">
          <div>
            <h1
              id="home-heading"
              className="text-[1.375rem] font-semibold tracking-[-0.02em] m-0"
            >
              {SITE_CONTENT.name}
            </h1>
            <p className="mt-1 mb-0 text-[0.9375rem] quiet-muted">
              {SITE_CONTENT.title}, {SITE_CONTENT.location}
            </p>
          </div>

          <DarkModeToggle isDark={isDark} onToggle={onToggleDark} />
        </header>

        <main>
          <div className="space-y-4 text-[1rem] leading-[1.72] quiet-secondary">
            {SITE_CONTENT.intro.map((paragraph, idx) => (
              <p key={idx}>
                {paragraph}
              </p>
            ))}
          </div>

          <nav
            aria-label="Primary"
            className="mt-10 pt-6 border-t border-[var(--quiet-rule)] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.9375rem]"
          >
            <a
              href="/cv"
              onClick={handleRoute('cv')}
              className="quiet-link font-medium"
            >
              CV
            </a>
            {SITE_CONTENT.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link"
              >
                {link.label}
                <span className="ml-0.5 text-[0.8em] opacity-65" aria-hidden="true">↗</span>
              </a>
            ))}
            <a
              id="primary-contact"
              href={`mailto:${SITE_CONTENT.email}`}
              className="quiet-link"
            >
              Email
            </a>
          </nav>
        </main>
      </div>
    </div>
  );
};

import React from "react";
import { useI18n } from "../context/I18nContext";
import { PROFILE } from "../data/portfolio";
const Footer = () => {
  const { t, locale } = useI18n();
  return (
    <footer
      data-testid="site-footer"
      className="border-t border-white/10 py-12 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
          {t.footer.year} · Ian Bin Syahrul Azlan
        </div>
        <div className="text-[12px] text-[var(--text-secondary)]">{t.footer.built}</div>
        <div className="flex flex-wrap items-center gap-3 md:gap-5 font-mono text-[11px] uppercase tracking-[0.3em]">
          <a
            data-testid="footer-cv"
            href={locale === "fr" ? PROFILE.cv_fr : PROFILE.cv_en}
            target="_blank"
            rel="noreferrer noopener"
            className="min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 inline-flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
          >
            CV
          </a>
          <a
            data-testid="footer-email"
            href={`mailto:${PROFILE.email}`}
            className="min-h-[44px] md:min-h-0 inline-flex items-center px-1 text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
          >
            Email
          </a>
          <a
            data-testid="footer-github"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="min-h-[44px] md:min-h-0 inline-flex items-center px-1 text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
          >
            GitHub
          </a>
          <a
            data-testid="footer-linkedin"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="min-h-[44px] md:min-h-0 inline-flex items-center px-1 text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "../data/portfolio";
import { useI18n } from "../context/I18nContext";
import GitHubCalendar from "./GitHubCalendar";

const accentColor = (a) => {
  switch (a) {
    case "amber":
      return "#C8903A";
    case "teal":
      return "#3eb09c";
    case "purple":
      return "#a88ad0";
    default:
      return "#9A9490";
  }
};

const ProjectCover = ({ hue, accent, title, year, ongoing, imageUrl, locale, flipped, onFlip }) => (
  <div
    className="relative w-full h-full min-h-[360px] overflow-hidden group"
    style={{
      background:
        `radial-gradient(120% 80% at 80% 0%, hsla(${hue}, 55%, 38%, 0.45) 0%, hsla(${hue}, 50%, 18%, 0.45) 40%, #0A0F1A 100%), #141820`,
    }}
  >
    {imageUrl && (
      <img
        src={imageUrl}
        alt={title}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-20 filter grayscale contrast-125 mix-blend-luminosity group-hover:opacity-35 transition-opacity duration-500"
      />
    )}
    <div
      className="absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          "radial-gradient(rgba(240,237,230,0.35) 1px, transparent 1.2px)",
        backgroundSize: "16px 16px",
      }}
    />
    <div
      className="absolute inset-0 opacity-20 mix-blend-overlay"
      style={{
        backgroundImage:
          `repeating-linear-gradient(135deg, ${accentColor(accent)}33 0 2px, transparent 2px 14px)`,
      }}
    />
    <div className="relative z-10 h-full min-h-[360px] p-6 flex flex-col justify-between gap-6">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
        <span>{year}</span>
        <div className="flex items-center gap-2">
          {ongoing && (
            <span
              className="px-2 py-0.5 rounded-full text-[11px]"
              style={{ background: `${accentColor(accent)}22`, color: accentColor(accent), border: `1px solid ${accentColor(accent)}55` }}
            >
              live
            </span>
          )}
          <span aria-hidden="true" style={{ color: accentColor(accent) }}>●</span>
        </div>
      </div>
      <div>
        <h3 className="font-display text-2xl md:text-3xl leading-tight text-[var(--text-primary)] max-w-[90%]">
          {title}
        </h3>
        <button
          type="button"
          onClick={onFlip}
          tabIndex={flipped ? -1 : 0}
          aria-expanded={flipped}
          className="mt-4 min-h-[44px] md:min-h-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--amber)] hover:underline"
        >
          {locale === "fr" ? "Voir les détails" : "Show details"} →
        </button>
      </div>
    </div>
  </div>
);

const ProjectCard = ({ project, index, locale }) => {
  const [flipped, setFlipped] = useState(false);
  const [dismissedHover, setDismissedHover] = useState(false);
  const title = locale === "fr" ? project.titleFr : project.titleEn;
  const desc = locale === "fr" ? project.descFr : project.descEn;
  const type = locale === "fr" ? project.typeFr : project.typeEn;

  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const handleMouseEnter = () => {
    if (canHover() && !dismissedHover) {
      setFlipped(true);
    }
  };

  const handleMouseLeave = () => {
    if (canHover()) {
      setDismissedHover(false);
      setFlipped(false);
    }
  };

  const handleBack = () => {
    setFlipped(false);
    setDismissedHover(true);
  };

  const handleOpen = () => {
    setDismissedHover(false);
    setFlipped(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col h-full"
    >
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`flip-card flex-1 rounded-sm focus-within:ring-2 focus-within:ring-[var(--amber)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--bg-base)] ${flipped ? "is-flipped" : ""}`}
      >
        <div
          className="flip-card-inner relative"
          data-testid={`project-card-${project.id}`}
          data-magnetic
        >
          <div
            aria-hidden={flipped}
            className={`flip-face border border-white/10 rounded-sm overflow-hidden bg-[var(--surface-card)] ${flipped ? "pointer-events-none" : "pointer-events-auto"}`}
          >
            <ProjectCover
              hue={project.coverHue}
              accent={project.accent}
              title={title}
              year={project.year}
              ongoing={project.ongoing}
              imageUrl={project.image}
              locale={locale}
              flipped={flipped}
              onFlip={handleOpen}
            />
          </div>
          <div
            aria-hidden={!flipped}
            className={`flip-face flip-back border border-white/10 rounded-sm overflow-y-auto bg-[var(--surface-card)] p-6 flex flex-col justify-between gap-6 ${flipped ? "pointer-events-auto" : "pointer-events-none"}`}
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--amber)] mb-3">
                {type}
              </div>
              <h3 className="font-display text-xl md:text-2xl text-[var(--text-primary)] leading-tight">
                {title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {desc}
              </p>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.15em] border border-white/15 rounded-full text-[var(--text-secondary)]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      tabIndex={flipped ? 0 : -1}
                      data-testid={`project-demo-${project.id}`}
                      className="min-h-[44px] md:min-h-0 text-[var(--amber)] hover:underline inline-flex items-center gap-1"
                    >
                      ↗ {locale === "fr" ? "Démo" : "Demo"}
                    </a>
                  ) : null}
                  {project.sourceUrl ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      tabIndex={flipped ? 0 : -1}
                      data-testid={`project-source-${project.id}`}
                      className="min-h-[44px] md:min-h-0 text-[var(--text-primary)] hover:text-[var(--amber)] inline-flex items-center gap-1"
                    >
                      ↗ {locale === "fr" ? "Source" : "Source"}
                    </a>
                  ) : (
                    <span className="text-[var(--text-secondary)]">
                      {locale === "fr" ? "Code sur demande" : "Code on request"}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleBack}
                  tabIndex={flipped ? 0 : -1}
                  data-testid={`project-flip-${project.id}`}
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-[11px] font-mono uppercase tracking-[0.3em] text-[var(--text-secondary)] hover:text-[var(--amber)] transition-colors"
                >
                  ← {locale === "fr" ? "Retour" : "Back"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => (flipped ? handleBack() : handleOpen())}
        aria-expanded={flipped}
        data-testid={`project-toggle-${project.id}`}
        className="mt-2 self-start min-h-[44px] md:min-h-0 inline-flex items-center text-[11px] font-mono uppercase tracking-[0.3em] text-[var(--text-secondary)] hover:text-[var(--amber)] transition-colors"
      >
        {flipped
          ? locale === "fr"
            ? "Voir l'aperçu"
            : "Show preview"
          : locale === "fr"
            ? "Voir les détails"
            : "Show details"}
      </button>
    </motion.div>
  );
};

const Projects = () => {
  const { t, locale } = useI18n();
  return (
    <section
      id="projects"
      data-testid="section-projects"
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="eyebrow">{t.projects.eyebrow}</div>
            <h2
              className="font-display mt-4 text-3xl md:text-5xl tracking-tight leading-[1.05] text-[var(--text-primary)] max-w-2xl"
              data-testid="projects-title"
            >
              {t.projects.title}
            </h2>
          </div>
          <p className="max-w-sm text-[var(--text-secondary)] text-base">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} locale={locale} />
          ))}
        </div>

        <GitHubCalendar />
      </div>
    </section>
  );
};

export default Projects;

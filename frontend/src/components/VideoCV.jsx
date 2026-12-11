import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useI18n } from "../context/I18nContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PROFILE } from "../data/portfolio";

const VideoCV = () => {
  const { t } = useI18n();
  const reduced = useReducedMotion();

  return (
    <motion.div
      id="video-cv"
      data-testid="section-video-cv"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="mt-20 md:mt-28 pt-14 md:pt-16 border-t border-white/10"
    >
      <article
        data-testid="video-cv-card"
        className="w-full max-w-[960px] mx-auto rounded-lg border border-white/10 p-5 sm:p-8 md:p-10 text-center backdrop-blur-xl"
        style={{ background: "rgba(20, 24, 32, 0.72)" }}
      >
        <div className="eyebrow">// {t.videoCv.eyebrow}</div>

        <h3
          data-testid="video-cv-title"
          className="font-display mt-3 text-2xl sm:text-3xl md:text-4xl tracking-tight leading-[1.1] text-[var(--text-primary)]"
        >
          {t.videoCv.title}
        </h3>

        <p
          data-testid="video-cv-description"
          className="mt-3 max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-[#c6c1b9]"
        >
          {t.videoCv.description}
        </p>

        {/* Privacy-enhanced 16:9 YouTube embed, capped at 880px with no autoplay */}
        <div className="mt-7 w-full max-w-[880px] mx-auto">
          <div className="relative w-full aspect-video overflow-hidden rounded-lg border border-white/10 bg-black">
            <iframe
              data-testid="video-cv-iframe"
              src={PROFILE.videoCvEmbed}
              title={t.videoCv.iframeTitle}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={PROFILE.videoCvUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="video-cv-youtube-link"
            data-magnetic
            className="min-h-[44px] inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.02] px-5 py-2.5 rounded-full text-sm font-medium text-[var(--text-primary)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-all duration-300"
          >
            <span>{t.videoCv.watchOnYoutube}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </article>
    </motion.div>
  );
};

export default VideoCV;

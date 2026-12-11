import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { SKILLS, SKILL_GROUP_COLORS } from "../data/portfolio";
import { useI18n } from "../context/I18nContext";
import { useReducedMotion } from "../hooks/useReducedMotion";

const GROUP_KEYS = ["lang", "web", "data", "ops"];

const SkillBar = ({ name, level, color, animate }) => {
  const barRef = useRef(null);
  const [scale, setScale] = useState(animate ? 0 : level);

  const triggerFill = useCallback(() => {
    requestAnimationFrame(() => setScale(level));
  }, [level]);

  useEffect(() => {
    if (!animate) {
      setScale(level);
      return undefined;
    }

    const el = barRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerFill();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate, level, triggerFill]);

  return (
    <div ref={barRef} className="mb-4">
      <span
        className="block text-[13px] mb-1"
        style={{ color: "#f0ede6", fontFamily: "'Satoshi', sans-serif" }}
      >
        {name}
      </span>
      <div
        className="w-full h-[2px] rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="h-full w-full rounded-full origin-left"
          style={{
            transform: `scaleX(${scale})`,
            background: color,
            transition: animate ? "transform 0.8s cubic-bezier(0.22,1,0.36,1)" : "none",
          }}
        />
      </div>
    </div>
  );
};

const CategoryBlock = ({ groupKey, label, color, skills, locale, animate }) => (
  <div>
    <span
      className="block font-mono text-[11px] uppercase tracking-[0.2em] mb-5"
      style={{ color }}
    >
      {label}
    </span>
    {skills.map((s) => (
      <SkillBar
        key={s.name}
        name={locale === "fr" && s.nameFr ? s.nameFr : s.name}
        level={s.level}
        color={color}
        animate={animate}
      />
    ))}
  </div>
);

const Skills = () => {
  const { t, locale } = useI18n();
  const reduced = useReducedMotion();

  const grouped = GROUP_KEYS.map((key, idx) => ({
    key,
    label: t.skills.groups[idx],
    color: SKILL_GROUP_COLORS[key],
    skills: SKILLS.filter((s) => s.group === key),
  }));

  return (
    <section
      id="skills"
      data-testid="section-skills"
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16">
          <div className="eyebrow">{t.skills.eyebrow}</div>
          <h2
            className="font-display mt-4 text-3xl md:text-5xl tracking-tight leading-[1.05] text-[var(--text-primary)]"
            data-testid="skills-title"
          >
            {t.skills.title}
          </h2>
          <p className="mt-6 max-w-md text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
            {t.skills.subtitle}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduced ? 0 : 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16"
          data-testid="skills-grid"
        >
          {grouped.map((g) => (
            <CategoryBlock
              key={g.key}
              groupKey={g.key}
              label={g.label}
              color={g.color}
              skills={g.skills}
              locale={locale}
              animate={!reduced}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

import React, { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "../context/I18nContext";
import { useInView } from "../hooks/useInView";
import { PROFILE } from "../data/portfolio";
import ErrorBoundary from "./ErrorBoundary";

const ContactParticles = lazy(() => import("./ContactParticles"));

const FORMSPREE_ID = "xpqnenzg";

const Contact = () => {
  const { t, locale } = useI18n();
  const [particlesRef, particlesInView] = useInView("150px");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = (values) => {
    const next = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    if (!name) next.name = t.contact.validation.nameRequired;
    if (!email) {
      next.email = t.contact.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = t.contact.validation.emailInvalid;
    }
    if (!message) next.message = t.contact.validation.messageRequired;
    return next;
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          locale,
        }),
      });
      if (!res.ok) throw new Error("formspree_error");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(t.contact.error);
    }
  };

  return (
    <section
      id="contact"
      data-testid="section-contact"
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div ref={particlesRef} className="absolute inset-0 z-0 opacity-70" aria-hidden="true">
        {particlesInView && (
          <ErrorBoundary fallback={<div className="w-full h-full" />}>
            <Suspense fallback={null}>
              <ContactParticles />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(13,13,13,0) 0%, rgba(13,13,13,0.7) 70%, rgba(13,13,13,1) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="eyebrow">{t.contact.eyebrow}</div>
          <h2
            className="font-display mt-4 text-3xl md:text-5xl tracking-tight leading-[1.05] text-[var(--text-primary)]"
            data-testid="contact-title"
          >
            {t.contact.title}
          </h2>
          <p className="mt-6 max-w-md text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
            {t.contact.subtitle}
          </p>

          <div className="mt-10 border-t border-white/10 pt-8 space-y-4 font-mono text-[12px]">
            <div className="text-[11px] uppercase tracking-[0.25em] text-[var(--amber)] mb-2">
              {t.contact.or}
            </div>
            <a
              data-testid="contact-email"
              href={`mailto:${PROFILE.email}`}
              className="min-h-[44px] md:min-h-0 flex items-center text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
            >
              ↗ {PROFILE.email}
            </a>
            <a
              data-testid="contact-email-university"
              href={`mailto:${PROFILE.emailUniversity}`}
              className="min-h-[44px] md:min-h-0 flex items-center text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
            >
              ↗ {PROFILE.emailUniversity}
            </a>
            <a
              data-testid="contact-phone"
              href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
              className="min-h-[44px] md:min-h-0 flex items-center text-[var(--text-primary)] hover:text-[var(--amber)] transition-colors"
            >
              ↗ {PROFILE.phone}
            </a>
            <div className="text-[var(--text-secondary)]">{PROFILE.location}</div>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          data-testid="contact-form"
          className="lg:col-span-7 p-8 md:p-10 rounded-md border border-white/10 backdrop-blur-xl"
          style={{ background: "rgba(20, 24, 32, 0.6)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                {t.contact.name}
              </span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-error-name" : undefined}
                data-testid="contact-input-name"
                className="bg-transparent border-b border-white/15 focus:border-[var(--amber)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)] rounded-sm py-2 px-1 text-base text-[var(--text-primary)] transition-colors"
              />
              {errors.name && (
                <span id="contact-error-name" role="alert" className="font-mono text-[11px] text-[#e07a5f]">
                  {errors.name}
                </span>
              )}
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                {t.contact.email}
              </span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-error-email" : undefined}
                data-testid="contact-input-email"
                className="bg-transparent border-b border-white/15 focus:border-[var(--amber)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)] rounded-sm py-2 px-1 text-base text-[var(--text-primary)] transition-colors"
              />
              {errors.email && (
                <span id="contact-error-email" role="alert" className="font-mono text-[11px] text-[#e07a5f]">
                  {errors.email}
                </span>
              )}
            </label>
          </div>
          <label className="flex flex-col gap-2 mt-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
              {t.contact.message}
            </span>
            <textarea
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={(e) => handleFieldChange("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-error-message" : undefined}
              data-testid="contact-input-message"
              className="bg-transparent border-b border-white/15 focus:border-[var(--amber)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)] rounded-sm py-2 px-1 text-base text-[var(--text-primary)] transition-colors resize-none"
            />
            {errors.message && (
              <span id="contact-error-message" role="alert" className="font-mono text-[11px] text-[#e07a5f]">
                {errors.message}
              </span>
            )}
          </label>

          <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              data-testid="contact-submit"
              data-magnetic
              className="group inline-flex items-center gap-3 bg-[var(--amber)] text-[#0D0D0D] px-7 py-3 rounded-full font-medium hover:bg-[#d9a35a] transition-colors disabled:opacity-60 disabled:cursor-wait"
            >
              {status === "sending" ? t.contact.sending : t.contact.send}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>

            {status === "success" && (
              <span
                role="status"
                aria-live="polite"
                data-testid="contact-success"
                className="font-mono text-[12px] text-[var(--teal)]"
              >
                ✓ {t.contact.success}
              </span>
            )}
            {status === "error" && (
              <span
                role="alert"
                data-testid="contact-error"
                className="font-mono text-[12px] text-[#e07a5f]"
              >
                ✗ {errorMsg || t.contact.error}
              </span>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

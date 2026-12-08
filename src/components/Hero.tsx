import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Check, Copy, Download, Mail } from 'lucide-react';
import { GITHUB_REPO, LINKEDIN_PROFILE, WHATSAPP_LINK, EMAIL } from '../constants';
import { HeroCodeBackdrop } from '../motion/HeroCodeBackdrop';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { EDITORIAL_EASE, SNAPPY_SPRING } from '../motion/presets';

const ROLES_ES = [
  'Frontend Developer',
  'Full Stack Developer',
  'Diseñador UI / UX',
  'Desarrollador Web',
];

const ROLES_EN = [
  'Frontend Developer',
  'Full Stack Developer',
  'UI / UX Designer',
  'Web Developer',
];

const Hero: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { scrollTo } = useSmoothScroll();
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const roles = i18n.language.startsWith('es') ? ROLES_ES : ROLES_EN;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [roles.length]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle editorial parallax on scroll
  const textY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="hero" id="home" ref={heroRef}>
      <HeroCodeBackdrop targetRef={heroRef} />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          style={{ y: textY, opacity: textOpacity }}
        >
          {/* Editorial Eyebrow */}
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
          >
            <span className="hero-status-dot" />
            <span>01 / PORTFOLIO · FULL STACK & FRONTEND</span>
          </motion.div>

          {/* Masked Display Headline */}
          <h1 className="hero-title">
            <span className="hero-title-mask">
              <motion.span
                className="hero-title-line"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.14, ease: EDITORIAL_EASE }}
              >
                {t('greeting')}
              </motion.span>
            </span>
            <span className="hero-title-mask">
              <motion.span
                className="hero-title-line hero-title-accent"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.24, ease: EDITORIAL_EASE }}
              >
                Ramiro Lacci<span className="hero-dot">.</span>
              </motion.span>
            </span>
          </h1>

          {/* Editorial Vertical Role Reveal */}
          <motion.div
            className="hero-role-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
          >
            <span className="hero-role-prefix">{t('subheading')}</span>
            <span className="hero-role-mask">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${i18n.language}-${roleIndex}`}
                  className="hero-role-word"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-110%', opacity: 0 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            className="hero-bio"
            id="about-me"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
          >
            {t('about_me')}
          </motion.p>

          {/* Actions */}
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: EDITORIAL_EASE }}
          >
            <motion.a
              href={`mailto:${EMAIL}`}
              className="btn-editorial btn-editorial--primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={SNAPPY_SPRING}
            >
              <Mail size={16} />
              <span>{t('hire_btn')}</span>
            </motion.a>

            <motion.a
              href="/cv_pdf/cv ramiro lacci.pdf"
              download="Cv Ramiro Lacci"
              className="btn-editorial btn-editorial--secondary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={SNAPPY_SPRING}
            >
              <Download size={16} />
              <span>{t('download_cv_btn')}</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              className="btn-editorial btn-editorial--ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={SNAPPY_SPRING}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? t('email_copied') : t('copy_email_btn')}</span>
            </motion.button>
          </motion.div>

          {/* Socials */}
          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.62, ease: EDITORIAL_EASE }}
          >
            <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-pill">
              <i className="bx bxl-linkedin" />
            </a>
            <a href={GITHUB_REPO} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-pill">
              <i className="bx bxl-github" />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-pill">
              <i className="bx bxl-whatsapp" />
            </a>
          </motion.div>
        </motion.div>

        {/* Portrait Column */}
        <motion.div
          className="hero-visual"
          style={{ y: imageY, scale: imageScale }}
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.22, ease: EDITORIAL_EASE }}
        >
          <div className="hero-portrait-frame">
            <div className="hero-portrait-glow" aria-hidden="true" />
            <img
              src="/profile_photo/imagenlacci.png"
              alt="Ramiro Lacci - Full Stack & Frontend Developer"
              className="hero-portrait-img"
            />
            <div className="hero-portrait-meta">
              <span>AR · UTC-3</span>
              <span className="hero-portrait-meta-accent">REACT / TS</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.button
        type="button"
        className="hero-scroll-cue"
        style={{ opacity: scrollCueOpacity }}
        onClick={() => scrollTo('#skills', { offset: -84 })}
        aria-label="Scroll to skills"
      >
        <span>SCROLL</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.button>
    </section>
  );
};

export default Hero;

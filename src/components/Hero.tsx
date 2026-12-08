import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, Check, Copy, Download, Mail } from 'lucide-react';
import { GITHUB_REPO, LINKEDIN_PROFILE, WHATSAPP_LINK, EMAIL } from '../constants';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { Magnetic } from '../motion/Magnetic';
import { EDITORIAL_EASE } from '../motion/presets';

const ROLES_ES = [
  'FRONTEND DEVELOPER',
  'FULL STACK DEVELOPER',
  'DISEÑADOR UI / UX',
  'DESARROLLADOR WEB',
];

const ROLES_EN = [
  'FRONTEND DEVELOPER',
  'FULL STACK DEVELOPER',
  'UI / UX DESIGNER',
  'WEB DEVELOPER',
];

const HERO_SPRING = { stiffness: 110, damping: 28, mass: 0.45 };

const Hero: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { scrollTo } = useSmoothScroll();
  const heroOuterRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 991 : true
  );

  const roles = i18n.language.startsWith('es') ? ROLES_ES : ROLES_EN;

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth > 991);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [roles.length]);

  const { scrollYProgress } = useScroll({
    target: heroOuterRef,
    offset: ['start start', 'end end'],
  });

  const p = useSpring(scrollYProgress, HERO_SPRING);

  // 1. Monumental split typography explodes outward & scales into camera (Mateo Marconi signature)
  const leftWordX = useTransform(p, [0, 0.85], ['0vw', '-110vw']);
  const rightWordX = useTransform(p, [0, 0.85], ['0vw', '110vw']);
  const wordsY = useTransform(p, [0, 0.85], ['0vh', '16vh']);
  const wordsScale = useTransform(p, [0, 0.85], [1, 4.6]);
  const wordsOpacity = useTransform(p, [0, 0.62, 0.82], [1, 0.85, 0]);

  // 2. Central tilted portrait un-rotates, expands clip-path to full viewport & zooms out
  const portalRotate = useTransform(p, [0, 0.82], [22, 0]);
  const portalClip = useTransform(p, (v) => {
    const tNorm = Math.min(1, Math.max(0, v / 0.82));
    const x1 = (38 * (1 - tNorm)).toFixed(2);
    const x2 = (62 + 38 * tNorm).toFixed(2);
    const y1 = (18 * (1 - tNorm)).toFixed(2);
    const y2 = (82 + 18 * tNorm).toFixed(2);
    return `polygon(${x1}% ${y1}%, ${x2}% ${y1}%, ${x2}% ${y2}%, ${x1}% ${y2}%)`;
  });
  const portalImgScale = useTransform(p, [0, 0.82], [1.85, 1.02]);
  const portalImgFilter = useTransform(p, (v) => {
    const tColor = Math.min(1, Math.max(0, v / 0.68));
    const gray = (100 * (1 - tColor)).toFixed(1);
    const contrast = (1.12 - 0.10 * tColor).toFixed(2);
    const brightness = (0.84 + 0.14 * tColor).toFixed(2);
    return `grayscale(${gray}%) contrast(${contrast}) brightness(${brightness})`;
  });

  // 3. Portrait dissolves directly into the live 3D canvas so the floating logos assemble in full view
  const portalOpacity = useTransform(p, [0, 0.72, 0.98], [1, 1, 0]);

  // 4. Bottom editorial bar fades cleanly while the portrait opens full-bleed
  const bottomBarOpacity = useTransform(p, [0, 0.25, 0.48], [1, 0.45, 0]);
  const bottomBarY = useTransform(p, [0, 0.48], [0, 32]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // Mobile: clean, immediate editorial layout without 250vh scroll-pinning
  if (!isDesktop) {
    return (
      <section className="hero-mobile" id="home">
        <div className="section-container hero-mobile-inner">
          <div className="hero-mobile-meta">
            <span>{t('greeting')}</span>
            <span className="hero-meta-accent">ARGENTINA / AR</span>
          </div>

          <h1 className="hero-mobile-title">
            RAMIRO
            <br />
            LACCI<span className="hero-dot">.</span>
          </h1>

          <div className="hero-mobile-portrait">
            <img
              src="/profile_photo/imagenlacci.png"
              alt="Ramiro Lacci - Full Stack & Frontend Developer"
            />
          </div>

          <div className="hero-role-row">
            <span className="hero-role-mask">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${i18n.language}-${roleIndex}`}
                  className="hero-role-word"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-110%', opacity: 0 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="hero-bio" id="about-me">
            {t('about_me')}
          </p>

          <div className="hero-actions">
            <a href={`mailto:${EMAIL}`} className="btn-editorial btn-editorial--primary">
              <Mail size={16} />
              <span>{t('hire_btn')}</span>
            </a>
            <a
              href="/cv_pdf/cv ramiro lacci.pdf"
              download="Cv Ramiro Lacci"
              className="btn-editorial btn-editorial--secondary"
            >
              <Download size={16} />
              <span>{t('download_cv_btn')}</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero-pinned-section" id="home">
      <div ref={heroOuterRef} className="hero-pinned-outer">
        <div className="hero-sticky-stage">
          {/* Expanding Tilted Portrait Portal */}
          <motion.div
            className="hero-portal-wrap"
            style={{
              rotate: portalRotate,
              clipPath: portalClip,
              opacity: portalOpacity,
            }}
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.0, delay: 0.15, ease: EDITORIAL_EASE }}
          >
            <motion.img
              src="/profile_photo/imagenlacci.png"
              alt="Ramiro Lacci - Full Stack & Frontend Developer"
              className="hero-portal-img"
              style={{ scale: portalImgScale, filter: portalImgFilter }}
            />
            <div className="hero-portal-tint" aria-hidden="true" />
          </motion.div>

          {/* Monumental Split Display Title overlapping the tilted portrait */}
          <motion.div
            className="hero-split-copy"
            style={{ y: wordsY, opacity: wordsOpacity }}
          >
            <motion.h1
              className="hero-split-word hero-split-word--left"
              style={{ x: leftWordX, scale: wordsScale }}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE }}
            >
              RAMIRO
            </motion.h1>

            <motion.h1
              className="hero-split-word hero-split-word--right"
              style={{ x: rightWordX, scale: wordsScale }}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.16, ease: EDITORIAL_EASE }}
            >
              LACCI<span className="hero-dot">.</span>
            </motion.h1>
          </motion.div>

          {/* Editorial Bottom Bar (Role + Actions + Socials + Scroll Cue) */}
          <motion.div
            className="hero-bottom-bar"
            style={{ opacity: bottomBarOpacity, y: bottomBarY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: EDITORIAL_EASE }}
          >
            <div className="hero-bottom-left">
              <div className="hero-bottom-role">
                <span className="hero-role-mask">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${i18n.language}-${roleIndex}`}
                      className="hero-role-word"
                      initial={{ y: '110%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-110%', opacity: 0 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
              <p className="hero-bottom-sub" id="about-me">
                REACT · TYPESCRIPT · NODE.JS · ARGENTINA
              </p>
            </div>

            <div className="hero-bottom-actions">
              <Magnetic>
                <a href={`mailto:${EMAIL}`} className="btn-editorial btn-editorial--primary btn-editorial--sm">
                  <Mail size={14} />
                  <span>{t('hire_btn')}</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/cv_pdf/cv ramiro lacci.pdf"
                  download="Cv Ramiro Lacci"
                  className="btn-editorial btn-editorial--secondary btn-editorial--sm"
                >
                  <Download size={14} />
                  <span>{t('download_cv_btn')}</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-editorial btn-editorial--ghost btn-editorial--sm"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? t('email_copied') : t('copy_email_btn')}</span>
                </button>
              </Magnetic>
            </div>

            <div className="hero-bottom-right">
              <div className="hero-socials">
                <Magnetic strength={0.32}>
                  <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-pill">
                    <i className="bx bxl-linkedin" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.32}>
                  <a href={GITHUB_REPO} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-pill">
                    <i className="bx bxl-github" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.32}>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-pill">
                    <i className="bx bxl-whatsapp" />
                  </a>
                </Magnetic>
              </div>

              <button
                type="button"
                className="hero-scroll-btn"
                onClick={() => scrollTo('#skills', { offset: -84 })}
                aria-label="Scroll down"
              >
                <span>SCROLL</span>
                <ArrowDown size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

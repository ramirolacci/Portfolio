import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { FileText, Mail } from 'lucide-react';
import { GITHUB_REPO, LINKEDIN_PROFILE, WHATSAPP_LINK, EMAIL } from '../constants';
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
  const heroOuterRef = useRef<HTMLDivElement>(null);
  const mobileOuterRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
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

  // Desktop scroll progress (untouched for Monitor & Notebook)
  const { scrollYProgress } = useScroll({
    target: heroOuterRef,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(scrollYProgress, HERO_SPRING);

  // Mobile pinned portal scroll progress (190svh snappy touch-friendly choreography)
  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileOuterRef,
    offset: ['start start', 'end end'],
  });
  const mp = useSpring(mobileScrollProgress, HERO_SPRING);

  // ── Desktop Transforms (100% untouched) ──
  const leftWordX = useTransform(p, [0, 0.85], ['0vw', '-110vw']);
  const rightWordX = useTransform(p, [0, 0.85], ['0vw', '110vw']);
  const wordsY = useTransform(p, [0, 0.85], ['0vh', '16vh']);
  const wordsScale = useTransform(p, [0, 0.85], [1, 4.6]);
  const wordsOpacity = useTransform(p, [0, 0.62, 0.82], [1, 0.85, 0]);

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
    const contrast = (1.12 - 0.1 * tColor).toFixed(2);
    const brightness = (0.84 + 0.14 * tColor).toFixed(2);
    return `grayscale(${gray}%) contrast(${contrast}) brightness(${brightness})`;
  });
  const portalOpacity = useTransform(p, [0, 0.72, 0.98], [1, 1, 0]);
  const bottomBarOpacity = useTransform(p, [0, 0.25, 0.48], [1, 0.45, 0]);
  const bottomBarY = useTransform(p, [0, 0.48], [0, 32]);

  // ── Mobile Transforms (matching editorial magic, tuned for vertical portrait screens) ──
  const mTopWordX = useTransform(mp, [0, 0.8], ['0vw', '-85vw']);
  const mBotWordX = useTransform(mp, [0, 0.8], ['0vw', '85vw']);
  const mWordsScale = useTransform(mp, [0, 0.8], [1, 2.6]);
  const mWordsOpacity = useTransform(mp, [0, 0.55, 0.78], [1, 0.8, 0]);

  const mPortalRotate = useTransform(mp, [0, 0.78], [14, 0]);
  const mPortalClip = useTransform(mp, (v) => {
    const tNorm = Math.min(1, Math.max(0, v / 0.78));
    const x1 = (16 * (1 - tNorm)).toFixed(2);
    const x2 = (84 + 16 * tNorm).toFixed(2);
    const y1 = (18 * (1 - tNorm)).toFixed(2);
    const y2 = (76 + 24 * tNorm).toFixed(2);
    return `polygon(${x1}% ${y1}%, ${x2}% ${y1}%, ${x2}% ${y2}%, ${x1}% ${y2}%)`;
  });
  const mPortalImgScale = useTransform(mp, [0, 0.78], [1.55, 1.02]);
  const mPortalImgFilter = useTransform(mp, (v) => {
    const tColor = Math.min(1, Math.max(0, v / 0.65));
    const gray = (100 * (1 - tColor)).toFixed(1);
    const contrast = (1.12 - 0.1 * tColor).toFixed(2);
    const brightness = (0.84 + 0.14 * tColor).toFixed(2);
    return `grayscale(${gray}%) contrast(${contrast}) brightness(${brightness})`;
  });
  const mPortalOpacity = useTransform(mp, [0, 0.72, 0.98], [1, 1, 0]);
  const mBottomOpacity = useTransform(mp, [0, 0.28, 0.52], [1, 0.4, 0]);
  const mBottomY = useTransform(mp, [0, 0.52], [0, 24]);

  // Mobile: Pinned Editorial Portal Hero (same magic as desktop, tuned for touch screens)
  if (!isDesktop) {
    return (
      <section className="hero-mobile-pinned" id="home">
        <div ref={mobileOuterRef} className="hero-mobile-outer">
          <div className="hero-mobile-sticky">
            {/* Tilted B&W -> Color Expanding Portrait Portal */}
            <motion.div
              className="hero-portal-wrap"
              style={{
                rotate: mPortalRotate,
                clipPath: mPortalClip,
                opacity: mPortalOpacity,
              }}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.95, delay: 0.12, ease: EDITORIAL_EASE }}
            >
              <motion.img
                src="/profile_photo/imagenlacci.png"
                alt="Ramiro Lacci - Full Stack & Frontend Developer"
                className="hero-portal-img"
                style={{ scale: mPortalImgScale, filter: mPortalImgFilter }}
              />
              <div className="hero-portal-tint" aria-hidden="true" />
            </motion.div>

            {/* Stacked Monumental Split Typography parting in opposite directions */}
            <motion.div
              className="hero-mobile-split"
              style={{ opacity: mWordsOpacity }}
            >
              <motion.h1
                className="hero-mobile-word hero-mobile-word--top"
                style={{ x: mTopWordX, scale: mWordsScale }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
              >
                RAMIRO
              </motion.h1>
              <motion.h1
                className="hero-mobile-word hero-mobile-word--bottom"
                style={{ x: mBotWordX, scale: mWordsScale }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
              >
                LACCI<span className="hero-dot">.</span>
              </motion.h1>
            </motion.div>

            {/* Editorial Bottom Bar */}
            <motion.div
              className="hero-mobile-bottom"
              style={{ opacity: mBottomOpacity, y: mBottomY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EDITORIAL_EASE }}
            >
              <div className="hero-mobile-role-wrap">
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
                <p className="hero-bottom-sub" id="about-me">
                  REACT · TYPESCRIPT · NODE.JS
                </p>
              </div>

              <div className="hero-mobile-controls">
                <div className="hero-mobile-ctas">
                  <a href={`mailto:${EMAIL}`} className="btn-editorial btn-editorial--primary btn-editorial--sm">
                    <Mail size={14} />
                    <span>{t('hire_btn')}</span>
                  </a>
                  <a
                    href="/cv_pdf/CV-Ramiro-Lacci.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial btn-editorial--secondary btn-editorial--sm"
                  >
                    <FileText size={14} />
                    <span>{t('download_cv_btn')}</span>
                  </a>
                </div>

                <div className="hero-socials">
                  <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-pill">
                    <i className="bx bxl-linkedin" />
                  </a>
                  <a href={GITHUB_REPO} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-pill">
                    <i className="bx bxl-github" />
                  </a>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-pill">
                    <i className="bx bxl-whatsapp" />
                  </a>
                </div>
              </div>
            </motion.div>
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

          {/* Editorial Bottom Bar (Role + Actions + Socials) */}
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
                  href="/cv_pdf/CV-Ramiro-Lacci.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial btn-editorial--secondary btn-editorial--sm"
                >
                  <FileText size={14} />
                  <span>{t('download_cv_btn')}</span>
                </a>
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

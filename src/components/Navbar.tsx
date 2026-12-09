import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { EDITORIAL_EASE, SNAPPY_SPRING } from '../motion/presets';
import { GITHUB_REPO, LINKEDIN_PROFILE, WHATSAPP_LINK } from '../constants';

const SECTIONS = ['home', 'skills', 'services', 'projects', 'contact'] as const;

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { scrollTo, stop, start } = useSmoothScroll();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 56);
  });

  const navItems = [
    { id: 'home', label: t('home_heading') },
    { id: 'skills', label: t('skills_heading') },
    { id: 'services', label: t('services_heading') },
    { id: 'projects', label: t('projects_heading') },
    { id: 'contact', label: t('contact_heading') },
  ];

  const currentLang = i18n.language.startsWith('es') ? 'es' : 'en';

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        setActiveSection('contact');
        return;
      }

      const viewportMid = window.innerHeight * 0.35;
      let current = 'home';

      for (const sectionId of SECTIONS) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid && rect.bottom >= viewportMid * 0.4) {
          current = sectionId;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pause Lenis while mobile drawer is open (without body overflow:hidden so sticky never jumps)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      stop();
      window.addEventListener('keydown', onKeyDown);
    }

    return () => {
      start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen, stop, start]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    setActiveSection(id);

    // Resume Lenis immediately before calling scrollTo so mobile drawer links always navigate
    start();
    requestAnimationFrame(() => {
      if (id === 'home') {
        scrollTo(0);
        return;
      }
      scrollTo(`#${id}`, { offset: -84 });
    });
  };

  return (
    <motion.header
      className={`header ${isScrolled ? 'header--scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
    >
      <div className="header-inner">
        <a
          href="#home"
          className="logo"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <img src="/logo/logo_dev.png" alt="Logo" className="navbar-logo" />
          <span className="logo-text">
            Ramiro <span className="logo-accent">Lacci</span>
          </span>
        </a>

        {/* Desktop Pill Nav */}
        <nav className="navbar-desktop" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-pill"
                    transition={SNAPPY_SPRING}
                  />
                )}
                <span className="nav-link-label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          {/* Minimal Editorial Language Switcher */}
          <div className="lang-switcher" role="group" aria-label="Language switcher">
            {(['en', 'es'] as const).map((lng) => {
              const active = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  className={`lang-btn ${active ? 'lang-btn--active' : ''}`}
                  onClick={() => changeLanguage(lng)}
                  aria-label={lng === 'en' ? 'Switch to English' : 'Cambiar a Español'}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-active-bg"
                      className="lang-active-bg"
                      transition={SNAPPY_SPRING}
                    />
                  )}
                  <span className="lang-btn-label">{lng.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="menu-toggle-btn"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Right-Side Editorial Slide-In Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
              aria-label="Mobile navigation"
            >
              <div className="mobile-drawer-header">
                <span className="mobile-drawer-label">NAVIGATION</span>
                <button
                  type="button"
                  className="mobile-drawer-close"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="mobile-drawer-nav">
                {navItems.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`mobile-nav-link ${activeSection === item.id ? 'mobile-nav-link--active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.35, ease: EDITORIAL_EASE }}
                  >
                    <span className="mobile-nav-index">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-drawer-footer">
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
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

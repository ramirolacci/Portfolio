import React from 'react';
import { MotionConfig } from 'motion/react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { SmoothScroll, useSmoothScroll } from './motion/SmoothScroll';
import { AmbientBackground } from './motion/AmbientBackground';
import { ScrollProgress } from './motion/ScrollProgress';
import { SectionTransition } from './motion/SectionTransition';
import { Reveal } from './motion/Reveal';
import { LINKEDIN_PROFILE, GITHUB_REPO, WHATSAPP_LINK } from './constants';
import './index.css';
import './i18n';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { scrollTo } = useSmoothScroll();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    if (target === '#home') {
      scrollTo(0);
    } else {
      scrollTo(target, { offset: -84 });
    }
  };

  return (
    <footer className="footer">
      <Reveal className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/logo/logo_dev.png" alt="Logo" className="navbar-logo" />
            <span>
              Ramiro <span className="logo-accent">Lacci</span>
            </span>
          </div>

          <ul className="footer-links">
            <li>
              <a href="#home" onClick={(e) => handleLink(e, '#home')}>
                {t('about_me_link')}
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleLink(e, '#services')}>
                {t('services_link_footer')}
              </a>
            </li>
            <li>
              <a href="#projects" onClick={(e) => handleLink(e, '#projects')}>
                {t('projects_link_footer')}
              </a>
            </li>
          </ul>

          <div className="footer-socials">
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

        <div className="footer-bottom">
          <p className="copyright">
            <span>{t('footer_heading')}</span>
            <span className="copyright-name">Ramiro Lacci</span>
            <span>{t('footer2_heading')}</span>
          </p>
        </div>
      </Reveal>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="portfolio">
          <ScrollProgress />
          <AmbientBackground />
          <Navbar />
          <main>
            <Hero />
            <SectionTransition>
              <Skills />
            </SectionTransition>
            <SectionTransition>
              <Services />
            </SectionTransition>
            <Projects />
            <SectionTransition>
              <Contact />
            </SectionTransition>
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
};

export default App;

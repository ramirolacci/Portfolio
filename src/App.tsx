import React from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { SmoothScroll } from './motion/SmoothScroll';
import { AmbientBackground } from './motion/AmbientBackground';
import { ScrollProgress } from './motion/ScrollProgress';
import { SectionTransition } from './motion/SectionTransition';
import { Magnetic } from './motion/Magnetic';
import { Reveal } from './motion/Reveal';
import { LINKEDIN_PROFILE, GITHUB_REPO, WHATSAPP_LINK } from './constants';
import './index.css';
import './i18n';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Reveal className="footer-inner">
        <div className="footer-bar">
          <div className="footer-left">
            <img src="/logo/logo_dev.png" alt="Logo" className="navbar-logo" />
            <p className="copyright">
              © {year} <span className="copyright-name">RAMIRO LACCI</span> · ARGENTINA
            </p>
          </div>

          <div className="footer-socials">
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

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';
import TechIcon, { getTechDetails } from './TechIcon';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { EDITORIAL_EASE, SMOOTH_SCROLL_SPRING, SNAPPY_SPRING } from '../motion/presets';

type FilterType = 'featured' | 'all' | 'frontend' | 'fullstack' | 'interactive';

const FILTER_CATEGORIES: { id: FilterType; labelKey: string }[] = [
  { id: 'featured', labelKey: 'filter_featured' },
  { id: 'all', labelKey: 'filter_all' },
  { id: 'frontend', labelKey: 'filter_frontend' },
  { id: 'fullstack', labelKey: 'filter_fullstack' },
  { id: 'interactive', labelKey: 'filter_interactive' },
];

interface KineticCardProps {
  project: Project;
  index: number;
  total: number;
  isDesktop: boolean;
  arcAmplitude: number;
  progress: MotionValue<number>;
  skewX: MotionValue<number>;
  onSelect: (project: Project) => void;
}

const ProjectKineticCard: React.FC<KineticCardProps> = ({
  project,
  index,
  total,
  arcAmplitude,
  progress,
  skewX,
  onSelect,
}) => {
  const { t } = useTranslation();

  // Mateo Marconi-inspired subtle kinetic arc & tilt scaled to viewport
  const centerPoint = total > 1 ? index / (total - 1) : 0.5;
  const tiltDir = index % 2 === 0 ? 1 : -1;

  const cardY = useTransform(progress, (v) => {
    const dist = v - centerPoint;
    return Math.sin(dist * Math.PI * 1.4) * arcAmplitude * tiltDir;
  });

  const cardRotate = useTransform(progress, (v) => {
    const dist = Math.max(-1, Math.min(1, (v - centerPoint) * 1.6));
    const maxAngle = arcAmplitude <= 12 ? 1.8 : arcAmplitude <= 16 ? 2.2 : 3.4;
    return dist * maxAngle * tiltDir;
  });

  // Internal image horizontal parallax inside each card frame
  const imgX = useTransform(progress, [0, 1], ['-6%', '6%']);

  return (
    <motion.article
      className="project-card"
      style={{ y: cardY, rotate: cardRotate, skewX }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25), ease: EDITORIAL_EASE }}
    >
      <div
        className="project-card-media"
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`${t('view_case_study')}: ${project.title}`}
      >
        <motion.img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="project-card-img"
          style={{ x: imgX, scale: 1.14 }}
        />
        <div className="project-card-media-overlay">
          <span className="project-card-view-pill">
            {t('view_case_study')} <ArrowUpRight size={15} />
          </span>
        </div>
        <span className="project-card-index">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        {project.featured && (
          <span className="project-featured-badge">
            <Sparkles size={11} /> {t('filter_featured')}
          </span>
        )}
      </div>

      <div className="project-card-body">
        <div className="project-card-title-row">
          <h3 className="project-card-title" onClick={() => onSelect(project)}>
            {project.title}
          </h3>
          <button
            type="button"
            className="project-card-detail-btn"
            onClick={() => onSelect(project)}
            aria-label={`${t('view_case_study')} ${project.title}`}
          >
            <ArrowUpRight size={17} />
          </button>
        </div>

        <p className="project-card-desc">{t(project.translationKey)}</p>

        <div className="project-card-techs">
          {project.technologies?.map((tech, i) => (
            <TechIcon key={i} tech={tech} />
          ))}
        </div>

        <div className="project-card-actions">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial btn-editorial--primary btn-editorial--sm"
          >
            <span>Demo</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial btn-editorial--secondary btn-editorial--sm"
          >
            <span>Repo</span>
            <Github size={13} />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const BACKDROP_TITLES: Record<FilterType, { es: string; en: string }> = {
  featured: { es: 'PROYECTOS DESTACADOS', en: 'FEATURED PROJECTS' },
  all: { es: 'TODOS LOS PROYECTOS', en: 'ALL PROJECTS' },
  frontend: { es: 'PROYECTOS FRONTEND', en: 'FRONTEND PROJECTS' },
  fullstack: { es: 'PROYECTOS FULLSTACK', en: 'FULLSTACK PROJECTS' },
  interactive: { es: 'PROYECTOS INTERACTIVOS', en: 'INTERACTIVE PROJECTS' },
};

const Projects: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { scrollTo, stop, start } = useSmoothScroll();

  const [activeFilter, setActiveFilter] = useState<FilterType>('featured');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 991 : true
  );
  const [arcAmplitude, setArcAmplitude] = useState(() => {
    if (typeof window === 'undefined') return 26;
    if (window.innerWidth <= 991) return 10;
    return window.innerHeight <= 860 || window.innerWidth <= 1560 ? 14 : 26;
  });
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [outerHeight, setOuterHeight] = useState<number | undefined>(undefined);

  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter((project) => {
        if (activeFilter === 'all') return true;
        if (activeFilter === 'featured') return Boolean(project.featured);
        return project.category === activeFilter;
      }),
    [activeFilter]
  );

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth > 991;
      setIsDesktop(desktop);
      setArcAmplitude(!desktop ? 10 : window.innerHeight <= 860 || window.innerWidth <= 1560 ? 14 : 26);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(overflow);

      if (!isDesktop) {
        // Snappy, touch-friendly horizontal scroll runway on mobile
        const mobileHeight =
          overflow > 0
            ? Math.max(window.innerHeight * 1.9, window.innerHeight + overflow * 0.72)
            : window.innerHeight * 1.3;
        setOuterHeight(mobileHeight);
        return;
      }

      // Desktop & Notebook runway (100% untouched)
      const computedHeight =
        overflow > 0
          ? Math.max(window.innerHeight * 2.5, window.innerHeight + overflow * 1.05)
          : window.innerHeight * 1.6;
      setOuterHeight(computedHeight);
    };

    measure();
    const rafId = requestAnimationFrame(measure);

    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isDesktop, filteredProjects.length, activeFilter]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, SMOOTH_SCROLL_SPRING);
  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  // Giant Mateo Marconi backdrop headline scrubbing horizontally behind the floating deck
  const backdropX = useTransform(smoothProgress, [0, 1], ['6vw', '-52vw']);

  // Subtle scroll-velocity momentum skew
  const scrollVel = useVelocity(smoothProgress);
  const rawSkew = useTransform(scrollVel, [-1.5, 0, 1.5], [3.5, 0, -3.5]);
  const smoothSkew = useSpring(rawSkew, { stiffness: 180, damping: 28 });

  const handleFilterChange = (newFilter: FilterType) => {
    if (newFilter === activeFilter) return;
    setActiveFilter(newFilter);
    if (outerRef.current) {
      const rect = outerRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        scrollTo('#projects', { offset: 0, duration: 0.6 });
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    if (selectedProject) {
      // Pause Lenis without setting body overflow:hidden (which breaks position:sticky behind the modal)
      stop();
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, stop, start]);

  return (
    <section className="projects-section" id="projects">
      <div
        ref={outerRef}
        className="projects-scroll-outer projects-scroll-outer--sticky"
        style={outerHeight ? { height: `${outerHeight}px` } : undefined}
      >
        <div className="projects-sticky-stage">
          {/* Colossal Mateo Marconi Horizontal Backdrop Typography (Desktop + Mobile kinetic watermark) */}
          <motion.div
            className="projects-giant-backdrop"
            style={{ x: backdropX }}
            aria-hidden="true"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={`${activeFilter}-${i18n.language}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                style={{ display: 'inline-block' }}
              >
                <span>
                  {i18n.language.startsWith('es')
                    ? BACKDROP_TITLES[activeFilter].es
                    : BACKDROP_TITLES[activeFilter].en}
                </span>
                <span className="projects-giant-outline"> · SELECTED WORK</span>
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <div className="section-container projects-header-wrap">
            <div className="projects-header-top">
              <div>
                <span className="section-index">
                  04 / SELECTED WORK · {String(filteredProjects.length).padStart(2, '0')}
                </span>
                <h2 className="section-title projects-title-compact">{t('proyect_heading')}</h2>
              </div>

              <div className="project-filters" role="tablist" aria-label="Project categories">
                {FILTER_CATEGORIES.map((category) => {
                  const isActive = activeFilter === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                      onClick={() => handleFilterChange(category.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-filter-pill"
                          className="filter-pill-bg"
                          transition={SNAPPY_SPRING}
                        />
                      )}
                      <span className="filter-pill-label">
                        {t(category.labelKey)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="projects-progress-row" aria-hidden="true">
              <div className="projects-progress-rail">
                <motion.div
                  className="projects-progress-fill"
                  style={{ scaleX: smoothProgress }}
                />
              </div>
            </div>
          </div>

          <div ref={viewportRef} className="projects-track-viewport">
            <motion.div
              ref={trackRef}
              className="projects-track"
              style={{ x: trackX }}
            >
              {filteredProjects.map((project, index) => (
                <ProjectKineticCard
                  key={project.id}
                  project={project}
                  index={index}
                  total={filteredProjects.length}
                  isDesktop={isDesktop}
                  arcAmplitude={arcAmplitude}
                  progress={smoothProgress}
                  skewX={smoothSkew}
                  onSelect={setSelectedProject}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Case Study Modal rendered via Portal above Navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                key="project-modal-backdrop"
                className="project-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                onClick={() => setSelectedProject(null)}
              >
                <motion.div
                  key={selectedProject.id}
                  className="project-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-project-title"
                  initial={{ opacity: 0, scale: 0.92, y: 26 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 18 }}
                  transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setSelectedProject(null)}
                    aria-label={t('close_modal')}
                  >
                    <X size={20} />
                  </button>

                  <div className="modal-header">
                    <img src={selectedProject.image} alt={selectedProject.title} />
                  </div>

                  <div className="modal-body">
                    <div className="modal-content-top">
                      <span className="section-index">{t('case_study_title')}</span>
                      <h3 id="modal-project-title">{selectedProject.title}</h3>
                      <p className="modal-desc">{t(selectedProject.translationKey)}</p>

                      {selectedProject.roleKey && (
                        <div className="modal-meta-item">
                          <strong>{t('project_role_label')}</strong>
                          <p>{t(selectedProject.roleKey)}</p>
                        </div>
                      )}

                      <div className="modal-meta-item">
                        <strong>{t('project_tech_label')}</strong>
                        <div className="modal-tech-list">
                          {selectedProject.technologies.map((tech, i) => {
                            const details = getTechDetails(tech);
                            return (
                              <span key={i} className="modal-tech-chip">
                                <TechIcon tech={tech} className="" showTooltip={false} />
                                <span>{details.name}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {selectedProject.highlightsKey && (
                        <div className="modal-meta-item">
                          <strong>{t('project_highlights_label')}</strong>
                          <p className="highlights-text">{t(selectedProject.highlightsKey)}</p>
                        </div>
                      )}
                    </div>

                    <div className="modal-actions">
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-editorial btn-editorial--primary btn-editorial--sm"
                      >
                        <span>Demo</span>
                        <ExternalLink size={14} />
                      </a>
                      <a
                        href={selectedProject.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-editorial btn-editorial--secondary btn-editorial--sm"
                      >
                        <span>GitHub</span>
                        <Github size={14} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Projects;

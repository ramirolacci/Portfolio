import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Boxes, Code2, Layers, ShieldCheck } from 'lucide-react';
import CodeEditorSimulator from './CodeEditorSimulator';
import { EDITORIAL_EASE, SNAPPY_SPRING, VIEWPORT_ONCE, staggerContainerVariants, staggerItemVariants } from '../motion/presets';
import { Reveal } from '../motion/Reveal';

const SERVICES_LIST = [
  {
    id: 'fullstack',
    index: '01',
    titleKey: 'ui_design_subheading',
    descKey: 'ui_design_description',
    icon: Code2,
  },
  {
    id: 'uxui',
    index: '02',
    titleKey: 'front_develop_subheading',
    descKey: 'front_develop_description',
    icon: Layers,
  },
  {
    id: '3d',
    index: '03',
    titleKey: 'back_develop_subheading',
    descKey: 'back_develop_description',
    icon: Boxes,
  },
  {
    id: 'qa',
    index: '04',
    titleKey: 'testing_subheading',
    descKey: 'testing_description',
    icon: ShieldCheck,
  },
] as const;

const Services: React.FC = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Gently cycle through services unless user interacts
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES_LIST.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <section
      className="editorial-section services-section"
      id="services"
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="section-container">
        <Reveal className="section-header">
          <span className="section-index">03 / CAPABILITIES</span>
          <h2 className="section-title">{t('service_heading')}</h2>
        </Reveal>

        <div className="services-bento">
          <motion.div
            className="services-cards"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            {SERVICES_LIST.map((service, idx) => {
              const Icon = service.icon;
              const isActive = activeIndex === idx;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  className={`service-bento-card ${isActive ? 'service-bento-card--active' : ''}`}
                  variants={staggerItemVariants}
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => handleSelect(idx)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-indicator"
                      className="service-active-indicator"
                      transition={SNAPPY_SPRING}
                    />
                  )}
                  <div className="service-card-top">
                    <span className="service-card-index">{service.index}</span>
                    <Icon size={20} className="service-card-icon" />
                  </div>
                  <h3 className="service-card-title">{t(service.titleKey)}</h3>
                  <p className="service-card-desc">{t(service.descKey)}</p>
                </motion.button>
              );
            })}
          </motion.div>

          <Reveal className="services-editor-col" delay={0.12}>
            <CodeEditorSimulator activeIndex={activeIndex} />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Services;

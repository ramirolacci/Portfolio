import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { EDITORIAL_EASE, SNAPPY_SPRING, VIEWPORT_ONCE, staggerContainerVariants, staggerItemVariants } from '../motion/presets';
import { Reveal } from '../motion/Reveal';

const BENTO_SPANS = [
  'bento-card--span-7', // Languages (7 items)
  'bento-card--span-5', // Frameworks (6 items)
  'bento-card--span-4', // Databases (3 items)
  'bento-card--span-4', // IDE (4 items)
  'bento-card--span-4', // Hostings (3 items)
  'bento-card--span-12', // Other Tools (5 items)
];

const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
};

const Skills: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="editorial-section skills-section" id="skills">
      <div className="section-container">
        <Reveal className="section-header">
          <span className="section-index">02 / STACK</span>
          <h2 className="section-title">{t('skills_heading')}</h2>
        </Reveal>

        <motion.div
          className="bento-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {SKILLS.map((category, idx) => (
            <motion.article
              key={category.category}
              className={`bento-card ${BENTO_SPANS[idx] ?? 'bento-card--span-6'}`}
              variants={staggerItemVariants}
              onMouseMove={handleCardMouseMove}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            >
              <div className="bento-card-spotlight" aria-hidden="true" />

              <div className="bento-card-header">
                <div className="bento-card-icon">
                  <i className={`bx ${category.icon}`} />
                </div>
                <div className="bento-card-meta">
                  <span className="bento-card-index">{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="bento-card-title">{t(category.translationKey || category.category)}</h3>
                </div>
              </div>

              <div className="bento-chips">
                {category.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className={`editorial-chip badge--${skill.badge}`}
                    whileHover={{ y: -2, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SNAPPY_SPRING}
                  >
                    <i className={`bx ${skill.icon}`} />
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

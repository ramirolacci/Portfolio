import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { VIEWPORT_ONCE, staggerContainerVariants, staggerItemVariants } from '../motion/presets';
import { Reveal } from '../motion/Reveal';

const ROW_1_ITEMS = [...SKILLS[0].items, ...SKILLS[1].items];
const ROW_2_ITEMS = [
  ...SKILLS[2].items,
  ...SKILLS[3].items,
  ...SKILLS[4].items,
  ...SKILLS[5].items,
];

const Skills: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="editorial-section skills-section" id="skills">
      <div className="section-container">
        <Reveal className="skills-editorial-header">
          <div>
            <span className="section-index">02 / STACK &amp; TOOLS</span>
            <h2 className="section-title">{t('skills_heading')}</h2>
          </div>
          <p className="skills-editorial-lead">
            LANGUAGES · FRAMEWORKS · DATABASES · INFRASTRUCTURE
          </p>
        </Reveal>
      </div>

      {/* Continuous Dual Opposing Architectural Marquee (never pauses on hover) */}
      <div className="skills-marquee-wrap" aria-label="Technology stack marquee">
        <div className="marquee-row">
          <div className="marquee-track marquee-track--left">
            {[...ROW_1_ITEMS, ...ROW_1_ITEMS].map((skill, idx) => (
              <div key={`r1-${skill.name}-${idx}`} className="marquee-card">
                <i className={`bx ${skill.icon} marquee-card-icon`} aria-hidden="true" />
                <span className="marquee-card-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-row">
          <div className="marquee-track marquee-track--right">
            {[...ROW_2_ITEMS, ...ROW_2_ITEMS].map((skill, idx) => (
              <div key={`r2-${skill.name}-${idx}`} className="marquee-card">
                <i className={`bx ${skill.icon} marquee-card-icon`} aria-hidden="true" />
                <span className="marquee-card-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Architectural Icon Matrix by Category */}
      <div className="section-container">
        <motion.div
          className="skills-matrix"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {SKILLS.map((category, idx) => (
            <motion.div
              key={category.category}
              className="skills-matrix-cell"
              variants={staggerItemVariants}
            >
              <div className="skills-matrix-head">
                <span className="skills-matrix-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="skills-matrix-title">
                  {t(category.translationKey || category.category)}
                </h3>
              </div>
              <div className="skills-matrix-icons">
                {category.items.map((item) => (
                  <span
                    key={item.name}
                    className="skills-matrix-icon-item"
                    title={item.name}
                    aria-label={item.name}
                  >
                    <i className={`bx ${item.icon}`} />
                    <span className="skills-matrix-tooltip">{item.name}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HeroCodeBackdropProps {
  targetRef: React.RefObject<HTMLElement | null>;
}

const CODE_LINES = [
  'const portfolio = createExperience({ engine: "motion/react", scroll: "lenis" });',
  'interface Architecture { aesthetics: "editorial-dark"; fps: 60; responsive: true; }',
  'export async function deploySolution(stack: ["React", "TypeScript", "Node.js"]) {',
  '  return await build({ palette: ["#232529", "#C5C9CE", "#00E1F0"], precision: 1.0 });',
  '}',
  '// 01. Craft · Performance · Interactive Systems',
  'const craft = useTransform(scrollYProgress, [0, 1], ["concept", "production"]);',
];

export const HeroCodeBackdrop: React.FC<HeroCodeBackdropProps> = ({ targetRef }) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  });

  // Visible only in the Hero; fades and lifts cleanly as the user scrolls down
  const opacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 0.35, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <motion.div
      className="hero-code-backdrop"
      style={{ opacity, y, scale }}
      aria-hidden="true"
    >
      <div className="hero-code-grid" />
      <div className="hero-code-snippets">
        {CODE_LINES.map((line, index) => (
          <div
            key={index}
            className="hero-code-line"
            style={{
              paddingLeft: `${(index % 3) * 2.5}rem`,
              opacity: 0.22 - (index % 3) * 0.04,
            }}
          >
            <span className="hero-code-lineno">{String(index + 1).padStart(2, '0')}</span>
            <code>{line}</code>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

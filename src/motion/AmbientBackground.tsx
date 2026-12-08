import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { SMOOTH_SCROLL_SPRING } from './presets';

export const AmbientBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, SMOOTH_SCROLL_SPRING);

  // Primary Will-Melton-inspired luminous sphere orbiting smoothly across sections
  const orb1X = useTransform(smoothProgress, [0, 0.25, 0.55, 0.8, 1], ['22vw', '-18vw', '28vw', '-12vw', '8vw']);
  const orb1Y = useTransform(smoothProgress, [0, 0.25, 0.55, 0.8, 1], ['-8vh', '16vh', '4vh', '22vh', '-4vh']);
  const orb1Scale = useTransform(smoothProgress, [0, 0.35, 0.7, 1], [1, 1.24, 0.92, 1.15]);
  const orb1Rotate = useTransform(smoothProgress, [0, 1], [0, 160]);

  // Secondary moonlight silver sphere counter-drifting for depth
  const orb2X = useTransform(smoothProgress, [0, 0.3, 0.65, 1], ['-24vw', '20vw', '-16vw', '14vw']);
  const orb2Y = useTransform(smoothProgress, [0, 0.3, 0.65, 1], ['26vh', '-12vh', '20vh', '-10vh']);
  const orb2Scale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.18, 0.88]);

  // Subtle ambient core pulse ring
  const ringScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.25, 1.0]);
  const ringOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.35, 0.55, 0.45, 0.3]);

  return (
    <div className="ambient-bg" aria-hidden="true">
      {/* Primary Electric Aqua + Moonlight Sphere */}
      <motion.div
        className="ambient-orb ambient-orb--primary"
        style={{
          x: orb1X,
          y: orb1Y,
          scale: orb1Scale,
          rotate: orb1Rotate,
        }}
      />

      {/* Secondary Moonlight Silver Depth Sphere */}
      <motion.div
        className="ambient-orb ambient-orb--secondary"
        style={{
          x: orb2X,
          y: orb2Y,
          scale: orb2Scale,
        }}
      />

      {/* Delicate orbital ring */}
      <motion.div
        className="ambient-ring"
        style={{
          scale: ringScale,
          opacity: ringOpacity,
        }}
      />

      {/* Subtle architectural vignette */}
      <div className="ambient-vignette" />

      {/* Editorial film-grain texture */}
      <div className="ambient-grain" />
    </div>
  );
};

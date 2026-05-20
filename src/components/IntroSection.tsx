import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function IntroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const certifications = [
    'GenAI Powered Data Analytics (TATA)',
    'Data Analytics Job Simulation (Deloitte)',
    'Solutions Architecture (AWS)',
    'Git & GitHub Workshop (ACET)',
  ];

  return (
    <section
      id="intro"
      ref={ref}
      className="relative py-40 px-6 overflow-hidden"
      style={{ background: 'black' }}
    >
      <img
          src="/intro-bg.png"
        alt="Intro background"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.5,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, black 0%, transparent 18%, transparent 82%, black 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.28)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <ParticleCanvas />

      <div className="max-w-3xl mx-auto text-center relative z-20">
        <motion.div
          custom={0}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="section-badge"
        >
          About Me
        </motion.div>

        <motion.h2
          custom={1}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="font-serif italic text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6"
          style={{ letterSpacing: '-0.04em', lineHeight: 0.92 }}
        >
          AI & Data Science student <br />
          with hands-on experience
        </motion.h2>

        <motion.p
          custom={2}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-white/72 text-[1.05rem] font-light mb-12"
        >
          Detail-oriented Artificial Intelligence and Data Science student with practical experience in data analysis, machine learning, and cloud architecture design. A proactive team leader and Class Representative who builds full-stack projects and applies Python, SQL, and GenAI to solve complex problems.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-8 md:gap-12"
        >
          {certifications.map((certification) => (
            <span key={certification} className="text-sm tracking-widest uppercase font-light text-white/42">
              {certification}
            </span>
          ))}
        </motion.div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '300px',
          background: 'linear-gradient(to bottom, transparent, black)',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      />
    </section>
  );
}

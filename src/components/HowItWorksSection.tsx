import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const projects = [
    {
      num: '01',
      title: 'Resume-Checker',
      description: 'System to parse, analyze, and score resumes, demonstrating data extraction and analysis.',
      link: 'https://github.com/ameya-jarvis-07/Resume-Checker',
    },
    {
      num: '02',
      title: 'Crime-Analysis-Demo',
      description: 'Analyzing crime datasets to identify patterns and trends using Python and visualization techniques.',
      link: 'https://github.com/ameya-jarvis-07/Crime-Analysis-Demo',
    },
    {
      num: '03',
      title: 'Account-Management',
      description: 'Full-stack CRUD application to manage user accounts, demonstrating database management and UI skills.',
      link: 'https://github.com/ameya-jarvis-07/Account-Management-System',
    },
    {
      num: '04',
      title: 'Hunger-Bridge',
      description: 'Socially-focused project connecting food donors with organizations to reduce food waste.',
      link: 'https://github.com/ameya-jarvis-07/Hunger-Bridge',
    },
    {
      num: '05',
      title: 'Solar-Explorer',
      description: 'Interactive solar system visualization with real-time planetary data and 3D rendering.',
      link: 'https://ameya-jarvis-07.github.io/Solar-Explorer/',
    },
    {
      num: '06',
      title: 'Neuro.Net',
      description: 'Youth-driven program that conducts workshops on Psychology and Artificial Intelligence.',
      link: 'https://neuronet.co.in',
    },
    {
      num: '07',
      title: 'Fundamental-Concepts',
      description: 'Educational resource showcasing fundamental programming concepts and algorithms.',
      link: 'https://ameya-jarvis-07.github.io/Fundamental-Concepts/',
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="relative py-40 md:py-56 px-6 overflow-hidden"
      style={{ background: 'black' }}
    >
      <motion.img
          src="/section3-bg.png"
        alt="How it works background"
        animate={{
          scale: [1.06, 1.12, 1.06],
          x: ['0%', '-2%', '0%'],
          y: ['0%', '-1.5%', '0%'],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          transformOrigin: 'center center',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.75) 10%, rgba(0,0,0,0.4) 20%, transparent 38%, transparent 72%, rgba(0,0,0,0.6) 88%, black 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, black 0%, transparent 18%, transparent 82%, black 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.38)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-2">
        <motion.div
          custom={0}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="section-badge"
        >
          Projects
        </motion.div>

        <motion.h2
          custom={1}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="font-serif italic text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6"
          style={{ letterSpacing: '-0.04em', lineHeight: 0.92 }}
        >
          Featured projects <br />
          across AI and software
        </motion.h2>

        <motion.p
          custom={2}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-white/70 text-[1.05rem] font-light max-w-xl mx-auto mb-16"
        >
          A selection of academic and personal work spanning AI, data analysis, and full-stack development.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.num}
              custom={3 + i}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={fadeUp}
              className="text-left p-6 rounded-2xl"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                backdropFilter: 'blur(40px)',
                border: '1px solid rgba(255,255,255,0.09)',
                boxShadow: '0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              <div className="text-xs font-light text-white/20 tracking-widest mb-3">{project.num}</div>
              <h3 className="text-lg font-medium text-white mb-2">{project.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mt-4"
              >
                View Project
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';
import SwayCanvas from './SwayCanvas';
import AtmosphereCanvas from './AtmosphereCanvas';
import ParticleCanvas from './ParticleCanvas';
import ParticleTitle from './ParticleTitle';
import { ArrowUpRight, Play } from 'lucide-react';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      style={{ height: '100vh', background: 'black', overflow: 'hidden', position: 'relative' }}
    >
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <SwayCanvas />
        </motion.div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, black 0%, rgba(0,0,0,0.2) 28%, transparent 52%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Ambient light orbs */}
        <motion.div
          animate={{ x: [0, 38, -18, 30, 0], y: [0, -22, 14, -10, 0], opacity: [0.75, 1, 0.8, 1, 0.75] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-8%',
            right: '4%',
            width: '560px',
            height: '560px',
            background: 'radial-gradient(circle, rgba(255,215,90,0.42) 0%, rgba(255,150,30,0.14) 50%, transparent 100%)',
            filter: 'blur(60px)',
            mixBlendMode: 'screen',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        <motion.div
          animate={{ x: [0, 70, -40, 50, 0], y: [0, 18, -12, 8, 0], opacity: [0.55, 0.9, 0.6, 0.88, 0.55] }}
          transition={{ duration: 14, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-6%',
            left: '10%',
            width: '750px',
            height: '280px',
            background: 'radial-gradient(circle, rgba(120,200,255,0.22) 0%, transparent 100%)',
            filter: 'blur(55px)',
            mixBlendMode: 'screen',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 82% 82% at 50% 50%, transparent 32%, rgba(0,0,0,0.32) 66%, rgba(0,0,0,0.7) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.32)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 55% 35% at 50% 40%, rgba(0,0,0,0.48) 0%, transparent 75%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      </div>

      <AtmosphereCanvas />
      <ParticleCanvas />

      <motion.div
        style={{
          y,
          opacity,
          position: 'relative',
          zIndex: 10,
          paddingTop: '170px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '960px',
          margin: '0 auto',
          px: 6,
        }}
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
        >
          <span className="bg-white text-black text-xs font-semibold px-2 py-1 rounded-full">Available for Work</span>
          <span className="text-white/75 text-[0.82rem]">Nagpur, India</span>
        </motion.div>

        <div className="mb-8 w-full">
          <ParticleTitle />
        </div>

        <motion.p
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 1.6, duration: 0.7 }}
          className="text-white/65 text-[1rem] font-light max-w-2xl mb-8"
        >
          Building intelligent solutions with Python, machine learning, data analysis, and cloud architecture.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="flex gap-4"
        >
          <a href="#contact" className="liquid-glass-strong rounded-full px-7 py-3 text-white font-medium flex items-center gap-2 hover:shadow-xl transition-all">
            Contact
            <ArrowUpRight size={16} />
          </a>
          <a href="#how-it-works" className="rounded-full px-5 py-3 text-white/60 font-light flex items-center gap-2 hover:text-white transition-colors">
            View Projects
            <Play size={16} />
          </a>
        </motion.div>
      </motion.div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '360px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.85) 75%, black 100%)',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      />
    </section>
  );
}

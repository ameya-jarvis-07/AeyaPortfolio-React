import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Brain, Zap, Database, Sparkles } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const cards = [
    {
      icon: Brain,
      title: 'Machine Learning & Data Analysis',
      description: 'Hands-on experience with data analysis, model development, and insight-driven evaluation.',
    },
    {
      icon: Sparkles,
      title: 'Deep Learning & Neural Networks',
      description: 'Applied deep learning and neural networks for pattern recognition and predictive modeling.',
    },
    {
      icon: Zap,
      title: 'Python & SQL Foundations',
      description: 'Strong foundations in Python programming and SQL for data workflows and application logic.',
    },
    {
      icon: Database,
      title: 'Cloud & GenAI Solutions',
      description: 'Experience with cloud architecture design and GenAI-driven strategies to solve complex problems.',
    },
  ];

  return (
    <section
      id="features"
      ref={ref}
      className="relative py-28 md:py-36 px-6 overflow-hidden"
      style={{ background: 'black' }}
    >
      <img
          src="/features-bg.png"
        alt="Features background"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.6,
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
          background: 'rgba(0,0,0,0.3)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-4xl mx-auto relative z-2">
        <div className="text-center mb-16">
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="section-badge"
          >
            Expertise
          </motion.div>

          <motion.h2
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="font-serif italic text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6"
            style={{ letterSpacing: '-0.04em', lineHeight: 0.92 }}
          >
            Built with intelligence <br />
            and innovation
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={2 + i}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group rounded-3xl p-7 relative overflow-hidden cursor-pointer transition-all"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                  backdropFilter: 'blur(40px)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  boxShadow: '0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 60px rgba(0,0,0,0.5)',
                }}
              >
                {/* Shimmer line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '24px',
                    right: '24px',
                    height: '1px',
                    background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent)',
                  }}
                />

                {/* Card number */}
                <div className="absolute top-6 right-7 text-xs font-light text-white/20 tracking-widest">
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-2xl mb-5 flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03))',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <Icon size={24} className="text-white/75" />
                </div>

                {/* Title */}
                <h3 className="font-medium text-[0.95rem] text-white mb-2.5 tracking-tight">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-[0.85rem] text-white/45 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

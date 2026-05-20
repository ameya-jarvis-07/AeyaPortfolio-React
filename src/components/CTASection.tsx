import { motion } from 'framer-motion';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const SERVICE_ID = 'service_tbdm0d2';
const TEMPLATE_ID = 'template_pch5iiw';
const PUBLIC_KEY = 'CtQwEFyX5Kq-7gqmJ';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (status !== 'success') return;
    const t = setTimeout(() => {
      setStatus('idle');
      setStatusMessage('');
    }, 3000);
    return () => clearTimeout(t);
  }, [status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current || status === 'sending') return;

    setStatus('sending');
    setStatusMessage('');

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus('success');
      setStatusMessage("Thanks! I'll get back to you soon.");
      formRef.current.reset();
    } catch (error) {
      setStatus('error');
      setStatusMessage('Failed to send. Please try again in a moment.');
    }
  };

  const buttonLabel =
    status === 'sending'
      ? 'Sending...'
      : status === 'success'
      ? 'Sent Successfully!'
      : 'Send Message';

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 md:py-40 px-6"
      style={{ background: 'black' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="section-badge"
          >
            Contact
          </motion.div>

          <motion.h2
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="font-serif italic text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6"
            style={{ letterSpacing: '-0.04em', lineHeight: 0.9 }}
          >
            Available for work <br />
            and collaborations
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="text-white/70 text-[1.05rem] font-light max-w-2xl mx-auto"
          >
            Reach out for AI, data science, or full-stack projects. Send a message below or connect on LinkedIn.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <motion.a
              custom={3}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={fadeUp}
              href="https://www.linkedin.com/in/ameya-ramteke"
              className="liquid-glass rounded-2xl p-6 flex items-center gap-4 transition-transform hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Linkedin className="text-white/75" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">LinkedIn</h3>
                <p className="text-white/60 text-sm">linkedin.com/in/ameya-ramteke</p>
              </div>
            </motion.a>

            <motion.a
              custom={4}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={fadeUp}
              href="mailto:ameyaramteke07.work@gmail.com"
              className="liquid-glass rounded-2xl p-6 flex items-center gap-4 transition-transform hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Mail className="text-white/75" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Email</h3>
                <p className="text-white/60 text-sm">ameyaramteke07.work@gmail.com</p>
              </div>
            </motion.a>

            <motion.a
              custom={5}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={fadeUp}
              href="tel:+919422651580"
              className="liquid-glass rounded-2xl p-6 flex items-center gap-4 transition-transform hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Phone className="text-white/75" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Call Me</h3>
                <p className="text-white/60 text-sm">+91 9422651580</p>
              </div>
            </motion.a>

            <motion.div
              custom={6}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={fadeUp}
              className="liquid-glass rounded-2xl p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <MapPin className="text-white/75" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">Location</h3>
                <p className="text-white/60 text-sm">Nagpur, India (440023)</p>
              </div>
            </motion.div>
          </div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            custom={7}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="liquid-glass-strong rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[80px] opacity-60 pointer-events-none" />

            <h3 className="text-2xl font-medium text-white mb-6">Send a Message</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="from_name" className="block text-sm font-medium text-white/80 mb-2 ml-1">
                  Your Name
                </label>
                <input
                  id="from_name"
                  type="text"
                  name="from_name"
                  required
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:outline-none transition-colors"
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="from_email" className="block text-sm font-medium text-white/80 mb-2 ml-1">
                  Your Email
                </label>
                <input
                  id="from_email"
                  type="email"
                  name="from_email"
                  required
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:outline-none transition-colors"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2 ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:border-white/40 focus:outline-none transition-colors"
                  placeholder="Tell me about your project"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full rounded-xl py-4 font-semibold text-black transition-all transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-80 ${
                  status === 'success'
                    ? 'bg-emerald-400'
                    : status === 'error'
                    ? 'bg-red-300'
                    : 'bg-white'
                }`}
              >
                {buttonLabel}
              </button>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 text-center text-sm font-semibold ${
                  status === 'error' ? 'text-red-300' : 'text-emerald-300'
                }`}
              >
                {statusMessage}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

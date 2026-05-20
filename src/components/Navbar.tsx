import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-3xl px-6 z-50">
      <motion.nav
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`liquid-glass rounded-full h-14 px-5 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'shadow-2xl' : 'shadow-lg'
        }`}
      >
        {/* Logo */}
        <div className="flex-1">
          <a href="#hero" className="text-white text-xl font-serif italic tracking-tight hover:text-white/75 transition-colors">
            Ameya Ramteke
          </a>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#intro" className="text-white/75 text-sm font-normal hover:text-white transition-colors">
            About
          </a>
          <a href="#how-it-works" className="text-white/75 text-sm font-normal hover:text-white transition-colors">
            Projects
          </a>
          <a href="#features" className="text-white/75 text-sm font-normal hover:text-white transition-colors">
            Skills
          </a>
        </div>

        {/* CTA Button */}
        <div className="flex-1 flex justify-end">
          <a href="#contact" className="bg-white text-black rounded-full px-5 py-1.5 text-sm font-medium hover:bg-white/90 transition-colors flex items-center gap-2">
            Contact
            <ArrowUpRight size={14} />
          </a>
        </div>
      </motion.nav>
    </div>
  );
}

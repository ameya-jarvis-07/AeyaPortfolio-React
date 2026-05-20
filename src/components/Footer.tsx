export default function Footer() {
  return (
    <footer className="bg-black px-6 pb-10">
      <div className="max-w-5xl mx-auto">
        <div
          className="h-px w-full mb-8"
          style={{ background: 'rgba(255,255,255,0.12)' }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs font-light text-white/38">
            © 2026 Ameya Ramteke. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#hero"
              className="text-xs font-light text-white/38 hover:text-white/70 transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="#hero"
              className="text-xs font-light text-white/38 hover:text-white/70 transition-colors duration-200"
            >
              Terms
            </a>
            <a
              href="#contact"
              className="text-xs font-light text-white/38 hover:text-white/70 transition-colors duration-200"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

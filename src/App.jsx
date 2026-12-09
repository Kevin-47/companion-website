import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MainContent from './components/MainContent';

const DESKTOP_REPO = 'https://github.com/Kevin-47/windows-companion';
const ANDROID_REPO = 'https://github.com/Kevin-47/android-companion';

function GitHubIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 16 16" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'Philosophy' },
    { href: '#modules', label: 'Modules' },
    { href: '#companion', label: 'Android' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#download', label: 'Download' },
  ];

  return (
    <div className="relative min-h-screen text-[var(--text-primary)] font-sans antialiased selection:bg-[#00d9ff]/30">
      <div className="grain-overlay" />
      <div className="glow-effect glow-1" />
      <div className="glow-effect glow-2" />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#10b981] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#05060b]/85 backdrop-blur-xl shadow-lg shadow-black/40 border-b border-[#23263a]/80'
            : 'bg-transparent py-2'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Windows Companion Logo"
              className="w-9 h-9 object-contain drop-shadow-[0_0_12px_rgba(0,217,255,0.35)] group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold font-mono tracking-tight text-white leading-none">
                windows-companion
              </span>
              <span className="text-[11px] text-[#a1a1aa] font-mono tracking-wide mt-0.5">
                by kevingeorge
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#a1a1aa] hover:text-[#7dd3fc] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={DESKTOP_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0c0e17] border border-[#23263a] hover:border-[#6366f1]/70 text-sm font-medium text-white transition-all hover:bg-[#6366f1]/15"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg bg-[#101018] border border-[#242436] text-[#e4e4e7] hover:border-[#00d9ff]/50"
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0a12]/95 backdrop-blur-xl border-b border-[#242436] px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-[#e4e4e7] hover:text-[#00d9ff]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#242436] flex gap-3">
              <a
                href={DESKTOP_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#171724] border border-[#242436] text-sm font-medium text-white"
              >
                <GitHubIcon size={15} />
                Desktop
              </a>
              <a
                href={ANDROID_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#171724] border border-[#242436] text-sm font-medium text-white"
              >
                <GitHubIcon size={15} />
                Android
              </a>
            </div>
          </div>
        )}
      </nav>

      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <MainContent />
      </main>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-[#23263a]/80 bg-[#05060b] relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Windows Companion Logo"
                  className="w-8 h-8 opacity-90"
                />
                <span className="font-bold font-mono tracking-tight text-lg text-white">
                  windows-companion
                </span>
              </div>
              <p className="text-sm text-[#a1a1aa]">
                © {new Date().getFullYear()} kevingeorge. Open-source under the MIT License.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={DESKTOP_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a1a1aa] hover:text-[#00d9ff] transition-colors flex items-center gap-2"
              >
                <GitHubIcon size={15} />
                windows-companion
              </a>
              <a
                href={ANDROID_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a1a1aa] hover:text-[#00d9ff] transition-colors flex items-center gap-2"
              >
                <GitHubIcon size={15} />
                android-companion
              </a>
              <a
                href={`${DESKTOP_REPO}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a1a1aa] hover:text-[#00d9ff] transition-colors"
              >
                Releases
              </a>
            </div>
          </div>
        </div>
      </footer>

      <Analytics />
    </div>
  );
}

export default App;

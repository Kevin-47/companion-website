import React from 'react';

const DESKTOP_REPO = 'https://github.com/Kevin-47/windows-companion';
const DESKTOP_RELEASES = 'https://github.com/Kevin-47/windows-companion/releases';
const ANDROID_REPO = 'https://github.com/Kevin-47/android-companion';

export default function Hero() {
  const techStack = [
    'C++20',
    'Qt 6',
    'CMake',
    'Google Gemini API',
    'Kotlin (Android)',
    'Local LAN Sync',
  ];

  const metrics = [
    { value: '7+', label: 'Desktop Modules' },
    { value: '5', label: 'Android Bridge Tools' },
    { value: '0', label: 'Cloud Dependencies' },
    { value: '<25MB', label: 'Native RAM Footprint' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-background pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#0c0e17]/90 border border-[#6366f1]/35 rounded-full text-xs sm:text-sm font-medium text-[#c7d2fe] backdrop-blur-md animate-fade-in-up shadow-[0_0_28px_rgba(99,102,241,0.18)]">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span>Modular • Local-First • C++ &amp; Qt 6 + Android</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold leading-[1.05] animate-fade-in-up delay-100 tracking-tight">
              <span className="hero-gradient-text">Windows Companion</span>
              <br />
              <span className="text-white">Built for Power Users</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#a1a1aa] max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
              A native Windows productivity suite running silently from your system tray — featuring Quick Launcher, AI &amp; live macros, LAN file sharing, real-time clipboard sync, snap zones, text expander, and OCR, paired seamlessly with Android.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 animate-fade-in-up delay-300">
              <a
                href={DESKTOP_RELEASES}
                target="_blank"
                rel="noopener noreferrer"
                className="download-btn"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
                </svg>
                Download for Windows
              </a>

              <a
                href={DESKTOP_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                Desktop Source
              </a>

              <a
                href={ANDROID_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
                Android Companion
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 animate-fade-in-up delay-400">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="glass-panel rounded-2xl px-4 py-5 text-center relative overflow-hidden group hover:border-[#6366f1]/50 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8]/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#a1a1aa] mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Hero Showcase Window */}
            <div className="pt-10 animate-fade-in-up delay-500 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-r from-[#6366f1]/25 via-[#38bdf8]/20 to-[#10b981]/20 blur-[135px] rounded-full -z-10" />

              <div className="p-[1px] rounded-2xl bg-gradient-to-b from-[#6366f1]/45 via-[#38bdf8]/25 to-[#23263a]/40 mx-auto max-w-5xl shadow-[0_35px_100px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:scale-[1.005]">
                <div className="rounded-2xl bg-[#090b12]/95 overflow-hidden">
                  {/* Window Chrome */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#23263a] bg-[#0e101b]/90">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#ff5f56]/85" />
                      <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/85" />
                      <span className="w-3 h-3 rounded-full bg-[#27c93f]/85" />
                    </div>
                    <div className="text-xs font-mono text-[#a1a1aa] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                      windows-companion — System Tray Suite
                    </div>
                    <div className="text-[11px] font-mono text-[#c7d2fe] px-2.5 py-0.5 rounded-full bg-[#6366f1]/15 border border-[#6366f1]/30">
                      Qt 6 Native
                    </div>
                  </div>

                  <div className="p-2 sm:p-3 bg-[#05060b]">
                    <img
                      src="/screenshot-hero.png"
                      alt="Windows Companion Desktop Interface"
                      className="w-full h-auto rounded-xl border border-[#1a1d2e]"
                      style={{ maxHeight: '600px', objectFit: 'cover', objectPosition: 'top' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Bar */}
      <section className="py-14 px-6 bg-[#0c0e17]/60 border-y border-[#23263a]/70">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#a1a1aa] mb-5 font-mono">
            Engineered With
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span key={tech} className="tech-badge px-4 py-2 rounded-full text-xs sm:text-sm font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

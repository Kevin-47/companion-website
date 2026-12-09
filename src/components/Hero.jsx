import React from 'react';

export default function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-background" style={{ top: 0 }}></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-10">
            <div className="inline-block animate-fade-in-up">
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#00d9ff]/10 to-[#0088cc]/10 border border-[#00d9ff]/30 rounded-full text-sm font-medium text-[#00d9ff] backdrop-blur-sm">
                Modular • Background-First • Local-First
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold leading-tight animate-fade-in-up delay-100 tracking-tight">
              <span className="hero-gradient-text drop-shadow-sm">Productivity Suite</span>
              <br />
              <span className="text-white">Built for Power Users</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#a1a1aa] max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
              A Windows desktop application that runs silently in your system tray, providing unified access to independent productivity modules. 
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 pt-8 animate-fade-in-up delay-300">
              <a href="https://github.com/DoonMad/TowerToys/releases/download/v1.1.0/TowerToys-1.1.0-setup.exe" target="_blank" rel="noopener noreferrer" className="download-btn scale-110">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
                </svg>
                Download for Windows
              </a>
              <a href="https://github.com/DoonMad/TowerToys" target="_blank" rel="noopener noreferrer" className="secondary-btn">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                View Source
              </a>
            </div>

            {/* Hero Image / Screenshot */}
            <div className="pt-20 animate-fade-in-up delay-500 relative">
              {/* Glow Behind Image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#00d9ff]/20 blur-[120px] rounded-full -z-10"></div>
              
              <div className="rounded-xl border border-[#27273a] bg-[#0a0a0f] p-2 shadow-2xl overflow-hidden mx-auto max-w-5xl">
                <img 
                  src="/screenshot-hero.png" 
                  alt="TowerToys Desktop Interface" 
                  className="w-full h-auto rounded-lg border border-[#1a1a28]"
                  style={{ maxHeight: '600px', objectFit: 'cover', objectPosition: 'top' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 px-6 bg-[#12121a]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-sm uppercase tracking-wider text-[#a1a1aa] mb-4">Built With</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="tech-badge px-4 py-2 rounded-full text-sm font-mono">C++</span>
              <span className="tech-badge px-4 py-2 rounded-full text-sm font-mono">Qt 6</span>
              <span className="tech-badge px-4 py-2 rounded-full text-sm font-mono">CMake</span>
              <span className="tech-badge px-4 py-2 rounded-full text-sm font-mono">Google Gemini API</span>
              <span className="tech-badge px-4 py-2 rounded-full text-sm font-mono">Qt Widgets</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

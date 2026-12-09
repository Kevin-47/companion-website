import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0a0a0f] border-t border-[#27273a]/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00d9ff]/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-lg bg-[#27273a] flex items-center justify-center text-[#a1a1aa]">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why I Built This</h2>
        </div>
        
        <div className="space-y-6 text-lg text-[#a1a1aa] leading-relaxed">
          <p>
            TowerToys was heavily inspired by the philosophy of <strong>Microsoft PowerToys</strong>—a collection of system utilities for power users. While PowerToys is incredible, I wanted to build a native desktop application from the ground up that was laser-focused on my personal productivity needs.
          </p>
          <p>
            Modern desktop applications are increasingly built on heavy web frameworks, often requiring cloud accounts, subscriptions, and an internet connection just to function. I wanted the exact opposite.
          </p>
          <p className="p-6 bg-[#12121a] rounded-xl border border-[#27273a] text-[#e4e4e7] italic shadow-inner border-l-4 border-l-[#00d9ff]">
            "The goal was to create a blistering fast, local-first utility belt written in native C++ that stays out of your way until you need it."
          </p>
          <p>
            The project started as a simple macro manager to automate my competitive programming setup (launching Codeforces, opening VS Code, and arranging folders with a single keystroke). It quickly evolved into a modular suite that now includes AI-powered macro generation, peer-to-peer file sharing, and cross-device clipboard synchronization.
          </p>
        </div>
      </div>
    </section>
  );
}

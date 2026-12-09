import React from 'react';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#07070c] border-b border-[#242436]/60 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00d9ff]/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-11 h-11 rounded-xl bg-[#101018] border border-[#242436] flex items-center justify-center text-[#00d9ff]">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#00d9ff]">
              Origin &amp; Vision
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Why I Built This
            </h2>
          </div>
        </div>

        <div className="space-y-6 text-lg text-[#a1a1aa] leading-relaxed">
          <p>
            Inspired by the utility-first spirit of <strong className="text-white">Microsoft PowerToys</strong>,{' '}
            <strong className="text-white">Windows Companion</strong> was built from scratch by{' '}
            <strong className="text-[#7ceeff]">kevingeorge</strong> to deliver a cohesive, ultra-fast desktop toolkit tailored for real developer and power-user workflows.
          </p>

          <p>
            Too many modern desktop tools wrap heavy web browsers in gigabytes of RAM and lock basic features behind cloud accounts or subscriptions. Windows Companion takes the opposite path: native <strong className="text-white">C++ &amp; Qt 6</strong>, zero cloud lock-in, and direct LAN communication with your Android phone.
          </p>

          <blockquote className="p-6 bg-[#101018] rounded-xl border border-[#242436] text-[#f4f4f5] italic shadow-inner border-l-4 border-l-[#00d9ff]">
            &ldquo;The goal was a blistering fast, local-first utility belt written in native C++ that stays silent in your tray until the exact millisecond you summon it.&rdquo;
          </blockquote>

          <p>
            What began as a custom macro launcher for competitive programming rapidly evolved into a 7-module desktop suite—combining Quick Launcher, AI/live macros, LAN file sharing, real-time clipboard sync, snap zones, text expansion, and screen OCR—seamlessly bridged to Android via Wi-Fi QR pairing.
          </p>
        </div>
      </div>
    </section>
  );
}

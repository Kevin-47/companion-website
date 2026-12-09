import React, { useState, useEffect, useRef } from 'react';

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const DESKTOP_REPO = 'https://github.com/Kevin-47/windows-companion';
const DESKTOP_RELEASES = 'https://github.com/Kevin-47/windows-companion/releases';
const ANDROID_REPO = 'https://github.com/Kevin-47/android-companion';
const ANDROID_RELEASES = 'https://github.com/Kevin-47/android-companion/releases';

const DESKTOP_MODULES = [
  {
    id: 'launcher',
    name: 'Quick Launcher',
    tag: 'Command Palette',
    summary: 'Instant keyboard-driven launcher for apps, files, URLs, and system commands.',
    details:
      'Summon from anywhere with a global hotkey. Fuzzy-search installed applications, jump to project directories, or trigger companion modules in milliseconds without touching your mouse.',
    highlights: ['Global hotkey trigger', 'Fuzzy search indexing', 'Sub-10ms response'],
  },
  {
    id: 'macros',
    name: 'AI & Live Macros',
    tag: 'Gemini Powered',
    summary: 'Generate multi-step automations from natural language or record live keystroke sequences.',
    details:
      'Describe your ideal setup in plain English and let Google Gemini API compile it into executable actions—or bind live multi-step macros to custom shortcuts.',
    highlights: ['Natural-language prompts', 'Polymorphic actions', 'Custom hotkey bindings'],
  },
  {
    id: 'fileshare',
    name: 'LAN File Share',
    tag: 'Zero Cloud',
    summary: 'High-speed peer-to-peer file transfers across devices on your local Wi-Fi.',
    details:
      'Drag and drop files on your PC and send them straight to your Android device or another workstation on the same network—no size caps, no accounts, no internet required.',
    highlights: ['Full Wi-Fi LAN speed', 'Works on mobile hotspot', 'Zero cloud storage'],
  },
  {
    id: 'clipboard',
    name: 'Clipboard Sync',
    tag: 'Real-Time Bridge',
    summary: 'Seamless clipboard synchronization between Windows and Android over LAN.',
    details:
      'Copy a link, code snippet, or OTP on one device and paste it immediately on the other. Runs silently over your local network with instant propagation.',
    highlights: ['Bidirectional LAN sync', 'Instant text transfer', 'History-ready'],
  },
  {
    id: 'snapzones',
    name: 'Snap Zones',
    tag: 'Window Tiling',
    summary: 'Precision custom window layouts for multi-monitor and ultrawide setups.',
    details:
      'Define custom grid zones and snap windows effortlessly into place to keep your IDE, terminal, browser, and docs perfectly organized.',
    highlights: ['Custom grid layouts', 'Multi-monitor aware', 'Zero lag'],
  },
  {
    id: 'expander',
    name: 'Text Expander',
    tag: 'Snippets',
    summary: 'Expand short triggers into full templates, boilerplate code, or signatures.',
    details:
      'Type a compact keyword anywhere in Windows and watch it expand into formatted text, code snippets, or dynamic timestamps.',
    highlights: ['System-wide expansion', 'Custom triggers', 'Developer templates'],
  },
  {
    id: 'ocr',
    name: 'Screen OCR',
    tag: 'Text Extraction',
    summary: 'Capture any region of your screen and extract selectable text instantly.',
    details:
      'Grab uncopyable text from images, videos, error dialogs, or PDFs directly to your clipboard with a single shortcut.',
    highlights: ['Region capture', 'Instant clipboard copy', 'Offline capable'],
  },
];

const AI_MACRO_PRESETS = [
  {
    id: 'cp',
    label: 'Competitive Programming',
    prompt: '"Set up my competitive programming workspace for Codeforces"',
    steps: [
      'Resolved path: C:/Users/kevin/Codeforces',
      'Mapped action: Open Folder in Explorer',
      'Mapped action: Launch VS Code (--reuse-window)',
      'Mapped action: Open URL (codeforces.com/contests)',
    ],
    status: 'Macro compiled & bound to Ctrl+Alt+C',
  },
  {
    id: 'focus',
    label: 'Deep Work Mode',
    prompt: '"Start deep work: open Obsidian, Spotify lo-fi, and snap terminal left"',
    steps: [
      'Mapped action: Launch Obsidian.exe',
      'Mapped action: Launch Spotify.exe (Focus Playlist)',
      'Mapped action: Snap Windows Terminal -> Left Zone (50%)',
      'Mapped action: Enable Do Not Disturb',
    ],
    status: 'Macro compiled & bound to Ctrl+Alt+F',
  },
  {
    id: 'dev',
    label: 'Full-Stack Dev',
    prompt: '"Boot my React + Qt dev environment and open localhost"',
    steps: [
      'Resolved path: C:/Projects/windows-companion',
      'Mapped action: Run Terminal (npm run dev)',
      'Mapped action: Open URL (http://localhost:5173)',
      'Mapped action: Snap Browser -> Right Zone (50%)',
    ],
    status: 'Macro compiled & bound to Ctrl+Alt+D',
  },
];

const ANDROID_FEATURES = [
  {
    id: 'qr',
    title: 'Wi-Fi QR Pairing',
    subtitle: 'Instant LAN Handshake',
    description: 'Scan a QR code generated by Windows Companion to pair over local Wi-Fi in under two seconds—no manual IP typing.',
    badge: 'PAIRED • 192.168.1.42',
  },
  {
    id: 'transfer',
    title: 'LAN File Transfers',
    subtitle: 'Direct Device-to-Device',
    description: 'Send photos, APKs, or documents between Android and Windows at full local network speed without cables or cloud uploads.',
    badge: 'TRANSFERRING • 48.2 MB/s',
  },
  {
    id: 'clip',
    title: 'Real-Time Clipboard Sync',
    subtitle: 'Copy Here, Paste There',
    description: 'Real-time clipboard bridge over LAN so URLs, snippets, and verification codes flow effortlessly between phone and PC.',
    badge: 'CLIPBOARD SYNC • ACTIVE',
  },
  {
    id: 'notif',
    title: 'Notification Bridge',
    subtitle: 'Stay in Flow',
    description: 'Mirror incoming Android notifications directly to your Windows desktop so you never break focus to check your phone.',
    badge: 'NOTIFICATIONS • MIRRORED',
  },
  {
    id: 'media',
    title: 'Media Remote',
    subtitle: 'Control From Anywhere',
    description: 'Play, pause, skip tracks, and adjust Windows system volume right from your Android device.',
    badge: 'MEDIA REMOTE • CONNECTED',
  },
];

export default function MainContent() {
  const [activeModuleId, setActiveModuleId] = useState(DESKTOP_MODULES[0].id);
  const [activePresetId, setActivePresetId] = useState(AI_MACRO_PRESETS[0].id);
  const [activeAndroidId, setActiveAndroidId] = useState(ANDROID_FEATURES[0].id);

  const activeModule = DESKTOP_MODULES.find((m) => m.id === activeModuleId) || DESKTOP_MODULES[0];
  const activePreset = AI_MACRO_PRESETS.find((p) => p.id === activePresetId) || AI_MACRO_PRESETS[0];
  const activeAndroid = ANDROID_FEATURES.find((a) => a.id === activeAndroidId) || ANDROID_FEATURES[0];

  return (
    <>
      {/* Design Philosophy */}
      <section id="features" className="py-28 px-6">
        <Reveal className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38bdf8]">
              Core Principles
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 tracking-tight text-white">
              Design Philosophy
            </h2>
            <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">
              Built on principles that prioritize user control, native speed, and local privacy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="module-card p-7 rounded-2xl group">
              <div className="feature-icon mb-5 group-hover:scale-110 transition-transform">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Modular</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">
                Each utility is an isolated module with its own logic and UI—enable only what your workflow needs.
              </p>
            </div>

            <div className="module-card p-7 rounded-2xl group">
              <div className="feature-icon mb-5 group-hover:scale-110 transition-transform">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Background-First</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">
                Lives quietly in your Windows system tray, consuming minimal resources until summoned by hotkey.
              </p>
            </div>

            <div className="module-card p-7 rounded-2xl group">
              <div className="feature-icon mb-5 group-hover:scale-110 transition-transform">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Local-First</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">
                No cloud accounts, no telemetry, no subscriptions. Cross-device sync happens strictly over your LAN.
              </p>
            </div>

            <div className="module-card p-7 rounded-2xl group">
              <div className="feature-icon mb-5 group-hover:scale-110 transition-transform">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Native C++ Speed</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">
                Engineered with C++20 and Qt 6 for instant startup, crisp native rendering, and low memory overhead.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Interactive Productivity Modules Explorer */}
      <section id="modules" className="py-28 px-6 bg-[#0c0e17]/50 border-y border-[#23263a]/70">
        <Reveal className="max-w-6xl mx-auto space-y-16">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#818cf8]">
              7 Integrated Utilities
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 tracking-tight text-white">
              Productivity Modules
            </h2>
            <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">
              Explore every module included in Windows Companion. Click any utility to inspect its capabilities.
            </p>
          </div>

          {/* Interactive Module Selector */}
          <div className="module-card rounded-3xl p-6 sm:p-10">
            <div className="flex flex-wrap gap-2.5 pb-8 border-b border-[#23263a]">
              {DESKTOP_MODULES.map((mod) => {
                const isActive = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#38bdf8] to-[#6366f1] text-white font-semibold shadow-[0_6px_22px_rgba(99,102,241,0.35)] scale-[1.02]'
                        : 'bg-[#070911] text-[#a1a1aa] border border-[#23263a] hover:border-[#6366f1]/50 hover:text-white'
                    }`}
                  >
                    {mod.name}
                  </button>
                );
              })}
            </div>

            <div key={activeModule.id} className="grid md:grid-cols-5 gap-8 pt-8 items-center animate-tab-enter">
              <div className="md:col-span-3 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-[#6366f1]/15 text-[#a5b4fc] border border-[#6366f1]/30">
                  {activeModule.tag}
                </span>
                <h3 className="text-3xl font-bold text-white">{activeModule.name}</h3>
                <p className="text-base text-[#e4e4e7] font-medium">{activeModule.summary}</p>
                <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                  {activeModule.details}
                </p>
              </div>

              <div className="md:col-span-2 bg-[#070911] rounded-2xl border border-[#23263a] p-6 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#a1a1aa] mb-2">
                  Module Highlights
                </div>
                {activeModule.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#0c0e17] border border-[#23263a]/90 text-sm text-[#e4e4e7] hover:border-[#38bdf8]/40 transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#10b981] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive AI & Live Macro Spotlight */}
          <div className="module-card p-8 sm:p-10 rounded-3xl border border-[#6366f1]/35 bg-gradient-to-br from-[#6366f1]/10 via-transparent to-[#10b981]/5 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6366f1]/15 border border-[#6366f1]/35 text-xs font-mono text-[#a5b4fc]">
                  AI &amp; LIVE MACROS
                </div>
                <h3 className="text-3xl font-bold text-white">
                  Natural-Language Automation
                </h3>
                <p className="text-[#a1a1aa] leading-relaxed">
                  Describe your ideal workspace in plain English. Powered by the <strong className="text-white">Google Gemini API</strong>, Windows Companion parses your intent and compiles a multi-step macro bound to your chosen hotkey.
                </p>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider">
                    Try a sample prompt:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {AI_MACRO_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setActivePresetId(preset.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all duration-200 ${
                          preset.id === activePresetId
                            ? 'bg-[#6366f1]/25 text-[#c7d2fe] border border-[#6366f1]/70 shadow-[0_0_16px_rgba(99,102,241,0.25)]'
                            : 'bg-[#070911] text-[#a1a1aa] border border-[#23263a] hover:text-white hover:border-[#38bdf8]/40'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div key={activePreset.id} className="bg-[#070911] rounded-2xl border border-[#23263a] p-6 shadow-2xl animate-tab-enter">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#23263a]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#38bdf8] via-[#6366f1] to-[#10b981] flex items-center justify-center text-white font-bold text-xs">
                    KG
                  </div>
                  <div className="text-sm text-[#e4e4e7] italic">{activePreset.prompt}</div>
                </div>
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="text-[#a1a1aa]">Compiling automation pipeline...</div>
                  {activePreset.steps.map((step) => (
                    <div key={step} className="text-[#6ee7b7] flex items-center gap-2">
                      <span className="text-[#38bdf8]">✓</span>
                      <span>{step}</span>
                    </div>
                  ))}
                  <div className="mt-4 pt-3 border-t border-[#23263a] text-[#7dd3fc] font-semibold">
                    ⚡ {activePreset.status}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Screenshots: Macro Manager & LAN File Share */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="module-card p-6 sm:p-8 rounded-2xl space-y-5 group">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#00d9ff]">
                    Automation
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">Macro Manager</h3>
                  <p className="text-sm text-[#a1a1aa] mt-1">
                    Chain apps, URLs, folders, and live keystrokes into single-hotkey workflows.
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-[#26263a] bg-[#07070c] p-2 overflow-hidden shadow-inner">
                <img
                  src="/screenshot-macro.png"
                  alt="Macro Manager Interface"
                  className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="module-card p-6 sm:p-8 rounded-2xl space-y-5 group">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#3ddc84]">
                    Peer-to-Peer
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">LAN File Share</h3>
                  <p className="text-sm text-[#a1a1aa] mt-1">
                    Peer-to-peer transfers over local Wi-Fi or hotspot with zero cloud intermediaries.
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-[#26263a] bg-[#07070c] p-2 overflow-hidden shadow-inner">
                <img
                  src="/screenshot-fileshare.png"
                  alt="LAN File Share Interface"
                  className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Android Companion Section */}
      <section id="companion" className="py-28 px-6">
        <Reveal className="max-w-6xl mx-auto">
          <div className="module-card p-8 sm:p-12 rounded-3xl overflow-hidden relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-6">
                <div className="inline-block px-3 py-1 bg-[#10b981]/10 border border-[#10b981]/30 rounded-full text-xs font-mono tracking-wider text-[#34d399]">
                  ANDROID COMPANION
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  android-companion
                </h2>
                <p className="text-[#a1a1aa] leading-relaxed text-lg">
                  A local-first Kotlin companion app built specifically for <code className="text-[#7dd3fc]">windows-companion</code>. Pair via Wi-Fi QR code and unlock instant LAN file transfers, real-time clipboard sync, notification mirroring, and a media remote.
                </p>

                {/* Interactive Android Feature List */}
                <div className="space-y-2.5">
                  {ANDROID_FEATURES.map((feat) => {
                    const selected = feat.id === activeAndroidId;
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => setActiveAndroidId(feat.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                          selected
                            ? 'bg-gradient-to-r from-[#10b981]/15 to-[#6366f1]/10 border-[#10b981]/60 text-white shadow-[0_4px_20px_rgba(16,185,129,0.12)]'
                            : 'bg-[#070911]/70 border-[#23263a] text-[#a1a1aa] hover:border-[#6366f1]/40 hover:text-white'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-sm">{feat.title}</div>
                          <div className="text-xs opacity-80">{feat.subtitle}</div>
                        </div>
                        <span className={`text-xs font-mono ${selected ? 'text-[#34d399]' : 'text-[#52525b]'}`}>
                          {selected ? 'Active →' : 'Inspect'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href={ANDROID_RELEASES}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-btn"
                  >
                    Download Android APK
                  </a>
                  <a
                    href={ANDROID_REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-btn"
                  >
                    View Android Repo
                  </a>
                </div>
              </div>

              {/* Interactive Phone Preview */}
              <div className="flex justify-center relative">
                <div className="relative w-72 h-[520px] bg-gradient-to-b from-[#0d101c] to-[#070911] border-[6px] border-[#262a40] rounded-[3rem] shadow-[0_30px_70px_rgba(0,0,0,0.65)] p-5 flex flex-col z-10 animate-float-slow">
                  <div className="w-24 h-4 bg-[#141726] border border-[#262a40] rounded-full mx-auto mb-5 flex items-center justify-end px-2">
                    <span className="w-2 h-2 rounded-full bg-[#38bdf8]/50" />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#a1a1aa] mb-4">
                    <span>LAN • 5GHz</span>
                    <span className="text-[#34d399]">● Connected</span>
                  </div>

                  <div key={activeAndroid.id} className="flex-1 flex flex-col animate-tab-enter">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-[#10b981]/15 via-[#38bdf8]/10 to-[#6366f1]/15 border border-[#10b981]/35 mb-4">
                      <div className="text-[10px] font-mono text-[#34d399] mb-1">
                        {activeAndroid.badge}
                      </div>
                      <div className="text-base font-bold text-white">{activeAndroid.title}</div>
                    </div>

                    <div className="flex-1 bg-[#0c0e17] rounded-2xl border border-[#23263a] p-4 flex flex-col justify-between">
                      <p className="text-xs text-[#a1a1aa] leading-relaxed">
                        {activeAndroid.description}
                      </p>
                      <div className="space-y-2 pt-4">
                        <div className="h-2 w-full bg-[#161a2b] rounded-full overflow-hidden">
                          <div className="h-full w-3/4 bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#10b981] rounded-full" />
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-[#71717a]">
                          <span>DESKTOP: KEVIN-PC</span>
                          <span>LATENCY: 2ms</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 h-1 w-1/3 bg-[#262a40] rounded-full mx-auto" />
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-[#10b981]/25 to-[#6366f1]/25 blur-[110px] rounded-full -z-0 animate-pulse-glow" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* System Architecture */}
      <section id="architecture" className="py-28 px-6 bg-[#0c0e17]/50 border-y border-[#23263a]/70">
        <Reveal className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38bdf8]">
              Under the Hood
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 tracking-tight text-white">
              System Architecture
            </h2>
            <p className="text-lg text-[#a1a1aa]">
              Clean separation of concerns built for extensibility and reliability
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="module-card p-8 rounded-2xl text-center group">
              <div className="feature-icon mx-auto mb-5 group-hover:scale-110 transition-transform">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">System Tray Daemon</h3>
              <p className="text-sm text-[#a1a1aa] leading-7">
                Native Windows tray lifecycle with instant context menu, boot integration, and background hotkey listeners.
              </p>
            </div>

            <div className="module-card p-8 rounded-2xl text-center group">
              <div className="feature-icon mx-auto mb-5 group-hover:scale-110 transition-transform">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Qt Signal-Slot Bus</h3>
              <p className="text-sm text-[#a1a1aa] leading-7">
                Event-driven communication between modules and LAN sockets without tight coupling or blocking the UI thread.
              </p>
            </div>

            <div className="module-card p-8 rounded-2xl text-center group">
              <div className="feature-icon mx-auto mb-5 group-hover:scale-110 transition-transform">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Polymorphic Actions</h3>
              <p className="text-sm text-[#a1a1aa] leading-7">
                Extensible macro action hierarchy—add new OS, browser, or AI-driven action types without altering core engine logic.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Download & Repositories Section */}
      <section id="download" className="py-28 px-6">
        <Reveal className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-[#10b981]">
            Open Source • MIT License
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 tracking-tight text-white">
            Get Started
          </h2>
          <p className="text-lg text-[#a1a1aa] mb-12 max-w-2xl mx-auto">
            Download the latest releases for Windows and Android, or inspect the source code directly on GitHub.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="module-card p-9 rounded-2xl border-2 hover:border-[#00d9ff] text-left flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#00d9ff] mb-2">WINDOWS 10 / 11 • 64-BIT</div>
                <h3 className="text-2xl font-bold text-white mb-2">windows-companion</h3>
                <p className="text-sm text-[#a1a1aa] mb-8">
                  C++ &amp; Qt 6 desktop suite with Quick Launcher, AI macros, LAN share, clipboard sync, snap zones, text expander &amp; OCR.
                </p>
              </div>
              <div className="space-y-3">
                <a
                  href={DESKTOP_RELEASES}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-btn w-full justify-center"
                >
                  View Windows Releases
                </a>
                <a
                  href={DESKTOP_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn w-full justify-center"
                >
                  Kevin-47/windows-companion
                </a>
              </div>
            </div>

            <div className="module-card p-9 rounded-2xl border-2 hover:border-[#3ddc84]/70 text-left flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#3ddc84] mb-2">ANDROID 8.0+ • KOTLIN APK</div>
                <h3 className="text-2xl font-bold text-white mb-2">android-companion</h3>
                <p className="text-sm text-[#a1a1aa] mb-8">
                  Local-first mobile companion with Wi-Fi QR pairing, LAN file transfers, clipboard sync, notification bridge &amp; media remote.
                </p>
              </div>
              <div className="space-y-3">
                <a
                  href={ANDROID_RELEASES}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-btn w-full justify-center"
                >
                  View Android Releases
                </a>
                <a
                  href={ANDROID_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn w-full justify-center"
                >
                  Kevin-47/android-companion
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

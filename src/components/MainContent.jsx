import React from 'react';

export default function MainContent() {
  return (
    <>
      {/* Core Philosophy (id="features") */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Design Philosophy</h2>
            <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">Built on principles that prioritize user control, performance, and simplicity.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="module-card p-8 rounded-2xl group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="feature-icon mb-6 w-14 h-14 group-hover:scale-110 transition-transform duration-300">
                <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Modular</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">Each utility is an independent module with its own logic and UI, promoting clean architecture and maintainability.</p>
            </div>
            <div className="module-card p-8 rounded-2xl group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="feature-icon mb-6 w-14 h-14 group-hover:scale-110 transition-transform duration-300">
                <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Background-First</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">Runs silently in the system tray, consuming minimal resources while remaining instantly accessible when needed.</p>
            </div>
            <div className="module-card p-8 rounded-2xl group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="feature-icon mb-6 w-14 h-14 group-hover:scale-110 transition-transform duration-300">
                <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Local-First</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">No cloud dependency, no accounts. Works entirely on your local network with LAN-based device communication.</p>
            </div>
            <div className="module-card p-8 rounded-2xl group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="feature-icon mb-6 w-14 h-14 group-hover:scale-110 transition-transform duration-300">
                <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Performance</h3>
              <p className="text-[#a1a1aa] text-sm leading-7">Native C++ implementation with Qt provides fast startup, low memory footprint, and responsive interactions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="py-32 px-6 bg-[#12121a]/30 border-y border-[#27273a]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Productivity Modules</h2>
            <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">Independent utilities unified under one seamless interface</p>
          </div>
          <div className="space-y-12">
            {/* AI Macro Generator */}
            <div className="module-card p-10 rounded-2xl border border-[#60cdff]/30 bg-gradient-to-br from-[#60cdff]/5 to-transparent hover:border-[#60cdff]/60 transition-colors relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 bg-[#60cdff]/10 rounded-bl-xl text-[#60cdff] font-bold text-xs uppercase tracking-widest border-b border-l border-[#60cdff]/20">
                New in v1.1.0
              </div>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#60cdff]/20 flex items-center justify-center text-[#60cdff] font-mono text-xl shadow-[0_0_15px_rgba(96,205,255,0.4)]">
                      ✨
                    </div>
                    <h3 className="text-3xl font-bold text-white drop-shadow-md">AI Macro Generator</h3>
                  </div>
                  <p className="text-[#a1a1aa] mb-6 leading-relaxed text-lg">
                    Describe your perfect workspace in natural language. Powered by the Google Gemini API, TowerToys intelligently parses your prompt, understands your context, and dynamically builds a complex automation sequence instantly.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                     <span className="px-3 py-1 bg-[#1a1a28] rounded-full text-xs text-[#60cdff] border border-[#60cdff]/20">Gemini API</span>
                     <span className="px-3 py-1 bg-[#1a1a28] rounded-full text-xs text-[#a1a1aa]">Context-Aware</span>
                     <span className="px-3 py-1 bg-[#1a1a28] rounded-full text-xs text-[#a1a1aa]">Natural Language</span>
                  </div>
                </div>
                
                <div className="bg-[#0a0a0f] rounded-xl border border-[#27273a] p-6 shadow-2xl relative">
                   <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#27273a]">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#60cdff] to-[#0088cc] flex items-center justify-center text-white font-bold text-sm">You</div>
                      <div className="text-sm text-[#e4e4e7] italic">"Set up my competitive programming environment for Codeforces"</div>
                   </div>
                   <div className="space-y-3 font-mono text-xs">
                      <div className="text-[#a1a1aa]">Generating automation sequence...</div>
                      <div className="text-[#c3e88d] flex items-center gap-2"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg> Resolved path: C:/Users/User/Codeforces</div>
                      <div className="text-[#c3e88d] flex items-center gap-2"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg> Mapped action: Open Folder</div>
                      <div className="text-[#c3e88d] flex items-center gap-2"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg> Mapped action: Open URL (codeforces.com/contests)</div>
                      <div className="text-[#c3e88d] flex items-center gap-2"><svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg> Mapped action: Open Application (Spotify.exe)</div>
                      <div className="mt-4 pt-4 border-t border-[#27273a] text-[#60cdff] font-bold">✓ Macro successfully created and bound to hotkey.</div>
                   </div>
                </div>
              </div>
            </div>

            {/* Macro Manager */}
            <div className="module-card p-10 rounded-2xl border border-[#27273a] hover:border-[#00d9ff]/30 transition-colors">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#00d9ff]/10 flex items-center justify-center text-[#00d9ff] font-mono text-xl">
                      {'{ }'}
                    </div>
                    <h3 className="text-2xl font-bold">Macro Manager</h3>
                  </div>
                  <p className="text-[#a1a1aa] mb-6 leading-relaxed text-lg">
                    Create complex, multi-step macros triggered by keyboard shortcuts. Chain multiple actions together: open applications, launch URLs, or access workspaces.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                     <span className="px-3 py-1 bg-[#1a1a28] rounded-full text-xs text-[#a1a1aa]">Keyboard Shortcuts</span>
                     <span className="px-3 py-1 bg-[#1a1a28] rounded-full text-xs text-[#a1a1aa]">Multi-step</span>
                     <span className="px-3 py-1 bg-[#1a1a28] rounded-full text-xs text-[#a1a1aa]">Automation</span>
                  </div>
                </div>
                
                <div className="rounded-xl border border-[#27273a] bg-[#0a0a0f] p-2 shadow-2xl overflow-hidden">
                  <img src="/screenshot-macro.png" alt="Macro Manager Interface" className="w-full h-auto rounded-lg border border-[#1a1a28]" />
                </div>
              </div>
            </div>

            {/* Clipboard Sync */}
            <div className="module-card p-10 rounded-2xl border border-[#27273a] hover:border-[#00d9ff]/30 transition-colors">
              <div className="grid md:grid-cols-2 gap-12">
                 <div className="order-2 md:order-1 flex items-center justify-center p-8 bg-[#0a0a0f]/50 rounded-xl border border-[#27273a]/50">
                    <div className="relative">
                        {/* Desktop Icon */}
                        <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-32 h-24 bg-[#1a1a28] border-2 border-[#27273a] rounded-lg flex items-center justify-center z-10">
                            <div className="w-24 h-16 bg-[#0a0a0f] rounded"></div>
                        </div>
                        {/* Phone Icon */}
                        <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-16 h-32 bg-[#1a1a28] border-2 border-[#27273a] rounded-xl flex items-center justify-center z-10">
                            <div className="w-12 h-24 bg-[#0a0a0f] rounded-lg"></div>
                        </div>
                        {/* Flow Line */}
                        <div className="w-48 h-1 bg-gradient-to-r from-[#00d9ff] to-[#0088cc] opacity-50 relative">
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00d9ff] w-3 h-3 rounded-full animate-ping"></div>
                        </div>
                    </div>
                 </div>
                 <div className="order-1 md:order-2 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#00d9ff]/10 flex items-center justify-center text-[#00d9ff]">
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold">Clipboard Sync</h3>
                  </div>
                  <p className="text-[#a1a1aa] mb-6 leading-relaxed text-lg">
                    Monitors clipboard changes on your desktop and syncs data to your mobile device over LAN. Copy on PC, paste on phone seamlessly.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm p-3 rounded-lg bg-[#00d9ff]/5 border border-[#00d9ff]/10">
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="text-[#00d9ff]">
                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" />
                      </svg>
                      <span className="text-[#e4e4e7]">Desktop → Mobile Sync</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm p-3 rounded-lg border border-[#27273a] opacity-60">
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                      </svg>
                      <span>Bidirectional (Planned for v2.0)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* File Share */}
            <div className="module-card p-10 rounded-2xl border border-[#27273a] hover:border-[#00d9ff]/30 transition-colors">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 rounded-xl border border-[#27273a] bg-[#0a0a0f] p-2 shadow-2xl overflow-hidden">
                  <img src="/screenshot-fileshare.png" alt="File Share Interface" className="w-full h-auto rounded-lg border border-[#1a1a28]" />
                </div>
                <div className="order-1 md:order-2 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#00d9ff]/10 flex items-center justify-center text-[#00d9ff]">
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold">Local File Share</h3>
                  </div>
                  <p className="text-[#a1a1aa] mb-6 leading-relaxed text-lg">
                    Fast, secure file sharing between devices on the same local network. No cloud services, no account creation, no internet dependency. Works over LAN or mobile hotspot for true peer-to-peer file transfer.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-[#1a1a28] border border-[#27273a] rounded-lg text-sm text-[#e4e4e7]">LAN-based</span>
                    <span className="px-4 py-2 bg-[#1a1a28] border border-[#27273a] rounded-lg text-sm text-[#e4e4e7]">No cloud</span>
                    <span className="px-4 py-2 bg-[#1a1a28] border border-[#27273a] rounded-lg text-sm text-[#e4e4e7]">Works offline</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Companion */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="module-card p-12 rounded-3xl overflow-hidden relative">
            <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <div className="inline-block px-3 py-1 bg-[#0088cc]/10 border border-[#0088cc]/30 rounded-full text-xs font-semibold tracking-wider text-[#00d9ff] mb-6">
                  MOBILE COMPANION
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">TowerToys Companion</h2>
                <p className="text-[#a1a1aa] mb-8 leading-relaxed text-lg">
                  A lightweight Android companion app built with Kotlin. Integrates seamlessly with the desktop Clipboard Sync module, enabling smooth data transfer between your PC and mobile device over local network.
                </p>
                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#0088cc]/10 flex items-center justify-center text-[#0088cc]">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg>
                    </div>
                    <span className="text-[#e4e4e7]">Built with Kotlin for Android</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#7c3aed]/10 flex items-center justify-center text-[#7c3aed]">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg>
                    </div>
                    <span className="text-[#e4e4e7]">Lightweight and purpose-built</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#7c3aed]/10 flex items-center justify-center text-[#7c3aed]">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" /></svg>
                    </div>
                    <span className="text-[#e4e4e7]">Local network communication</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <a href="https://github.com/DoonMad/TowerToys-Companion/releases/download/v1.0.0/app-debug.apk" target="_blank" rel="noopener noreferrer" className="download-btn shadow-lg shadow-[#0088cc]/20 border border-[#0088cc]/50 from-[#0088cc] to-[#005580] hover:shadow-xl hover:-translate-y-0.5">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                      <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
                    </svg>
                    Download APK
                  </a>
                  <a href="https://github.com/DoonMad/TowerToys-Companion" target="_blank" rel="noopener noreferrer" className="secondary-btn bg-[#0a0a0f]/50 backdrop-blur-md">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                    View Source
                  </a>
                </div>
              </div>
              <div className="flex justify-center">
                 {/* Abstract representation of the companion app */}
                 <div className="relative w-64 h-[500px] bg-[#0a0a0f] border-[6px] border-[#27273a] rounded-[3rem] shadow-2xl p-4 flex flex-col z-10 rotate-3 transition-transform hover:rotate-0 duration-500">
                    <div className="w-16 h-1 bg-[#27273a] rounded-full mx-auto mb-6"></div>
                    <div className="flex-1 space-y-4">
                        <div className="h-24 bg-[#0088cc]/10 rounded-2xl flex items-center justify-center border border-[#0088cc]/20">
                            <span className="text-[#00d9ff] text-xs font-mono">Clipboard Sync Active</span>
                        </div>
                        <div className="h-8 w-3/4 bg-[#1a1a28] rounded-lg"></div>
                        <div className="h-8 w-1/2 bg-[#1a1a28] rounded-lg"></div>
                        <div className="mt-8 p-4 bg-[#1a1a28]/50 rounded-xl space-y-2 border border-[#27273a]/50">
                            <div className="h-2 w-full bg-[#27273a] rounded"></div>
                            <div className="h-2 w-5/6 bg-[#27273a] rounded"></div>
                        </div>
                    </div>
                    <div className="mt-auto h-1 w-1/3 bg-[#27273a] rounded-full mx-auto"></div>
                 </div>
                 {/* Glow behind phone */}
                 <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-[#0088cc]/30 blur-[100px] rounded-full -z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-32 px-6 bg-[#12121a]/30 border-y border-[#27273a]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">System Architecture</h2>
            <p className="text-lg text-[#a1a1aa]">Built with scalability and maintainability in mind</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="module-card p-10 rounded-2xl text-center group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">⚙️</div>
              <h3 className="text-xl font-semibold mb-4">System Tray Integration</h3>
              <p className="text-sm text-[#a1a1aa] leading-7">
                Native Windows system tray icon with context menu for quick access and app control. Starts on boot, exits cleanly.
              </p>
            </div>
            <div className="module-card p-10 rounded-2xl text-center group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">🔌</div>
              <h3 className="text-xl font-semibold mb-4">Signal-Slot Architecture</h3>
              <p className="text-sm text-[#a1a1aa] leading-7">
                Qt's signal-slot mechanism enables clean module communication and event-driven behavior without tight coupling.
              </p>
            </div>
            <div className="module-card p-10 rounded-2xl text-center group hover:bg-[#1a1a28]/50 transition-all duration-300">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">📦</div>
              <h3 className="text-xl font-semibold mb-4">Polymorphic Actions</h3>
              <p className="text-sm text-[#a1a1aa] leading-7">
                Macro system uses polymorphic action classes for extensibility. Add new action types without modifying core logic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Get Started</h2>
          <p className="text-lg text-[#a1a1aa] mb-12 max-w-2xl mx-auto">
            Download the desktop application for Windows or the companion app for Android. Both are free and open-source.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="module-card p-10 rounded-2xl border-2 hover:border-[#00d9ff] transition-all">
              <h3 className="text-2xl font-bold mb-2">Desktop App</h3>
              <p className="text-[#a1a1aa] text-sm mb-8">Windows 10/11 • 64-bit</p>
              <a href="https://github.com/DoonMad/TowerToys/releases/download/v1.1.0/TowerToys-1.1.0-setup.exe" target="_blank" rel="noopener noreferrer" className="download-btn w-full justify-center text-lg py-4">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
                </svg>
                Download v1.1.0
              </a>
            </div>
            <div className="module-card p-10 rounded-2xl border-2 hover:border-[#0088cc] transition-all">
              <h3 className="text-2xl font-bold mb-2">Mobile App</h3>
              <p className="text-[#a1a1aa] text-sm mb-8">Android 8.0+ • APK</p>
              <a href="https://github.com/DoonMad/TowerToys-Companion/releases/download/v1.0.0/app-debug.apk" target="_blank" rel="noopener noreferrer" className="download-btn w-full justify-center text-lg py-4 bg-gradient-to-br from-[#0088cc] to-[#005580] shadow-[#0088cc]/20">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
                </svg>
                Download APK
              </a>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://github.com/DoonMad/TowerToys" target="_blank" rel="noopener noreferrer" className="secondary-btn px-8">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Desktop Repository
            </a>
            <a href="https://github.com/DoonMad/TowerToys-Companion" target="_blank" rel="noopener noreferrer" className="secondary-btn px-8">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Mobile Repository
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

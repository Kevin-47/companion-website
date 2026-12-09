<div align="center">

# Windows Companion — Official Website

**Modular, local-first Windows productivity suite in C++ & Qt 6 — paired with a real-time Android companion over LAN.**

[![Windows App](https://img.shields.io/badge/Desktop-C%2B%2B%20%26%20Qt%206-00d9ff?style=for-the-badge&logo=qt&logoColor=white)](https://github.com/Kevin-47/windows-companion)
[![Android Companion](https://img.shields.io/badge/Android-Kotlin%20Companion-3ddc84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Kevin-47/android-companion)
[![Frontend](https://img.shields.io/badge/Website-React%20%2B%20Tailwind-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge)](LICENSE)

</div>

---

## Overview

This repository contains the **official landing page and showcase website** for **Windows Companion** (desktop) and **Android Companion** (mobile) — a local-first, zero-cloud productivity ecosystem built by **kevingeorge**.

Unlike heavy Electron-based utilities or cloud-locked ecosystems, Windows Companion runs natively in C++ & Qt 6 from the Windows system tray and communicates with your Android phone directly over your local Wi-Fi network.

---

## Ecosystem Repositories

| Component | Stack | Description | Repository |
| :--- | :--- | :--- | :--- |
| **Windows Companion** | C++20, Qt 6, CMake, Gemini API | Modular Windows productivity suite: Quick Launcher, AI/live macros, LAN file share, clipboard sync, snap zones, text expander & OCR. | [Kevin-47/windows-companion](https://github.com/Kevin-47/windows-companion) |
| **Android Companion** | Kotlin, Android SDK | Local-first Android companion: Wi-Fi QR pairing, LAN file transfers, real-time clipboard sync, notification bridge & media remote. | [Kevin-47/android-companion](https://github.com/Kevin-47/android-companion) |
| **Website** | React 19, Vite, Tailwind CSS | Marketing & documentation landing page showcasing all modules, architecture, and downloads. | This repository |

---

## Featured Capabilities

### Desktop Suite (`windows-companion`)
- **Quick Launcher** — Instant keyboard-driven command palette for apps, files, and system actions.
- **AI & Live Macros** — Generate multi-step automation workflows from natural language using Google Gemini API, or trigger live keystroke/action sequences.
- **LAN File Share** — High-speed, peer-to-peer file transfers across devices on the same network with zero cloud intermediaries.
- **Clipboard Sync** — Real-time clipboard synchronization between Windows and Android over LAN.
- **Snap Zones** — Custom window tiling layouts for multi-monitor and ultrawide workflows.
- **Text Expander** — System-wide snippet expansion for templates, code blocks, and frequent phrases.
- **Screen OCR** — Instant on-screen text extraction from any region or image.

### Mobile Companion (`android-companion`)
- **Wi-Fi QR Pairing** — Frictionless device discovery and encrypted-LAN handshake via QR scan.
- **LAN File Transfers** — Send and receive files directly between phone and PC at full Wi-Fi speed.
- **Real-Time Clipboard Sync** — Copy on desktop, paste on mobile (and vice versa) seamlessly.
- **Notification Bridge** — Mirror Android notifications directly to your Windows desktop.
- **Media Remote** — Control desktop media playback and volume right from your phone.

---

## Tech Stack (Website)

- **Framework:** React 19 + Vite 7
- **Styling:** Tailwind CSS 3 + custom CSS variables & keyframe animations
- **Analytics:** Vercel Analytics (`@vercel/analytics`)
- **Tooling:** ESLint 9, PostCSS, Autoprefixer

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview

# 5. Run linter
npm run lint
```

---

## Project Structure

```text
├── public/
│   ├── logo.png
│   ├── screenshot-hero.png
│   ├── screenshot-macro.png
│   └── screenshot-fileshare.png
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Hero showcase, CTA actions & tech stack bar
│   │   ├── AboutSection.jsx   # Local-first philosophy & project story
│   │   └── MainContent.jsx    # Interactive module explorer, Android showcase, architecture & downloads
│   ├── App.jsx                # Navigation, scroll progress, layout shell & footer
│   ├── index.css              # Design tokens, glassmorphism, animations & grid effects
│   └── main.jsx               # React entry point
├── index.html                 # SEO meta tags & document root
├── tailwind.config.js         # Tailwind theme extensions
└── vite.config.js             # Vite bundler configuration
```

---

## Deployment

This site is a static SPA built with Vite and can be deployed out of the box to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`

---

## Author

Created and maintained by **kevingeorge** ([@Kevin-47](https://github.com/Kevin-47)).

Open-source under the **MIT License**.

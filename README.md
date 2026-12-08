<div align="center">
  <img src="public/logo/logo_dev.png" alt="Ramiro Lacci Logo" width="76" height="76" />
  <h1>RAMIRO LACCI — PORTFOLIO</h1>
  <p>
    <strong>Dark Minimalist Editorial Portfolio · 3D Geodesic Canvas · Motion &amp; Lenis Smooth Scroll</strong>
  </p>

  <p>
    <a href="https://ramirolacci-portfolio.netlify.app/" target="_blank" rel="noreferrer">
      <img src="https://img.shields.io/badge/LIVE_DEMO-00E1F0?style=for-the-badge&logo=netlify&logoColor=111317" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/React_19-232529?style=for-the-badge&logo=react&logoColor=00E1F0" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-232529?style=for-the-badge&logo=typescript&logoColor=C5C9CE" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Motion-232529?style=for-the-badge&logo=framer&logoColor=00E1F0" alt="Motion" />
    <img src="https://img.shields.io/badge/Vite_7-232529?style=for-the-badge&logo=vite&logoColor=C5C9CE" alt="Vite 7" />
    <img src="https://img.shields.io/badge/i18next-232529?style=for-the-badge&logo=i18next&logoColor=00E1F0" alt="i18next" />
  </p>
</div>

---

## 🖼️ Visual Showcase

<div align="center">

| | |
| :---: | :---: |
| <img src="README_assets/home.png" width="100%" alt="Hero Pinned Portal" /> | <img src="README_assets/skills.png" width="100%" alt="Skills Dual Marquee & Matrix" /> |
| **01 · Hero** — *Pinned B&amp;W-to-Color Portal &amp; Split Condensed Display* | **02 · Skills** — *Continuous Dual Marquee &amp; Architectural Icon Matrix* |
| <img src="README_assets/services.png" width="100%" alt="Services Interactive Code Simulator" /> | <img src="README_assets/projects.png" width="100%" alt="Projects Sticky Horizontal Showcase" /> |
| **03 · Services** — *Interactive Cards &amp; One Dark Pro Code Simulator* | **04 · Projects** — *Sticky Horizontal Scroll, Dynamic Backdrop &amp; Case Study Modal* |

<br />

<img src="README_assets/contact.png" width="72%" alt="Contact Editorial Form & 3D Geodesic Sphere" />
<br />
**05 · Contact &amp; Footer** — *Hairline Editorial Form, Auto-Growing Textarea &amp; 3D Geodesic Sphere*

</div>

---

## ✨ Overview

Personal developer portfolio crafted with a **Dark Minimalist Editorial** aesthetic, pairing monumental ultra-condensed typography with scroll-choreographed animations, a custom **3D geodesic icosphere canvas**, and silky **Lenis** smooth scrolling across **Monitor, Notebook, and Mobile** viewports.

### Key Highlights

- **🌐 3D Geodesic Icosphere Canvas**: Custom perspective 3D Canvas (`162` vertices, `320` triangles) that opens in the Hero as a floating constellation with **16 monochrome tech logos**, morphing into glowing dots and assembling into a rotating 3D sphere on scroll.
- **🎬 Pinned Hero Portal**: Scroll-scrubbed tilted portrait that un-rotates, zooms out, transitions from high-contrast B&amp;W to original color, and parts monumental `RAMIRO / LACCI.` display typography.
- **🎞️ Sticky Horizontal Projects Gallery**: Scroll-linked horizontal track starting on **Featured** works with dynamic category filters (`layoutId`), colossal scrolling backdrop typography, scroll-velocity skew, internal image parallax, and an animated **Case Study Modal**.
- **♾️ Dual Opposing Skills Marquee**: Continuous GPU-composited marquee rows paired with an architectural icon matrix.
- **💻 Interactive VS Code Simulator**: Fixed-height TypeScript editor with One Dark Pro syntax highlighting synced to each Service card.
- **🌍 Bilingual (ES / EN) &amp; Dual Mail Flow**: Real-time language switching via `react-i18next`, plus `EmailJS` (notification + autoresponder) with `Web3Forms` fallback.
- **📐 Tailored 3-Tier Responsiveness**: Dedicated scaling rules for large monitors (`>1560px`), notebooks (`992px–1560px`), and mobile (`<=991px`) with a right-side slide-in drawer and `prefers-reduced-motion` support.

---

## 🎨 Design System (60 / 30 / 10)

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| **60% Base** | Thunder Grey | `#232529` / `#1A1C20` | Canvas background, surfaces &amp; depth |
| **30% Structure** | Moonlight Silver | `#C5C9CE` / `#F4F6F8` | Body copy, hairlines &amp; high-contrast display |
| **10% Accent** | Electric Aqua | `#00E1F0` | Primary CTAs, active indicators &amp; 3D sphere highlights |
| **Typography** | Display / Body / Mono | `Big Shoulders Display` · `Outfit` · `JetBrains Mono` | Monumental editorial hierarchy |

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core** | React 19, TypeScript 5.9, Vite 7 |
| **Motion &amp; Scroll** | Motion (`motion/react`), Lenis Smooth Scroll, Custom 3D Canvas |
| **Internationalization** | `i18next`, `react-i18next` (ES / EN) |
| **Contact &amp; Delivery** | `@emailjs/browser`, Web3Forms fallback, Netlify |
| **Icons &amp; Styling** | Lucide React, Boxicons, Custom CSS Design System |

---

## 📂 Project Structure

```text
Portfolio/
├── public/
│   ├── cv_pdf/               # CV PDF with clean metadata (CV-Ramiro-Lacci.pdf)
│   ├── images/               # Project preview screenshots
│   ├── logo/                 # Brand logo assets
│   └── profile_photo/        # Hero editorial portrait
├── src/
│   ├── components/           # Navbar, Hero, Skills, Services, CodeEditorSimulator, Projects, Contact, TechIcon
│   ├── motion/               # AmbientBackground (3D Sphere), SmoothScroll, SectionTransition, Magnetic, Reveal, ScrollProgress, presets
│   ├── constants.ts          # Projects, skills, social & contact configuration
│   ├── i18n.ts               # i18next initialization
│   ├── index.css             # 60/30/10 editorial design system & 3-tier responsive layers
│   ├── translations_en.json  # English catalog
│   └── translations_es.json  # Spanish catalog
├── README_assets/            # Documentation gallery screenshots
└── netlify.toml              # Netlify build, SPA redirects & cache headers
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v20+`
- **pnpm** (recommended, matches Netlify config) or `npm`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/ramirolacci/Portfolio.git
cd Portfolio

# 2. Install dependencies
pnpm install

# 3. Configure environment variables (optional for EmailJS)
cp .env.example .env

# 4. Run dev server
pnpm run dev

# 5. Build for production
pnpm run build
```

---

## 📬 Contact &amp; Links

<div align="center">

[![Portfolio](https://img.shields.io/badge/Portfolio-00E1F0?style=for-the-badge&logo=netlify&logoColor=111317)](https://ramirolacci-portfolio.netlify.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-232529?style=for-the-badge&logo=linkedin&logoColor=00E1F0)](https://www.linkedin.com/in/ramiro-lacci-20386026a/)
[![GitHub](https://img.shields.io/badge/GitHub-232529?style=for-the-badge&logo=github&logoColor=C5C9CE)](https://github.com/ramirolacci)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-232529?style=for-the-badge&logo=whatsapp&logoColor=00E1F0)](https://wa.me/5493876117799?text=Hola%20Ramiro%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20charlar%20sobre%20un%20proyecto%20o%20propuesta.)

<br />

Designed &amp; engineered by **Ramiro Lacci** · Argentina

</div>

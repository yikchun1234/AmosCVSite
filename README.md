<div align="center">
  <h1>AMOS.TAN // PORTFOLIO_OS</h1>
  <p><i>A cursor-built, bilingual, mission-control themed interactive portfolio — pure HTML, CSS and Vanilla JavaScript.</i></p>

  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS">
  <img src="https://img.shields.io/badge/Zero--Build-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="Zero Build">

  <br>

  <img src="https://img.shields.io/badge/Theme-SIGNAL_/_Acid--Lime-C6FF2E?style=for-the-badge" alt="SIGNAL theme">
  <img src="https://img.shields.io/badge/Cursor--Built-Animation-5A0FC8?style=for-the-badge" alt="Cursor built">
  <img src="https://img.shields.io/badge/Bilingual-EN_/_中文-1572B6?style=for-the-badge" alt="Bilingual">
  <img src="https://img.shields.io/badge/Responsive-Mobile_First-5A0FC8?style=for-the-badge" alt="Responsive">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License">

  <br><br>

  <img src="https://img.shields.io/github/last-commit/yikchun1234/AmosCVSite?style=for-the-badge" alt="Last Commit">
  <img src="https://img.shields.io/github/repo-size/yikchun1234/AmosCVSite?style=for-the-badge" alt="Repo Size">
</div>

---

## Overview

A personal portfolio rebuilt as a **mission-control console** — dark surfaces (`#0b0d0a`) with a single acid-lime signal accent (`#c6ff2e`). Its signature feature is a **cursor-built page**: one main cursor spawns small worker agents that literally *type the text, trace the boxes, and draw the decorations* of each section as it enters the viewport, then retract back into a single cursor.

Everything is driven by one `DATA` object in `app.js` — copy, experience, projects, skills, certifications and commands all live in one place.

No frameworks, no build step, no dependencies. Open `index.html` and it runs.

---

## Core Features

- **Cursor-Built Animation:** An `IntersectionObserver` queues elements as they enter the viewport; worker cursors are assigned one element each and type / trace / draw it in real time on an HTML5 canvas overlay. The build is time-driven, so it finishes even if you stop scrolling. Sections scrolled past are revealed instantly so navigation never stalls.
- **Bilingual Interface:** Switch between English and 中文 instantly with no reload. All copy is keyed through `DATA.i18n`.
- **Command Palette:** Press `Ctrl/Cmd + K` (or click the HUD trigger) to search and run commands — jump to any section, open LinkedIn / GitHub, or copy the email. Arrow keys navigate, `Enter` runs, `Esc` closes.
- **Boot Sequence:** A short terminal-style boot animation initializes the system before the page builds.
- **Live HUD:** Sticky header with the AMOS.TAN brand, a live clock (MY time), progress rail navigation, and language toggle.
- **Skill Radar & Counts:** Animated proficiency scan (canvas radar), animated stat counters and language bars.
- **Themed Details:** Custom acid-lime scrollbar, selection color, HUD grid backdrop, telemetry readouts and status indicators.
- **Mobile-First & Responsive:** Collapsible hamburger nav, reduced cursor pool on touch devices, and graceful degradation for reduced-motion users (content reveals immediately).

---

## Portfolio Sections

| Section | Nav label | Content |
| --- | --- | --- |
| 1. Boot / Hero | `BOOT` | Intro, rotating role titles, live telemetry readout, CTAs |
| 2. Experience | `LOGS` | Career timeline (SF Express, Sense Embroidery, MAP, and more) |
| 3. Projects | `BUILDS` | Selected work — public repositories with source links, private projects marked `PRIVATE` |
| 4. Skills | `STACK` | Categorized capability matrix + proficiency radar |
| 5. About | `PROFILE` | Profile, stats, education, certifications, languages |
| 6. Contact | `UPLINK` | Email (one-click copy), LinkedIn, GitHub |

---

## Zero-Build Setup

This site needs no backend, npm packages, or build tools.

1. Clone or download the repository.
2. Open `index.html` in any modern browser — or serve the folder statically.
3. Deploy by pointing GitHub Pages, Cloudflare Pages, or Vercel at the repository root (the entry file is `index.html`).

### Customizing

All editable content lives in the `DATA` object at the top of `app.js`:

- `DATA.meta` — name, years, uptime, counts
- `DATA.i18n` — every bilingual string
- `DATA.nav` / `DATA.commands` — navigation and command palette entries
- `DATA.experience` / `DATA.projects` / `DATA.skills` / `DATA.education` / `DATA.certifications` — profile content

Theme colors are CSS variables in `styles.css` (`:root`), with `--signal` as the single accent.

---

## License & Usage

* **Personal Portfolio Template:** You're welcome to fork and adapt this layout for your own portfolio.
* **Forks & Attribution:** If you use this code as a base, replace all personal data (experience, education, links, certifications) with your own and provide proper attribution to the original author (Amos) with a link back to this repository.

---

<div align="center">
  <b>Designed and Developed by Amos</b><br>
  <i>AI Implementation Strategist & Data Engineer</i>
</div>

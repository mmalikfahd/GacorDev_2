# AGENTS.md — portofolio2

## What this repo is

A personal portfolio SPA built with ReactJS + Vite for the Ujian Praktik Akhir Semester (24–31 Mei 2026).

## Tech stack

- **Vite** — build tool
- **React 19** — UI library
- **react-router-dom** — client-side SPA routing
- **Vanilla CSS** — no Tailwind/Bootstrap, each component/page has its own `.css` file
- **CDN**: Three.js (WebGL shader), Feather Icons, Font Awesome

## Architecture

```
src/
├── main.jsx           # Entry point with BrowserRouter
├── App.jsx            # Layout + Routes
├── App.css            # Global styles & keyframes
├── components/        # Reusable: Navbar, Footer
│   ├── Navbar.jsx/css
│   └── Footer.jsx/css
├── pages/             # SPA pages: Home, About, Project, Contact
│   ├── Home.jsx/css
│   ├── About.jsx/css
│   ├── Project.jsx/css
│   └── Contact.jsx/css
└── data/              # Static hardcoded data arrays
    ├── skills.js
    ├── projects.js
    ├── contacts.js
    └── socials.js
```

## Routing

| Path | Page | Key features |
|---|---|---|
| `/` | Home | Hero + WebGL shader + glass buttons |
| `/about` | About | Profile bio + skills grid (.map) |
| `/project` | Project | Project cards (.map from Array of Objects) |
| `/contact` | Contact | Contact cards + form (useState + localStorage guestbook) |

## Requirements met

- [x] No Tailwind/Bootstrap — vanilla CSS only
- [x] No external API fetch — all data hardcoded
- [x] react-router-dom for SPA routing
- [x] .map() for project data rendering
- [x] useState for form input handling
- [x] localStorage for guestbook persistence
- [x] VIBECODING_JOURNAL.md included
- [x] Vercel-ready (vercel.json with rewrites)

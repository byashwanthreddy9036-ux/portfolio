# Yashwanth Reddy Boreddy — Portfolio

Production-grade personal portfolio for **Yashwanth Reddy Boreddy**, Backend-Focused Full Stack Engineer.

## Tech Stack

| Layer        | Technology                              |
|--------------|----------------------------------------|
| Framework    | React + Vite 8                         |
| Styling      | Tailwind CSS v3                         |
| Motion       | Framer Motion                           |
| Routing      | React Router v7 (createBrowserRouter)  |
| Icons        | Lucide React + custom SVG social icons |
| Fonts        | Inter Variable + JetBrains Mono Variable |

## Project Structure

```
src/
├── animations/         # Framer Motion variant library
│   └── variants.js
├── assets/
│   └── icons/         # Custom SVG components (social icons)
├── components/
│   ├── layout/        # RootLayout, Footer
│   ├── navigation/    # Navbar, CommandPalette
│   └── ui/            # Badge, Button, Card, Divider, SectionLabel, StatusDot, TerminalPanel
├── data/              # Single source of truth data layer
│   ├── experience.js  # Work history (impact-driven narratives)
│   ├── notes.js       # Engineering notes metadata
│   ├── profile.js     # Core identity, social links
│   ├── projects.js    # Projects + coming soon
│   └── skills.js      # Tech stack categorized
├── lib/
│   └── utils.js       # cn(), utility functions
├── pages/             # Route-level components (lazy-loaded)
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── EngineeringNotes.jsx
│   ├── Experience.jsx
│   ├── Home.jsx
│   ├── NoteDetail.jsx
│   ├── NotFound.jsx
│   ├── Projects.jsx
│   └── Resume.jsx
└── styles/
    └── globals.css    # Design tokens, base styles, utility components
```

## Pages

| Route                        | Page               |
|------------------------------|--------------------|
| `/`                          | Home / Hero        |
| `/about`                     | About + Stack      |
| `/experience`                | Engineering Timeline |
| `/projects`                  | Projects           |
| `/engineering-notes`         | Notes Index        |
| `/engineering-notes/:slug`   | Note Detail        |
| `/resume`                    | PDF Viewer         |
| `/contact`                   | Contact Form       |

## Getting Started

```bash
npm install
npm run dev       # Development
npm run build     # Production build
npm run preview   # Preview build
```

## Key Features

- **Command Palette** — `Ctrl+K` / `Cmd+K`
- **Route-level code splitting** — lazy loading per page
- **Reduced Motion** — `prefers-reduced-motion` support
- **Full accessibility** — semantic HTML, ARIA, keyboard nav
- **SEO** — OG tags, sitemap, robots.txt
- **Resume** — PDF viewer + downloadable

## Content Updates

All content is data-driven. Edit files in `src/data/`:

- `profile.js` — identity, links, availability
- `experience.js` — work history
- `skills.js` — tech stack
- `projects.js` — projects
- `notes.js` — engineering notes metadata

## Deployment

**Vercel (recommended):** Connect repo, set output to `dist`.

**Netlify:** Build command `npm run build`, publish dir `dist`.
Add `public/_redirects`:
```
/*  /index.html  200
```

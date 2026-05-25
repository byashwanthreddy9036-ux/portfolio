# CLAUDE.md — Portfolio Codebase Guide

## Project Overview

Personal portfolio for Yashwanth Reddy Boreddy — Backend-Focused Full Stack Engineer.
Built with React + Vite + Tailwind CSS + Framer Motion.

## Commands

```bash
npm run dev      # Start dev server (port 5173)
npm run build    # Production build to dist/
npm run preview  # Preview dist/ locally
npm run lint     # ESLint check
```

## Architecture

### Data Layer (`src/data/`)
Single source of truth. All content derives from these files.
- `profile.js` — name, title, contact, social links, availability
- `experience.js` — work history with impact metrics and system breakdowns
- `skills.js` — categorized tech stack + core strengths
- `projects.js` — public projects + coming-soon pipeline
- `notes.js` — engineering notes metadata (content in NoteDetail.jsx)

### Component System

**UI Primitives** (`src/components/ui/`):
- `Badge` — status/tech tag variants
- `Button` — primary/secondary/ghost/outline variants with Framer motion
- `Card`, `CardHeader`, `CardBody`, `CardFooter` — surface card system
- `SectionLabel` — monospace label with accent line
- `StatusDot` — animated availability indicator
- `TerminalPanel`, `TerminalLine`, `TerminalCursor` — terminal-aesthetic panels
- `Divider` — separator with optional label

**Layout** (`src/components/layout/`):
- `RootLayout` — provides Navbar, CommandPalette, Footer, page transitions
- `Footer` — navigation links, social, availability status

**Navigation** (`src/components/navigation/`):
- `Navbar` — fixed, blur-on-scroll, active route indicator, mobile menu
- `CommandPalette` — Ctrl+K, keyboard-navigable, route + external commands

### Routing
`createBrowserRouter` with nested routes under `RootLayout`.
All pages are lazy-loaded via `React.lazy` + `Suspense`.

### Motion System (`src/animations/variants.js`)
Centralized Framer Motion variants.
- Never use `spring` type — use `ease` with `cubic-bezier(0.16, 1, 0.3, 1)` ("premium")
- `staggerContainer(stagger, delayChildren)` — wraps stagger groups
- `staggerItem` — child reveal
- `heroText(delay)` — hero section text reveals
- `commandPalette` — palette overlay + panel variants
- `pageTransition` — applied in RootLayout AnimatePresence

### Design Tokens
CSS custom properties in `globals.css`. Tailwind theme in `tailwind.config.js`.

Key values:
- Background: `#0a0a0b` (`surface-0`)
- Accent: `#00e86a` (`accent.DEFAULT`)
- Font primary: `InterVariable`
- Font mono: `JetBrains MonoVariable`

## Important Notes

### Social Icons
Lucide-react does NOT include `Github` or `Linkedin` icons.
Use `GithubIcon` / `LinkedinIcon` from `src/assets/icons/SocialIcons.jsx`.

### Tailwind Custom Classes
`duration-250` doesn't exist in Tailwind — use `duration-200` or `duration-300`.
`ease-premium` is a custom easing defined in `tailwind.config.js`.

### Vite 8 Compat
`minify: 'esbuild'` is deprecated — use `minify: true` (uses OXC).
`manualChunks` must be a function, not an object.

## Content Update Guide

### Adding a New Experience
Edit `src/data/experience.js`. Add to `experiences` array:
```js
{
  id, company, role, type, period, location, current,
  stack: [], headline, narrative,
  achievements: [{ metric, label, description }],
  systems: [],
}
```

### Adding a New Note
1. Add metadata to `src/data/notes.js`
2. Add content to `noteContent` object in `src/pages/NoteDetail.jsx`

### Adding a New Project
Edit `src/data/projects.js`. Add to `projects` or `comingSoon` array.

## Performance Notes

- Route-level code splitting keeps initial bundle small
- Framer Motion is in its own `motion` chunk (43kb gzipped)
- Vendor (React/ReactDOM) is ~60kb gzipped
- All pages are <10kb gzipped individually

## Accessibility

- Skip-to-content link in `index.html`
- All interactive elements have `focus-visible:outline-accent`
- `prefers-reduced-motion` handled via CSS (`@media (prefers-reduced-motion: reduce)`)
- `role`, `aria-label`, `aria-expanded`, `aria-current` on navigation
- Semantic HTML: `header`, `main`, `footer`, `nav`, `section`, `article`

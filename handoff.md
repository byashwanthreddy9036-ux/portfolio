# Handoff Document — Portfolio v1.0

## What Was Built

A complete production-grade personal portfolio for Yashwanth Reddy Boreddy.

**Live pages:**
- `/` — Hero with terminal system panel, engineering metrics, experience preview, stack summary
- `/about` — Engineering principles, tooling philosophy, strengths, full stack breakdown
- `/experience` — Expandable timeline cards with metrics, systems, and tech stack
- `/projects` — Completed + coming-soon project cards
- `/engineering-notes` — MDX-ready notes index with tag filtering (3 published notes)
- `/engineering-notes/:slug` — Note detail with inline content
- `/resume` — PDF viewer + download
- `/contact` — Contact form with validation (Resend-ready)
- `*` — 404 page with terminal aesthetic

## Design Decisions

**Color:** Near-black graphite surfaces (`#0a0a0b`) with terminal-green accent (`#00e86a`).
Chosen to feel like developer tooling (Vercel/Railway/Linear aesthetic) rather than generic portfolio.

**Typography:** Inter Variable for readability at scale; JetBrains Mono for terminal/code elements.
All code elements use mono — badge labels, timestamps, metrics, terminal lines.

**Motion:** All animations use `cubic-bezier(0.16, 1, 0.3, 1)` — fast arrival, no overshoot.
Reduced motion respected via CSS media query.

**Command Palette:** Ctrl+K opens navigation + external links. Keyboard-complete.

**Terminal Panel:** Hero right-side panel conveys engineering identity without being gimmicky.
System metrics, role data, and stack shown as a live terminal session.

## Content Architecture

Data lives in `src/data/`. All pages are data-driven — zero hardcoded content in JSX.

Experience entries are **narratives, not bullet dumps.** Each has:
- `headline` — one-line impact summary (always visible, even collapsed)
- `narrative` — context paragraph
- `achievements` — three metric cards
- `systems` — bullet list of what was built

## What Needs Attention Next

### 1. Contact Form Backend
Currently simulates success after 1.5s. Replace with Resend API call:

```js
// In Contact.jsx handleSubmit:
const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
```

Set up a Vercel serverless function or Resend direct API.

### 2. GitHub Integration (Optional)
The brief called for a contribution graph. This was not implemented to avoid:
- GitHub API rate limits
- Third-party service dependencies
- Unnecessary complexity on the first version

**Recommended approach when ready:**
```js
// Cached fetch in a hook
const useGitHubStats = () => {
  const [stats, setStats] = useState(null)
  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then(r => r.json())
      .then(setStats)
  }, [])
  return stats
}
```

Add to About or Home page once implemented.

### 3. Engineering Notes Content
3 notes have published status with inline content in `NoteDetail.jsx`.
2 are marked `draft` — they show in the index but redirect back on direct access.

To add content to a draft:
1. Change `status: 'draft'` to `status: 'published'` in `src/data/notes.js`
2. Add `'your-slug': { body: '...' }` to `noteContent` in `NoteDetail.jsx`

### 4. Project Links
GitHub links in `projects.js` point to the profile root.
Update individual project `github` fields to actual repo URLs when they go public.

### 5. OG Image
`/og-image.png` is referenced in `index.html` but doesn't exist.
Create a 1200×630 dark image with name and title for social previews.

### 6. Domain
Update `seo.siteUrl` in `profile.js` and `sitemap.xml` once the domain is live.

## Performance

Build output summary:
- Vendor (React/ReactDOM): ~189kb / ~60kb gzipped
- Motion (Framer Motion): ~133kb / ~43kb gzipped
- Icons (Lucide): separate chunk
- Fonts: Inter Variable + JetBrains Mono (variable — one file each)
- Each page: < 10kb gzipped

Target: Lighthouse 95+ Performance, 100 Accessibility, 100 SEO.

## Commit Plan

```
feat: initialize vite architecture with tailwind and framer motion
feat: implement design token system (globals.css + tailwind.config)
feat: build core ui component library (Badge, Button, Card, etc.)
feat: implement motion variant system (animations/variants.js)
feat: create data layer from resume (experience, skills, projects)
feat: build premium navbar with command palette
feat: implement cinematic hero section with terminal panel
feat: create about page with principles and stack breakdown
feat: build engineering timeline with expandable experience cards
feat: implement projects page with placeholder architecture
feat: create engineering notes system with tag filtering
feat: add note detail pages with inline content
feat: implement resume viewer with pdf embed
feat: build contact form with validation and Resend readiness
feat: add seo metadata, sitemap, robots.txt, og tags
feat: add accessibility (skip link, aria, semantic html, reduced motion)
feat: optimize bundle with route-level code splitting
```

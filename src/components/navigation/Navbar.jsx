import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Terminal, Zap } from 'lucide-react'
import { cn } from '../../lib/utils'
import { profile, navLinks } from '../../data/profile'
import { StatusDot } from '../ui/StatusDot'
import { navVariants } from '../../animations/variants'

export function Navbar({ onCommandPalette }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onCommandPalette?.()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onCommandPalette])

  return (
    <>
      <motion.header
        variants={navVariants}
        initial="initial"
        animate="animate"
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-surface-0/90 backdrop-blur-xl border-b border-border/60 shadow-elevation-1'
            : 'bg-transparent'
        )}
        style={{ height: 64 }}
        role="banner"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:outline-accent rounded-lg p-1"
            aria-label="Yashwanth Reddy Boreddy — Home"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center
                            group-hover:border-accent/40 group-hover:bg-surface-4 transition-all duration-200">
              <span className="font-mono text-xs font-bold text-accent">YR</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-semibold text-sm text-text-primary">{profile.nameShort}</span>
              <span className="block font-mono text-[10px] text-text-muted -mt-0.5">Backend Engineer</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'relative px-3.5 py-2 rounded-lg font-medium text-sm transition-all duration-200',
                    'focus-visible:outline-accent',
                    active
                      ? 'text-text-primary'
                      : 'text-text-muted hover:text-text-secondary hover:bg-surface-3/60'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 bg-surface-3 rounded-lg border border-border"
                      style={{ zIndex: -1 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Availability status */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-3/60 border border-border">
              <StatusDot active size="sm" />
              <span className="font-mono text-[11px] text-text-muted">Available</span>
            </div>

            {/* Command palette trigger */}
            <button
              onClick={onCommandPalette}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-3/60 border border-border
                         text-text-muted hover:text-text-secondary hover:bg-surface-4 hover:border-border-strong
                         transition-all duration-200 focus-visible:outline-accent"
              aria-label="Open command palette (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <kbd className="font-mono text-[10px] tracking-wider">⌘K</kbd>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-3
                         transition-all duration-200 focus-visible:outline-accent"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-surface-0/80 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-menu"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: '0%' }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-surface-1 border-l border-border flex flex-col md:hidden"
              aria-label="Mobile navigation"
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between p-5 border-b border-border">
                <div>
                  <span className="font-semibold text-text-primary">{profile.nameShort}</span>
                  <span className="block font-mono text-xs text-text-muted">Backend Engineer</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-3 focus-visible:outline-accent"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile links */}
              <div className="flex-1 p-4 space-y-1">
                {navLinks.map((link, i) => {
                  const active = location.pathname === link.path
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        to={link.path}
                        className={cn(
                          'flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200',
                          'focus-visible:outline-accent',
                          active
                            ? 'bg-surface-3 text-text-primary border border-border'
                            : 'text-text-muted hover:bg-surface-3/60 hover:text-text-secondary'
                        )}
                        aria-current={active ? 'page' : undefined}
                      >
                        {link.label}
                        {active && <Zap className="w-3.5 h-3.5 text-accent" />}
                      </Link>
                    </motion.div>
                  )
                })}
              </div>

              {/* Mobile footer */}
              <div className="p-5 border-t border-border">
                <div className="flex items-center gap-2 mb-4">
                  <StatusDot active size="sm" />
                  <span className="font-mono text-xs text-text-muted">{profile.availabilityText}</span>
                </div>
                <button
                  onClick={() => { setMenuOpen(false); onCommandPalette?.() }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-3 border border-border
                             text-text-secondary text-sm hover:bg-surface-4 transition-all focus-visible:outline-accent"
                >
                  <Terminal className="w-4 h-4 text-accent" />
                  <span>Command Palette</span>
                  <kbd className="ml-auto font-mono text-xs text-text-muted">⌘K</kbd>
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

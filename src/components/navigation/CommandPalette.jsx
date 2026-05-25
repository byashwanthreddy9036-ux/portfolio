import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Terminal, Home, User, Briefcase, Folder, FileText,
  Mail, Download, ArrowRight, Search, X
} from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../../assets/icons/SocialIcons'
import { cn } from '../../lib/utils'
import { commandPalette as variants } from '../../animations/variants'
import { profile } from '../../data/profile'

const commands = [
  { id: 'nav-home',       label: 'Go to Home',             icon: Home,       path: '/',                    type: 'navigate', shortcut: 'G H' },
  { id: 'nav-about',      label: 'Go to About',            icon: User,       path: '/about',               type: 'navigate', shortcut: 'G A' },
  { id: 'nav-experience', label: 'Go to Experience',       icon: Briefcase,  path: '/experience',          type: 'navigate', shortcut: 'G E' },
  { id: 'nav-projects',   label: 'Go to Projects',         icon: Folder,     path: '/projects',            type: 'navigate', shortcut: 'G P' },
  { id: 'nav-notes',      label: 'Go to Engineering Notes',icon: FileText,   path: '/engineering-notes',   type: 'navigate', shortcut: 'G N' },
  { id: 'nav-resume',     label: 'Go to Resume',           icon: FileText,   path: '/resume',              type: 'navigate', shortcut: 'G R' },
  { id: 'nav-contact',    label: 'Go to Contact',          icon: Mail,       path: '/contact',             type: 'navigate', shortcut: 'G C' },
  { id: 'ext-github',     label: 'Open GitHub',            icon: Github,     href: profile.githubUrl,      type: 'external' },
  { id: 'ext-linkedin',   label: 'Open LinkedIn',          icon: Linkedin,   href: profile.linkedinUrl,    type: 'external' },
  { id: 'ext-email',      label: 'Send Email',             icon: Mail,       href: `mailto:${profile.email}`, type: 'external' },
  { id: 'dl-resume',      label: 'Download Resume',        icon: Download,   href: '/Resume.pdf',          type: 'download' },
]

export function CommandPalette({ open, onClose }) {
  const [query, setQuery]     = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef              = useRef(null)
  const navigate              = useNavigate()

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  const execute = useCallback((cmd) => {
    onClose()
    if (cmd.type === 'navigate') {
      navigate(cmd.path)
    } else if (cmd.type === 'external' || cmd.type === 'download') {
      window.open(cmd.href, '_blank', 'noopener,noreferrer')
    }
  }, [navigate, onClose])

  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelected((s) => Math.min(s + 1, filtered.length - 1))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelected((s) => Math.max(s - 1, 0))
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        if (filtered[selected]) execute(filtered[selected])
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, filtered, selected, execute, onClose])

  useEffect(() => {
    setSelected(0)
  }, [query])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            variants={variants.overlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-surface-0/70 backdrop-blur-sm command-overlay"
            aria-hidden="true"
          />

          {/* Panel */}
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
            <motion.div
              variants={variants.panel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full max-w-xl bg-surface-2 border border-border rounded-2xl shadow-elevation-4 overflow-hidden pointer-events-auto"
              role="dialog"
              aria-label="Command palette"
              aria-modal="true"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                <Search className="w-4 h-4 text-text-muted shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-text-primary text-sm placeholder:text-text-muted outline-none"
                  aria-label="Command search"
                />
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-3 transition-all"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto thin-scrollbar" role="listbox" aria-label="Commands">
                {filtered.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <Terminal className="w-8 h-8 text-text-muted mx-auto mb-2" />
                    <p className="font-mono text-sm text-text-muted">No commands found</p>
                  </div>
                ) : (
                  <div className="py-2">
                    {/* Group: Navigation */}
                    {filtered.some(c => c.type === 'navigate') && (
                      <>
                        <div className="px-4 py-1.5">
                          <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase">Navigation</span>
                        </div>
                        {filtered.filter(c => c.type === 'navigate').map((cmd, i) => (
                          <CommandItem
                            key={cmd.id}
                            cmd={cmd}
                            active={filtered.indexOf(cmd) === selected}
                            onClick={() => execute(cmd)}
                          />
                        ))}
                      </>
                    )}
                    {/* Group: External */}
                    {filtered.some(c => c.type !== 'navigate') && (
                      <>
                        <div className="px-4 py-1.5 mt-1">
                          <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase">Actions</span>
                        </div>
                        {filtered.filter(c => c.type !== 'navigate').map((cmd) => (
                          <CommandItem
                            key={cmd.id}
                            cmd={cmd}
                            active={filtered.indexOf(cmd) === selected}
                            onClick={() => execute(cmd)}
                          />
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-surface-1/50">
                <span className="font-mono text-[10px] text-text-muted">
                  {filtered.length} command{filtered.length !== 1 ? 's' : ''}
                </span>
                <div className="flex items-center gap-3">
                  {[['↑↓', 'navigate'], ['↵', 'select'], ['esc', 'close']].map(([key, label]) => (
                    <span key={key} className="flex items-center gap-1">
                      <kbd className="font-mono text-[10px] px-1.5 py-0.5 bg-surface-3 border border-border rounded text-text-muted">{key}</kbd>
                      <span className="font-mono text-[10px] text-text-muted">{label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

function CommandItem({ cmd, active, onClick }) {
  const Icon = cmd.icon
  return (
    <button
      onClick={onClick}
      role="option"
      aria-selected={active}
      className={cn(
        'w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-100',
        active ? 'bg-surface-3 text-text-primary' : 'text-text-secondary hover:bg-surface-3/60'
      )}
    >
      <Icon className={cn('w-4 h-4 shrink-0', active ? 'text-accent' : 'text-text-muted')} />
      <span className="text-sm flex-1">{cmd.label}</span>
      <div className="flex items-center gap-2">
        {cmd.shortcut && (
          <span className="font-mono text-[10px] text-text-muted">{cmd.shortcut}</span>
        )}
        {active && <ArrowRight className="w-3 h-3 text-accent" />}
      </div>
    </button>
  )
}

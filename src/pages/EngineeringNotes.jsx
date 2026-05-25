import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Tag, BookOpen, PenTool } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { notes } from '../data/notes'
import { staggerContainer, staggerItem, scaleIn } from '../animations/variants'

const allTags = [...new Set(notes.flatMap((n) => n.tags))].sort()

function NoteCard({ note, featured }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`bg-surface-2 border border-border rounded-2xl overflow-hidden shadow-card
                  hover:bg-surface-3 hover:border-border-strong hover:shadow-elevation-2
                  transition-all duration-250 flex flex-col
                  ${featured ? 'md:col-span-2' : ''}`}
    >
      <div className="p-6 flex flex-col flex-1">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={note.status === 'published' ? 'success' : 'warning'} dot>
            {note.status === 'published' ? 'Published' : 'Draft'}
          </Badge>
          {featured && <Badge variant="accent">Featured</Badge>}
        </div>

        {/* Title */}
        <h2 className="font-bold text-text-primary text-base leading-snug mb-3">
          {note.title}
        </h2>

        {/* Description */}
        <p className="text-text-muted text-sm leading-relaxed mb-4 flex-1">
          {note.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-accent/70 bg-accent/5 border border-accent/10 px-2 py-0.5 rounded-full"
            >
              # {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-text-muted">{note.date}</span>
            <span className="w-px h-3 bg-border" />
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-text-muted" />
              <span className="font-mono text-[11px] text-text-muted">{note.readingTime}</span>
            </div>
          </div>
          {note.status === 'published' ? (
            <Link
              to={`/engineering-notes/${note.slug}`}
              className="flex items-center gap-1 font-mono text-xs text-accent hover:text-accent-dim
                         transition-colors duration-200 focus-visible:outline-accent rounded"
            >
              Read <ArrowRight className="w-3 h-3" />
            </Link>
          ) : (
            <span className="font-mono text-xs text-text-muted">Coming soon</span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function EngineeringNotes() {
  const [activeTag, setActiveTag] = useState(null)

  const filtered = activeTag
    ? notes.filter((n) => n.tags.includes(activeTag))
    : notes

  const publishedCount = notes.filter((n) => n.status === 'published').length

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">

      {/* Header */}
      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="visible"
        className="mb-16"
      >
        <motion.div variants={staggerItem}>
          <SectionLabel className="mb-4">Engineering Notes</SectionLabel>
        </motion.div>
        <motion.h1 variants={staggerItem} className="text-headline text-text-primary mb-5">
          Technical Writing
        </motion.h1>
        <motion.p variants={staggerItem} className="text-text-secondary text-lg leading-relaxed max-w-2xl">
          Architecture notes, backend patterns, and system design thinking.
          Short, dense, signal-high writing from things actually built.
        </motion.p>

        <motion.div variants={staggerItem} className="flex items-center gap-4 mt-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-text-muted" />
            <span className="font-mono text-sm text-text-muted">{publishedCount} published</span>
          </div>
          <span className="w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <PenTool className="w-4 h-4 text-text-muted" />
            <span className="font-mono text-sm text-text-muted">{notes.length - publishedCount} drafts</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Tag filter */}
      <motion.div
        variants={staggerContainer(0.04)}
        initial="hidden"
        animate="visible"
        className="mb-8"
      >
        <motion.div variants={staggerItem} className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-200
                        focus-visible:outline-accent
                        ${!activeTag
                          ? 'bg-surface-3 border-border text-text-primary'
                          : 'border-border text-text-muted hover:bg-surface-3 hover:text-text-secondary'
                        }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-200
                          focus-visible:outline-accent
                          ${activeTag === tag
                            ? 'bg-accent/10 border-accent/30 text-accent'
                            : 'border-border text-text-muted hover:bg-surface-3 hover:text-text-secondary'
                          }`}
            >
              # {tag}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Notes grid */}
      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-4 mb-16"
      >
        {filtered.map((note) => (
          <NoteCard key={note.id} note={note} featured={note.featured && !activeTag} />
        ))}
      </motion.div>

      {/* MDX Architecture note */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-surface-2 border border-border rounded-2xl p-8 shadow-card"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">MDX-Powered Content System</h3>
            <p className="text-text-muted text-sm leading-relaxed max-w-2xl mb-4">
              Notes are written in MDX — full component support inside markdown.
              Architecture is built for scale: future notes publish automatically,
              tags are indexed at build time, and the system supports embedded code blocks,
              diagrams, and callouts.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['MDX', 'React', 'Vite', 'File-based routing'].map((t) => (
                <Badge key={t} variant="default">{t}</Badge>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

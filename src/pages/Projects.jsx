import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight, Clock, Layers, Lock } from "lucide-react"
import { GithubIcon as Github } from "../assets/icons/SocialIcons"
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { projects, comingSoon } from '../data/projects'
import { staggerContainer, staggerItem, scaleIn } from '../animations/variants'

const statusConfig = {
  completed:    { label: 'Completed',    variant: 'success' },
  'in-progress':{ label: 'In Progress',  variant: 'warning' },
  planned:      { label: 'Planned',      variant: 'info' },
}

function ProjectCard({ project }) {
  const status = statusConfig[project.status]

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card
                 hover:bg-surface-3 hover:border-border-strong hover:shadow-elevation-2
                 transition-all duration-250 flex flex-col"
    >
      {/* Top */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={status.variant} dot>{status.label}</Badge>
          <Badge variant="default">{project.type}</Badge>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-4
                         transition-all duration-200 focus-visible:outline-accent"
              aria-label={`GitHub: ${project.title}`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-4
                         transition-all duration-200 focus-visible:outline-accent"
              aria-label={`Live demo: ${project.title}`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h2 className="font-bold text-text-primary text-base mb-2 leading-snug">{project.title}</h2>

      {/* Description */}
      <p className="text-text-muted text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

      {/* Highlights */}
      {project.highlights && (
        <ul className="space-y-1.5 mb-4" role="list">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span className="font-mono text-accent/60 text-xs mt-0.5 shrink-0">—</span>
              <span className="text-text-muted text-xs leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Stack */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.stack.map((tech) => (
          <Badge key={tech} variant="default">{tech}</Badge>
        ))}
      </div>

      {/* Year */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <span className="font-mono text-[11px] text-text-muted">{project.year}</span>
        <div className="flex gap-1">
          {project.tags?.slice(0, 3).map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-text-muted"># {tag}</span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

function ComingSoonCard({ project }) {
  const status = statusConfig[project.status]

  return (
    <motion.div
      variants={staggerItem}
      className="bg-surface-2 border border-border border-dashed rounded-2xl p-6 shadow-card relative overflow-hidden"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-surface-0/20" aria-hidden="true" />

      <div className="relative">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={status.variant} dot>{status.label}</Badge>
            <Badge variant="default">{project.type}</Badge>
          </div>
          <Lock className="w-4 h-4 text-text-muted" />
        </div>

        <h3 className="font-bold text-text-primary text-base mb-2">{project.title}</h3>
        <p className="text-text-muted text-sm leading-relaxed mb-4">{project.teaser}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="default">{tech}</Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-border">
          <Clock className="w-3.5 h-3.5 text-text-muted" />
          <span className="font-mono text-[11px] text-text-muted">ETA: {project.eta}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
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
          <SectionLabel className="mb-4">Projects</SectionLabel>
        </motion.div>
        <motion.h1 variants={staggerItem} className="text-headline text-text-primary mb-5">
          Engineering Work
        </motion.h1>
        <motion.p variants={staggerItem} className="text-text-secondary text-lg leading-relaxed max-w-2xl">
          CLI tools, backend systems, and platform infrastructure.
          Public projects ship with production-grade patterns — auth, validation, error handling.
        </motion.p>
      </motion.div>

      {/* Live projects */}
      <motion.section
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="visible"
        className="mb-16"
        aria-labelledby="projects-live-title"
      >
        <motion.div variants={staggerItem} className="mb-6">
          <SectionLabel className="mb-2">Public</SectionLabel>
          <h2 id="projects-live-title" className="text-title text-text-primary">
            Completed Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <motion.div variants={staggerItem} className="mt-6">
          <a
            href="https://github.com/byashwanthreddy9036-ux"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors duration-200"
          >
            <Github className="w-4 h-4" />
            <span className="font-mono">View all on GitHub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </motion.section>

      {/* Coming soon */}
      <motion.section
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="mb-16"
        aria-labelledby="projects-upcoming-title"
      >
        <motion.div variants={staggerItem} className="mb-6">
          <SectionLabel className="mb-2">Upcoming</SectionLabel>
          <h2 id="projects-upcoming-title" className="text-title text-text-primary">
            In Progress & Planned
          </h2>
          <p className="text-text-muted text-sm mt-2 max-w-lg">
            Systems being extracted from internship work and built into standalone, open-sourceable tools.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {comingSoon.map((project) => (
            <ComingSoonCard key={project.id} project={project} />
          ))}
        </div>
      </motion.section>

      {/* Architecture note */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-surface-2 border border-border rounded-2xl p-8 shadow-card"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">Architecture-First Approach</h3>
            <p className="text-text-muted text-sm leading-relaxed max-w-2xl">
              Every project here is built with the same discipline as production systems —
              clear module boundaries, consistent error handling, and documented API contracts.
              CLI tools are not toy projects; they are the fastest way to validate backend patterns in isolation.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ExternalLink, ArrowRight, GraduationCap, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Divider } from '../components/ui/Divider'
import { experiences, education } from '../data/experience'
import { staggerContainer, staggerItem, fadeUp } from '../animations/variants'
import { cn } from '../lib/utils'

function ExperienceCard({ exp, index }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <motion.article
      variants={staggerItem}
      className={cn(
        'bg-surface-2 border rounded-2xl overflow-hidden shadow-card transition-all duration-300',
        open ? 'border-border-strong' : 'border-border hover:border-border-strong'
      )}
    >
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-6 focus-visible:outline-accent"
        aria-expanded={open}
        aria-controls={`exp-content-${exp.id}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Company + current badge */}
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <h2 className="font-bold text-text-primary text-lg">{exp.company}</h2>
              {exp.current && (
                <Badge variant="accent" dot>Current</Badge>
              )}
              <Badge variant="default">{exp.type}</Badge>
            </div>
            {/* Role */}
            <div className="font-mono text-sm text-text-secondary mb-1">{exp.role}</div>
            {/* Period + location */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-text-muted">{exp.period}</span>
              <span className="w-px h-3 bg-border" />
              <span className="font-mono text-xs text-text-muted">{exp.location}</span>
            </div>
          </div>

          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="mt-1 shrink-0 text-text-muted"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>

        {/* Headline — always visible */}
        <p className="mt-4 text-text-secondary text-sm leading-relaxed">{exp.headline}</p>

        {/* Stack — always visible */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {exp.stack.slice(0, 6).map((tech) => (
            <Badge key={tech} variant="default">{tech}</Badge>
          ))}
          {!open && exp.stack.length > 6 && (
            <Badge variant="default">+{exp.stack.length - 6}</Badge>
          )}
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`exp-content-${exp.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-border pt-6">

              {/* Full stack */}
              <div className="mb-6">
                <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-2">Full Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <Badge key={tech} variant="default">{tech}</Badge>
                  ))}
                </div>
              </div>

              {/* Narrative */}
              <div className="mb-6">
                <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-3">Context</span>
                <p className="text-text-secondary text-sm leading-relaxed">{exp.narrative}</p>
              </div>

              {/* Achievements */}
              <div className="mb-6">
                <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-3">Impact</span>
                <div className="grid sm:grid-cols-3 gap-3">
                  {exp.achievements.map((a) => (
                    <div
                      key={a.label}
                      className="bg-surface-3 border border-border rounded-xl p-4 shadow-card"
                    >
                      <div className="font-mono text-accent text-sm font-bold mb-0.5">{a.metric}</div>
                      <div className="font-semibold text-text-primary text-xs mb-2">{a.label}</div>
                      <p className="font-mono text-[11px] text-text-muted leading-relaxed">{a.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Systems built */}
              <div>
                <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-3">Systems Built</span>
                <ul className="space-y-2" role="list">
                  {exp.systems.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="font-mono text-accent/60 text-xs mt-0.5 shrink-0">—</span>
                      <span className="text-text-secondary text-sm">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export default function Experience() {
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
          <SectionLabel className="mb-4">Experience</SectionLabel>
        </motion.div>
        <motion.h1 variants={staggerItem} className="text-headline text-text-primary mb-5">
          Engineering Timeline
        </motion.h1>
        <motion.p variants={staggerItem} className="text-text-secondary text-lg leading-relaxed max-w-2xl">
          Three internships across backend engineering, infrastructure, and full stack development.
          Each role focused on systems that run in production.
        </motion.p>
      </motion.div>

      {/* Experience cards */}
      <motion.section
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate="visible"
        className="space-y-4 mb-16"
        aria-labelledby="exp-section-title"
      >
        <h2 id="exp-section-title" className="sr-only">Work Experience</h2>

        {/* Timeline line — desktop */}
        <div className="hidden lg:block">
          {experiences.map((exp, i) => (
            <div key={exp.id} className="mb-4">
              <ExperienceCard exp={exp} index={i} />
            </div>
          ))}
        </div>

        {/* Mobile — simple stack */}
        <div className="lg:hidden space-y-4">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </motion.section>

      <Divider className="mb-16" />

      {/* Education */}
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        aria-labelledby="edu-title"
      >
        <motion.div variants={staggerItem} className="mb-8">
          <SectionLabel className="mb-3">Education</SectionLabel>
          <h2 id="edu-title" className="text-headline text-text-primary">
            Academic Background
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={staggerItem}
              className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card
                         hover:bg-surface-3 hover:border-border-strong transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-3 border border-border flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-text-muted" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-text-primary text-sm">{edu.institution}</h3>
                    {edu.current && <Badge variant="accent" dot>Current</Badge>}
                  </div>
                  <div className="font-mono text-xs text-text-secondary mb-1">{edu.degree}</div>
                  {edu.field && (
                    <div className="font-mono text-xs text-text-muted mb-2">{edu.field}</div>
                  )}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-text-muted">{edu.period}</span>
                    <span className="font-mono text-xs text-text-muted">{edu.location}</span>
                    {edu.cgpa && (
                      <>
                        <span className="w-px h-3 bg-border" />
                        <span className="font-mono text-xs text-accent">CGPA: {edu.cgpa}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Bottom CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 flex flex-col sm:flex-row items-center gap-4 justify-center"
      >
        <a href="/Resume.pdf" download>
          <Button variant="primary">Download Resume</Button>
        </a>
        <Link to="/contact">
          <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Get In Touch
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}

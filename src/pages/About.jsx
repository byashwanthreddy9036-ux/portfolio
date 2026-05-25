import { motion } from 'framer-motion'
import { Server, Shield, Box, GitBranch, Zap, Activity, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { skillCategories, coreStrengths } from '../data/skills'
import { profile } from '../data/profile'
import { staggerContainer, staggerItem, fadeUp } from '../animations/variants'

const iconMap = {
  shield:     Shield,
  layers:     Box,
  box:        Box,
  zap:        Zap,
  'git-branch': GitBranch,
  activity:   Activity,
  server:     Server,
}

const principles = [
  {
    label: 'Systems Before Features',
    body: 'A feature built on a fragile system is a liability. I architect from the infrastructure up — ensuring the foundation can carry the weight of what\'s built on it.',
  },
  {
    label: 'Interfaces Are Contracts',
    body: 'API design is about stability and trust. I treat every endpoint as a promise that downstream consumers depend on — versioned, documented, validated.',
  },
  {
    label: 'Security Is Not an Afterthought',
    body: 'Authentication, authorization, and input validation belong at the architectural layer — not retrofitted after the fact. JWT, OAuth, SSO are baseline infrastructure.',
  },
  {
    label: 'Containers as Environment Contracts',
    body: 'Docker is not a deployment trick — it is a reproducibility guarantee. Every service I build is containerized so it behaves identically from dev through production.',
  },
  {
    label: 'Automation Reduces Error Surface',
    body: 'Manual operational steps are where bugs live. CI/CD pipelines and workflow automation convert error-prone human processes into reliable, auditable machine operations.',
  },
  {
    label: 'Observability Is Production Discipline',
    body: 'A system you cannot observe is a system you cannot trust. Structured logging and health monitoring are built in — not added when something breaks.',
  },
]

const toolingPhilosophy = [
  { label: 'Primary language',       value: 'Python' },
  { label: 'Default API framework',  value: 'Django REST / FastAPI' },
  { label: 'Runtime for Node work',  value: 'Node.js + Express' },
  { label: 'Database preference',    value: 'PostgreSQL' },
  { label: 'Container runtime',      value: 'Docker + Compose' },
  { label: 'Reverse proxy',          value: 'Nginx' },
  { label: 'Workflow automation',    value: 'n8n' },
  { label: 'Monitoring tooling',     value: 'LibreNMS + SNMP' },
  { label: 'Version control',        value: 'Git' },
]

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">

      {/* ═══ PAGE HEADER ══════════════════════════════════════ */}
      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="visible"
        className="mb-16"
      >
        <motion.div variants={staggerItem}>
          <SectionLabel className="mb-4">About</SectionLabel>
        </motion.div>
        <motion.h1 variants={staggerItem} className="text-headline text-text-primary mb-5">
          Engineering Identity
        </motion.h1>
        <motion.p variants={staggerItem} className="text-text-secondary text-lg leading-relaxed max-w-2xl">
          Backend engineer focused on systems that scale reliably — clean APIs, robust authentication,
          containerized infrastructure, and workflow automation that eliminates operational friction.
        </motion.p>
      </motion.div>

      {/* ═══ CORE NARRATIVE ═══════════════════════════════════ */}
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="mb-20"
        aria-labelledby="narrative-title"
      >
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <motion.div variants={staggerItem}>
              <h2 id="narrative-title" className="text-title text-text-primary mb-5">
                How I Think About Engineering
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  I approach backend engineering as infrastructure work first — systems that other teams,
                  services, and users depend on. Before writing the first line of code, I map out
                  dependencies, define API contracts, and plan for failure modes.
                </p>
                <p>
                  My internship career has been deliberately backend and systems-focused: authentication
                  architectures at Synchroni, API gateways and monitoring at Codit, and full-stack
                  operations tooling at Sparklex. Each role has reinforced the same discipline —
                  write systems that hold under pressure.
                </p>
                <p>
                  On the frontend side, I build with React well enough to own the full feature lifecycle —
                  from database schema to UI state — without needing to hand off mid-implementation.
                  But my craft is in what runs behind the interface.
                </p>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div variants={staggerItem}>
              <h2 className="text-title text-text-primary mb-5">
                Operating Mindset
              </h2>
              {/* Tooling philosophy table */}
              <div className="bg-surface-2 border border-border rounded-2xl overflow-hidden shadow-card">
                <div className="px-5 py-3 border-b border-border bg-surface-3/40">
                  <span className="font-mono text-xs text-text-muted tracking-widest uppercase">Default Tooling</span>
                </div>
                <div className="divide-y divide-border">
                  {toolingPhilosophy.map((t) => (
                    <div key={t.label} className="flex items-center justify-between px-5 py-3">
                      <span className="font-mono text-xs text-text-muted">{t.label}</span>
                      <span className="font-mono text-xs text-accent">{t.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ═══ ENGINEERING PRINCIPLES ═══════════════════════════ */}
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="mb-20"
        aria-labelledby="principles-title"
      >
        <motion.div variants={staggerItem} className="mb-8">
          <SectionLabel className="mb-3">Principles</SectionLabel>
          <h2 id="principles-title" className="text-headline text-text-primary">
            Engineering Principles
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.label}
              variants={staggerItem}
              className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card
                         hover:bg-surface-3 hover:border-border-strong transition-all duration-200"
            >
              <div className="flex items-start gap-2 mb-3">
                <span className="font-mono text-[10px] text-accent/60 mt-1 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-semibold text-text-primary text-sm leading-snug">{p.label}</h3>
              </div>
              <p className="text-text-muted text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ STRENGTHS ════════════════════════════════════════ */}
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="mb-20"
        aria-labelledby="strengths-title"
      >
        <motion.div variants={staggerItem} className="mb-8">
          <SectionLabel className="mb-3">Strengths</SectionLabel>
          <h2 id="strengths-title" className="text-headline text-text-primary">
            Technical Strengths
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreStrengths.map((s) => {
            const Icon = iconMap[s.icon] || Server
            return (
              <motion.div
                key={s.label}
                variants={staggerItem}
                className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card
                           hover:bg-surface-3 hover:border-border-strong transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4
                                group-hover:bg-accent/15 transition-colors duration-200">
                  <Icon className="w-4.5 h-4.5 text-accent" style={{ width: '18px', height: '18px' }} />
                </div>
                <h3 className="font-semibold text-text-primary text-sm mb-2">{s.label}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* ═══ FULL STACK BREAKDOWN ═════════════════════════════ */}
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="mb-20"
        aria-labelledby="stack-title"
      >
        <motion.div variants={staggerItem} className="mb-8">
          <SectionLabel className="mb-3">Stack</SectionLabel>
          <h2 id="stack-title" className="text-headline text-text-primary">
            Complete Stack Breakdown
          </h2>
        </motion.div>

        <div className="space-y-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              variants={staggerItem}
              className="bg-surface-2 border border-border rounded-2xl overflow-hidden shadow-card
                         hover:border-border-strong transition-all duration-200"
            >
              <div className="flex items-center gap-3 px-5 py-4">
                {/* Color accent */}
                <div
                  className="w-2 h-8 rounded-full shrink-0"
                  style={{ background: cat.color }}
                />
                <span className="font-mono text-xs font-semibold text-text-secondary w-44 shrink-0">
                  {cat.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s.name}
                      className="font-mono text-[11px] text-text-secondary bg-surface-3 px-2.5 py-1 rounded-lg border border-border/50"
                    >
                      {s.name}
                      {s.note && <span className="text-text-muted ml-1">({s.note})</span>}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ CTA ══════════════════════════════════════════════ */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-4"
      >
        <Link to="/experience">
          <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
            View My Experience
          </Button>
        </Link>
        <Link to="/contact">
          <Button variant="secondary">
            Get In Touch
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}

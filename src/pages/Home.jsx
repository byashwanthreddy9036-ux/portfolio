import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download, Terminal, Server, Shield, Zap, GitBranch, Box, Activity } from "lucide-react"
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "../assets/icons/SocialIcons"
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { experiences } from '../data/experience'
import { skillCategories } from '../data/skills'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { StatusDot } from '../components/ui/StatusDot'
import { SectionLabel } from '../components/ui/SectionLabel'
import { TerminalPanel, TerminalLine, TerminalCursor } from '../components/ui/TerminalPanel'
import { staggerContainer, staggerItem, heroText, fadeUp, scaleIn } from '../animations/variants'

const iconMap = {
  shield:     Shield,
  server:     Server,
  zap:        Zap,
  'git-branch': GitBranch,
  box:        Box,
  activity:   Activity,
}

const systemMetrics = [
  { label: 'Internships',        value: '3',     unit: 'completed' },
  { label: 'Auth Systems Built', value: '3+',    unit: 'in production' },
  { label: 'Services Deployed',  value: '10+',   unit: 'containerized' },
  { label: 'Ops Automation',     value: '~50%',  unit: 'effort saved' },
]

const coreStack = [
  { name: 'Python', group: 'lang' },
  { name: 'Django / DRF', group: 'backend' },
  { name: 'FastAPI', group: 'backend' },
  { name: 'Node.js', group: 'backend' },
  { name: 'PostgreSQL', group: 'db' },
  { name: 'Docker', group: 'devops' },
  { name: 'JWT / OAuth', group: 'auth' },
  { name: 'n8n', group: 'automation' },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,232,106,0.07) 0%, transparent 60%)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* ═══ HERO ═══════════════════════════════════════════════ */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 lg:pt-28 lg:pb-24"
        aria-labelledby="hero-title"
      >
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 xl:gap-16 items-center">

          {/* Left — Identity */}
          <div>
            {/* Availability badge */}
            <motion.div
              variants={heroText(0)}
              initial="hidden"
              animate="visible"
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-surface-2 border border-border shadow-card">
                <StatusDot active size="sm" />
                <span className="font-mono text-xs text-text-secondary">{profile.availabilityText}</span>
                <span className="w-px h-3 bg-border" />
                <span className="font-mono text-xs text-text-muted">{profile.location}</span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              id="hero-title"
              variants={heroText(0.08)}
              initial="hidden"
              animate="visible"
              className="text-display text-text-primary mb-3"
            >
              {profile.nameShort}
              <span className="block text-text-muted">Boreddy</span>
            </motion.h1>

            {/* Title */}
            <motion.div
              variants={heroText(0.16)}
              initial="hidden"
              animate="visible"
              className="mb-5"
            >
              <span className="font-mono text-sm text-accent">{profile.title}</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={heroText(0.22)}
              initial="hidden"
              animate="visible"
              className="text-text-secondary text-lg leading-relaxed max-w-lg mb-8"
            >
              {profile.tagline}
              {' '}
              <span className="text-text-muted">
                Specialized in authentication systems, microservices, and containerized deployments.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={heroText(0.3)}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link to="/contact">
                <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Get In Touch
                </Button>
              </Link>
              <Link to="/experience">
                <Button variant="secondary">
                  View Experience
                </Button>
              </Link>
              <a href="/Resume.pdf" download>
                <Button variant="ghost" leftIcon={<Download className="w-4 h-4" />}>
                  Resume
                </Button>
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={heroText(0.38)}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4"
            >
              {[
                { icon: Github,   href: profile.githubUrl,   label: 'GitHub' },
                { icon: Linkedin, href: profile.linkedinUrl,  label: 'LinkedIn' },
                { icon: Mail,     href: `mailto:${profile.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors duration-200
                             focus-visible:outline-accent rounded"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-mono text-xs">{label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — System Panel */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="lg:block"
          >
            <TerminalPanel title="yashwanth@dev ~ system">
              <div className="space-y-1 text-sm">
                <TerminalLine prompt="$" accent>
                  whoami
                </TerminalLine>
                <TerminalLine prompt=">" muted>
                  yashwanth-reddy-boreddy
                </TerminalLine>

                <div className="h-3" />

                <TerminalLine prompt="$" accent>
                  cat role.json
                </TerminalLine>
                <div className="bg-surface-2 rounded-lg p-3 mt-1 border border-border/50 text-xs font-mono space-y-0.5">
                  <div><span className="text-text-muted">title:</span> <span className="text-text-secondary">"Backend-Focused Full Stack"</span></div>
                  <div><span className="text-text-muted">focus:</span> <span className="text-accent">"Scalable Systems"</span></div>
                  <div><span className="text-text-muted">status:</span> <span className="text-emerald-400">"available"</span></div>
                  <div><span className="text-text-muted">location:</span> <span className="text-text-secondary">"Hyderabad, IN"</span></div>
                </div>

                <div className="h-3" />

                <TerminalLine prompt="$" accent>
                  ls stack/
                </TerminalLine>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {coreStack.map((item) => (
                    <Badge key={item.name} variant="default" className="text-[10px]">
                      {item.name}
                    </Badge>
                  ))}
                </div>

                <div className="h-3" />

                <TerminalLine prompt="$" accent>
                  uptime
                </TerminalLine>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {systemMetrics.map((m) => (
                    <div key={m.label} className="bg-surface-2 rounded-lg p-2.5 border border-border/50">
                      <div className="font-mono text-accent text-sm font-bold">{m.value}</div>
                      <div className="font-mono text-text-muted text-[10px] leading-tight mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="h-3" />
                <TerminalLine prompt="$" accent>
                  status --services
                </TerminalLine>
                <div className="space-y-1 mt-1">
                  {[
                    { label: 'Auth Service',     status: 'operational' },
                    { label: 'API Gateway',      status: 'operational' },
                    { label: 'Workflow Engine',  status: 'operational' },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center gap-2">
                      <StatusDot active size="sm" />
                      <span className="font-mono text-[11px] text-text-secondary">{s.label}</span>
                      <span className="font-mono text-[10px] text-emerald-400/70 ml-auto">{s.status}</span>
                    </div>
                  ))}
                </div>

                <div className="h-3" />
                <div className="flex items-center gap-1">
                  <TerminalLine prompt="$" accent>
                    _
                  </TerminalLine>
                  <TerminalCursor />
                </div>
              </div>
            </TerminalPanel>
          </motion.div>
        </div>
      </section>

      {/* ═══ METRICS STRIP ═══════════════════════════════════════ */}
      <section
        className="relative z-10 border-y border-border bg-surface-1/40"
        aria-label="Engineering metrics"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {systemMetrics.map((m) => (
              <motion.div key={m.label} variants={staggerItem} className="text-center">
                <div className="font-mono text-2xl font-bold text-text-primary mb-0.5">{m.value}</div>
                <div className="font-mono text-[11px] text-text-muted">{m.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ RECENT EXPERIENCE ═══════════════════════════════════ */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20"
        aria-labelledby="recent-exp-title"
      >
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.div variants={staggerItem} className="mb-10">
            <SectionLabel className="mb-3">Experience</SectionLabel>
            <h2 id="recent-exp-title" className="text-headline text-text-primary">
              Recent Engineering Work
            </h2>
          </motion.div>

          <div className="space-y-4">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                variants={staggerItem}
              >
                <Link
                  to="/experience"
                  className="block group focus-visible:outline-accent rounded-2xl"
                  aria-label={`View ${exp.role} at ${exp.company}`}
                >
                  <div className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card
                                  hover:bg-surface-3 hover:border-border-strong hover:shadow-elevation-2
                                  transition-all duration-250">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2.5 mb-1">
                          <span className="font-semibold text-text-primary">{exp.company}</span>
                          {exp.current && <Badge variant="accent" dot>Current</Badge>}
                        </div>
                        <div className="font-mono text-sm text-text-muted">{exp.role}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono text-xs text-text-muted">{exp.period}</div>
                        <div className="font-mono text-xs text-text-muted">{exp.location}</div>
                      </div>
                    </div>

                    <p className="text-text-secondary text-sm leading-relaxed mb-4">{exp.headline}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.slice(0, 6).map((tech) => (
                        <Badge key={tech} variant="default">{tech}</Badge>
                      ))}
                      {exp.stack.length > 6 && (
                        <Badge variant="default">+{exp.stack.length - 6} more</Badge>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div variants={staggerItem} className="mt-6 text-center">
            <Link to="/experience">
              <Button variant="ghost" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View full experience
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ CORE STACK ═══════════════════════════════════════════ */}
      <section
        className="relative z-10 border-t border-border bg-surface-1/30"
        aria-labelledby="stack-title"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <motion.div
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div variants={staggerItem} className="mb-10">
              <SectionLabel className="mb-3">Stack</SectionLabel>
              <h2 id="stack-title" className="text-headline text-text-primary">
                Infrastructure at a Glance
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer(0.04)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {skillCategories.slice(0, 6).map((cat) => (
                <motion.div
                  key={cat.id}
                  variants={staggerItem}
                  className="bg-surface-2 border border-border rounded-xl p-5 shadow-card
                             hover:bg-surface-3 hover:border-border-strong transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}25` }}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ background: cat.color }} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-text-secondary">{cat.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s.name}
                        className="font-mono text-[11px] text-text-muted bg-surface-3 px-2 py-0.5 rounded-md border border-border/50"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={staggerItem} className="mt-6 text-center">
              <Link to="/about">
                <Button variant="ghost" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Full stack breakdown
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CTA ═════════════════════════════════════════════════ */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20"
        aria-label="Contact call to action"
      >
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-surface-2 border border-border rounded-3xl p-10 sm:p-14 text-center shadow-elevation-2
                     relative overflow-hidden"
        >
          {/* Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(0,232,106,0.06) 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <SectionLabel className="mb-5 justify-center">Available Now</SectionLabel>

          <h2 className="text-headline text-text-primary mb-4 relative">
            Let's Build Something Reliable
          </h2>
          <p className="text-text-secondary text-lg max-w-md mx-auto mb-8 leading-relaxed relative">
            Open to backend engineering roles, full stack projects, and technical collaborations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 relative">
            <Link to="/contact">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Get In Touch
              </Button>
            </Link>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg" leftIcon={<Github className="w-4 h-4" />}>
                GitHub Profile
              </Button>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

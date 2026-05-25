import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Mail, MapPin, Clock } from "lucide-react"
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "../assets/icons/SocialIcons"
import { SectionLabel } from '../components/ui/SectionLabel'
import { Button } from '../components/ui/Button'
import { StatusDot } from '../components/ui/StatusDot'
import { profile } from '../data/profile'
import { staggerContainer, staggerItem, scaleIn } from '../animations/variants'

const purposes = [
  { value: 'job',           label: 'Job Opportunity' },
  { value: 'freelance',     label: 'Freelance / Contract' },
  { value: 'collaboration', label: 'Technical Collaboration' },
  { value: 'consulting',    label: 'Engineering Consulting' },
  { value: 'other',         label: 'Something Else' },
]

const initialForm = {
  name:        '',
  email:       '',
  phone:       '',
  purpose:     '',
  description: '',
}

function FormField({ label, id, error, children, required }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block font-mono text-xs text-text-secondary">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {error && (
        <div className="flex items-center gap-1.5">
          <AlertCircle className="w-3 h-3 text-error shrink-0" />
          <p className="font-mono text-[11px] text-error">{error}</p>
        </div>
      )}
    </div>
  )
}

const inputClasses = `
  w-full bg-surface-3 border border-border rounded-xl px-4 py-3
  text-text-primary text-sm placeholder:text-text-muted
  focus:outline-none focus:border-accent/50 focus:bg-surface-4
  transition-all duration-200
`

export default function Contact() {
  const [form,    setForm]    = useState(initialForm)
  const [errors,  setErrors]  = useState({})
  const [status,  setStatus]  = useState('idle') // idle | loading | success | error

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name        = 'Name is required'
    if (!form.email.trim())       e.email       = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.purpose)            e.purpose     = 'Please select a purpose'
    if (!form.description.trim()) e.description = 'Description is required'
    else if (form.description.trim().length < 20) e.description = 'Please provide more detail (min 20 chars)'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setStatus('loading')
    try {
      // NOTE: Replace with actual Resend/API endpoint
      // For now, simulate success
      await new Promise((res) => setTimeout(res, 1500))
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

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
          <SectionLabel className="mb-4">Contact</SectionLabel>
        </motion.div>
        <motion.h1 variants={staggerItem} className="text-headline text-text-primary mb-5">
          Start a Conversation
        </motion.h1>
        <motion.p variants={staggerItem} className="text-text-secondary text-lg leading-relaxed max-w-2xl">
          Open to backend engineering roles, full stack contracts, and technical collaborations.
          Response within 24 hours.
        </motion.p>
      </motion.div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10">

        {/* ── Form ─────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="visible"
        >
          {status === 'success' ? (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-title text-text-primary mb-3">Message Sent</h2>
              <p className="text-text-muted text-sm max-w-sm mb-6">
                Thanks for reaching out. I'll review your message and get back to you within 24 hours.
              </p>
              <Button variant="secondary" onClick={() => setStatus('idle')}>
                Send Another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Contact form">

              {status === 'error' && (
                <motion.div
                  variants={staggerItem}
                  className="flex items-center gap-3 bg-error/10 border border-error/20 rounded-xl px-4 py-3"
                  role="alert"
                >
                  <AlertCircle className="w-4 h-4 text-error shrink-0" />
                  <p className="text-sm text-error">Something went wrong. Please try again or email directly.</p>
                </motion.div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <motion.div variants={staggerItem}>
                  <FormField label="Name" id="name" error={errors.name} required>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`${inputClasses} ${errors.name ? 'border-error/50' : ''}`}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                  </FormField>
                </motion.div>

                <motion.div variants={staggerItem}>
                  <FormField label="Email" id="email" error={errors.email} required>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`${inputClasses} ${errors.email ? 'border-error/50' : ''}`}
                    />
                  </FormField>
                </motion.div>
              </div>

              <motion.div variants={staggerItem}>
                <FormField label="Phone" id="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 0000000000 (optional)"
                    className={inputClasses}
                  />
                </FormField>
              </motion.div>

              <motion.div variants={staggerItem}>
                <FormField label="Purpose" id="purpose" error={errors.purpose} required>
                  <select
                    id="purpose"
                    name="purpose"
                    value={form.purpose}
                    onChange={handleChange}
                    className={`${inputClasses} ${errors.purpose ? 'border-error/50' : ''}`}
                    style={{ appearance: 'none' }}
                  >
                    <option value="" disabled>Select purpose...</option>
                    {purposes.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </FormField>
              </motion.div>

              <motion.div variants={staggerItem}>
                <FormField label="Description" id="description" error={errors.description} required>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Tell me about the project, role, or collaboration..."
                    className={`${inputClasses} resize-none ${errors.description ? 'border-error/50' : ''}`}
                  />
                  <div className="flex justify-end mt-1">
                    <span className="font-mono text-[11px] text-text-muted">
                      {form.description.length} chars
                    </span>
                  </div>
                </FormField>
              </motion.div>

              <motion.div variants={staggerItem}>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={status === 'loading'}
                  className="w-full"
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </Button>
              </motion.div>

              <motion.p variants={staggerItem} className="font-mono text-[11px] text-text-muted text-center">
                No spam filters here — I read every message personally.
              </motion.p>
            </form>
          )}
        </motion.div>

        {/* ── Sidebar ───────────────────────────────────── */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {/* Availability */}
          <motion.div
            variants={staggerItem}
            className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <StatusDot active size="sm" />
              <span className="font-mono text-sm text-text-secondary font-semibold">Currently Available</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              Open to backend engineering roles, full stack projects, and technical consulting.
              Based in Hyderabad — remote-first.
            </p>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-text-muted" />
              <span className="font-mono text-xs text-text-muted">Typical response: &lt; 24 hours</span>
            </div>
          </motion.div>

          {/* Direct contact */}
          <motion.div
            variants={staggerItem}
            className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card"
          >
            <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-4">Direct</span>
            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-text-secondary hover:text-accent transition-colors duration-200 focus-visible:outline-accent rounded"
              >
                <Mail className="w-4 h-4 shrink-0 text-text-muted" />
                <span className="font-mono text-xs break-all">{profile.email}</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 shrink-0 text-text-muted" />
                <span className="font-mono text-xs text-text-muted">{profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            variants={staggerItem}
            className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card"
          >
            <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-4">Social</span>
            <div className="space-y-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text-secondary hover:text-accent transition-colors duration-200 focus-visible:outline-accent rounded"
              >
                <Github className="w-4 h-4 shrink-0 text-text-muted" />
                <span className="font-mono text-xs">github.com/{profile.github}</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-text-secondary hover:text-accent transition-colors duration-200 focus-visible:outline-accent rounded"
              >
                <Linkedin className="w-4 h-4 shrink-0 text-text-muted" />
                <span className="font-mono text-xs">LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Best for */}
          <motion.div
            variants={staggerItem}
            className="bg-surface-2 border border-border rounded-2xl p-6 shadow-card"
          >
            <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-4">Best For</span>
            <ul className="space-y-2">
              {[
                'Backend engineering roles',
                'Django / FastAPI / Node.js projects',
                'API design and microservices',
                'Full stack feature development',
                'DevOps and containerization work',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-mono text-accent/60 text-xs mt-0.5 shrink-0">—</span>
                  <span className="text-text-muted text-xs">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

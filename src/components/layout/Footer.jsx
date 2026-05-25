import { Link } from 'react-router-dom'
import { Mail, Terminal } from "lucide-react"
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "../../assets/icons/SocialIcons"
import { profile } from '../../data/profile'
import { StatusDot } from '../ui/StatusDot'

const socialLinks = [
  { label: 'GitHub',   href: profile.githubUrl,   icon: Github },
  { label: 'LinkedIn', href: profile.linkedinUrl,  icon: Linkedin },
  { label: 'Email',    href: `mailto:${profile.email}`, icon: Mail },
]

const footerLinks = [
  { label: 'About',             path: '/about' },
  { label: 'Experience',        path: '/experience' },
  { label: 'Projects',          path: '/projects' },
  { label: 'Engineering Notes', path: '/engineering-notes' },
  { label: 'Resume',            path: '/resume' },
  { label: 'Contact',           path: '/contact' },
]

export function Footer() {
  return (
    <footer
      className="border-t border-border bg-surface-1/40 mt-auto"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center">
                <span className="font-mono text-xs font-bold text-accent">YR</span>
              </div>
              <span className="font-semibold text-text-primary">{profile.nameShort}</span>
            </div>
            <p className="font-mono text-xs text-text-muted leading-relaxed max-w-xs">
              Backend-focused full stack engineer building scalable systems and production-grade infrastructure.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <StatusDot active size="sm" />
              <span className="font-mono text-[11px] text-text-muted">{profile.availabilityText}</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-4">Navigation</span>
            <nav className="grid grid-cols-2 gap-y-2 gap-x-4" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-mono text-xs text-text-muted hover:text-accent transition-colors duration-200 focus-visible:outline-accent rounded"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <span className="font-mono text-[11px] text-text-muted tracking-widest uppercase block mb-4">Connect</span>
            <div className="space-y-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-text-muted hover:text-accent transition-colors duration-200
                             focus-visible:outline-accent rounded"
                  aria-label={label}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="font-mono text-xs">{label}</span>
                </a>
              ))}
              <div className="pt-2">
                <span className="font-mono text-[10px] text-text-muted block">{profile.location}</span>
                <span className="font-mono text-[10px] text-text-muted">{profile.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-text-muted">
            © {new Date().getFullYear()} {profile.name} — All rights reserved
          </span>
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-accent/60" />
            <span className="font-mono text-[11px] text-text-muted">
              Built with React + Vite + Framer Motion
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

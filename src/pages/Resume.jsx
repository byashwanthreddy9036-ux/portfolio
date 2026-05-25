import { motion } from 'framer-motion'
import { Download, ExternalLink, FileText } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Button } from '../components/ui/Button'
import { staggerContainer, staggerItem } from '../animations/variants'

export default function Resume() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">

      {/* Header */}
      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="visible"
        className="mb-10"
      >
        <motion.div variants={staggerItem}>
          <SectionLabel className="mb-4">Resume</SectionLabel>
        </motion.div>
        <motion.h1 variants={staggerItem} className="text-headline text-text-primary mb-5">
          Curriculum Vitae
        </motion.h1>
        <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-3">
          <a href="/Resume.pdf" download>
            <Button
              variant="primary"
              leftIcon={<Download className="w-4 h-4" />}
            >
              Download PDF
            </Button>
          </a>
          <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button
              variant="secondary"
              leftIcon={<ExternalLink className="w-4 h-4" />}
            >
              Open in new tab
            </Button>
          </a>
        </motion.div>
      </motion.div>

      {/* PDF Viewer */}
      <motion.div
        variants={staggerItem}
        initial="hidden"
        animate="visible"
        className="bg-surface-2 border border-border rounded-2xl overflow-hidden shadow-elevation-3"
      >
        {/* Viewer header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-surface-3/40">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28ca41]" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-text-muted" />
            <span className="font-mono text-xs text-text-muted">Yashwanth_Reddy_Boreddy_Resume.pdf</span>
          </div>
          <div className="w-20" />
        </div>

        {/* iframe */}
        <div className="relative bg-surface-1" style={{ height: '80vh', minHeight: '600px' }}>
          <iframe
            src="/Resume.pdf#view=fitH"
            title="Yashwanth Reddy Boreddy — Resume"
            className="w-full h-full border-0"
            loading="lazy"
            aria-label="Resume PDF viewer"
          />

          {/* Fallback */}
          <noscript>
            <div className="flex flex-col items-center justify-center h-full">
              <FileText className="w-12 h-12 text-text-muted mb-4" />
              <p className="text-text-muted mb-4">PDF preview requires JavaScript</p>
              <a href="/Resume.pdf" download className="btn-primary">
                Download Resume
              </a>
            </div>
          </noscript>
        </div>
      </motion.div>

      {/* Note */}
      <motion.p
        variants={staggerItem}
        initial="hidden"
        animate="visible"
        className="font-mono text-xs text-text-muted text-center mt-4"
      >
        ATS-optimized PDF — formatted for both human and machine readability.
      </motion.p>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Terminal } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { TerminalPanel, TerminalLine, TerminalCursor } from '../components/ui/TerminalPanel'
import { scaleIn } from '../animations/variants'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6">
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="text-center max-w-md w-full"
      >
        <div className="mb-8">
          <TerminalPanel title="404 — not found">
            <div className="space-y-1 text-sm">
              <TerminalLine prompt="$" accent>navigate {window.location.pathname}</TerminalLine>
              <TerminalLine prompt="!" muted>Error: Route not found</TerminalLine>
              <TerminalLine prompt=">" muted>Status: 404</TerminalLine>
              <div className="h-2" />
              <TerminalLine prompt="$" accent>suggest --fix</TerminalLine>
              <TerminalLine prompt=">" muted>Try navigating home or checking the URL.</TerminalLine>
              <div className="h-2" />
              <div className="flex items-center gap-1">
                <TerminalLine prompt="$" accent>_</TerminalLine>
                <TerminalCursor />
              </div>
            </div>
          </TerminalPanel>
        </div>

        <h1 className="text-2xl font-bold text-text-primary mb-2">Page Not Found</h1>
        <p className="text-text-muted text-sm mb-8">
          The route you're looking for doesn't exist. Let's get you back.
        </p>

        <Link to="/">
          <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}

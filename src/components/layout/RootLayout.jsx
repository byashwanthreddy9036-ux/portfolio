import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '../navigation/Navbar'
import { CommandPalette } from '../navigation/CommandPalette'
import { Footer } from './Footer'
import { pageTransition } from '../../animations/variants'

export function RootLayout() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-surface-0 text-text-primary flex flex-col">
      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Navigation */}
      <Navbar onCommandPalette={() => setCmdOpen(true)} />

      {/* Command Palette */}
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      {/* Page content with transition */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-1 pt-16"
          id="main-content"
          tabIndex={-1}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </div>
  )
}

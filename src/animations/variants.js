/**
 * Framer Motion animation variants
 * Premium, restrained, intentional motion system
 */

// ─── Easing ────────────────────────────────────────────────
export const ease = {
  premium: [0.16, 1, 0.3, 1],
  smooth:  [0.4, 0, 0.2, 1],
  out:     [0, 0, 0.2, 1],
  in:      [0.4, 0, 1, 1],
}

// ─── Core variants ─────────────────────────────────────────
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: ease.premium } },
}

export const fadeUp = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: ease.premium } },
}

export const fadeDown = {
  hidden:  { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: ease.premium } },
}

export const fadeLeft = {
  hidden:  { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: ease.premium } },
}

export const fadeRight = {
  hidden:  { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: ease.premium } },
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: ease.premium } },
}

// ─── Page transition ───────────────────────────────────────
export const pageTransition = {
  initial:  { opacity: 0, y: 8 },
  animate:  { opacity: 1, y: 0, transition: { duration: 0.35, ease: ease.premium } },
  exit:     { opacity: 0, y: -4, transition: { duration: 0.2, ease: ease.in } },
}

// ─── Stagger container ─────────────────────────────────────
export const staggerContainer = (stagger = 0.06, delayChildren = 0.05) => ({
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: stagger, delayChildren },
  },
})

export const staggerItem = {
  hidden:  { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: ease.premium } },
}

// ─── Hover effects ─────────────────────────────────────────
export const cardHover = {
  rest: { scale: 1, transition: { duration: 0.2, ease: ease.smooth } },
  hover: { scale: 1.01, transition: { duration: 0.2, ease: ease.smooth } },
}

export const buttonHover = {
  rest:  { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.15, ease: ease.premium } },
  tap:   { scale: 0.97, transition: { duration: 0.1 } },
}

export const linkHover = {
  rest:  { y: 0, opacity: 1 },
  hover: { y: -1, opacity: 0.85, transition: { duration: 0.15, ease: ease.out } },
}

// ─── Timeline ──────────────────────────────────────────────
export const timelineItem = (index) => ({
  hidden:  { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      delay: index * 0.08,
      ease: ease.premium,
    },
  },
})

// ─── Terminal typing ───────────────────────────────────────
export const terminalReveal = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
}

export const terminalLine = {
  hidden:  { opacity: 0, x: -4 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: ease.out } },
}

// ─── Command palette ───────────────────────────────────────
export const commandPalette = {
  overlay: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.15 } },
    exit:    { opacity: 0, transition: { duration: 0.15 } },
  },
  panel: {
    hidden:  { opacity: 0, scale: 0.97, y: -8 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2, ease: ease.premium } },
    exit:    { opacity: 0, scale: 0.97, y: -4, transition: { duration: 0.15, ease: ease.in } },
  },
}

// ─── Nav ───────────────────────────────────────────────────
export const navVariants = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0,  opacity: 1, transition: { duration: 0.4, ease: ease.premium } },
}

// ─── Hero ──────────────────────────────────────────────────
export const heroText = (delay = 0) => ({
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: ease.premium },
  },
})

// ─── Number counter ────────────────────────────────────────
export const numberReveal = {
  hidden:  { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: ease.premium } },
}

import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind classes with clsx — conflict-safe
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Stagger delay for animation sequences
 */
export function staggerDelay(index, base = 0.05) {
  return index * base
}

/**
 * Format date string to readable format
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Clamp a number between min and max
 */
export function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max)
}

/**
 * Truncate string to max length with ellipsis
 */
export function truncate(str, max = 100) {
  if (str.length <= max) return str
  return str.slice(0, max).trim() + '…'
}

/**
 * Sleep for n milliseconds
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Check if prefers-reduced-motion
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Debounce a function
 */
export function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Generate a reading time estimate
 */
export function readingTime(text) {
  const words = text.split(/\s+/).length
  const mins = Math.ceil(words / 200)
  return `${mins} min read`
}

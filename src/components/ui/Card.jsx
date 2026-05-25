import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function Card({ children, className, hover = false, glow = false, ...props }) {
  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
        className={cn(
          'bg-surface-2 border border-border rounded-2xl shadow-card',
          'transition-all duration-250',
          'hover:bg-surface-3 hover:border-border-strong hover:shadow-elevation-2',
          glow && 'hover:shadow-accent-glow',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div
      className={cn(
        'bg-surface-2 border border-border rounded-2xl shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }) {
  return (
    <div className={cn('px-6 pt-6 pb-0', className)}>
      {children}
    </div>
  )
}

export function CardBody({ children, className }) {
  return (
    <div className={cn('px-6 py-6', className)}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className }) {
  return (
    <div className={cn('px-6 pt-0 pb-6', className)}>
      {children}
    </div>
  )
}

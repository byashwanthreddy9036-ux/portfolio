import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const variants = {
  primary:   'bg-accent text-surface-0 font-semibold hover:bg-accent-dim shadow-accent-sm hover:shadow-accent-glow',
  secondary: 'bg-surface-3 text-text-primary border border-border hover:bg-surface-4 hover:border-border-strong',
  ghost:     'text-text-secondary hover:bg-surface-3 hover:text-text-primary',
  outline:   'border border-accent/40 text-accent hover:bg-accent-subtle hover:border-accent',
  danger:    'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20',
}

const sizes = {
  sm:   'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md:   'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg:   'px-6 py-3 text-base rounded-xl gap-2.5',
  icon: 'p-2.5 rounded-xl',
}

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'secondary',
    size = 'md',
    className,
    disabled,
    loading,
    leftIcon,
    rightIcon,
    ...props
  },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.15 }}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium',
        'transition-all duration-200 ease-premium',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-0',
        'disabled:opacity-40 disabled:pointer-events-none',
        'select-none cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="48" strokeLinecap="round" />
        </svg>
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </motion.button>
  )
})

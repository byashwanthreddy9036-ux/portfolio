import { cn } from '../../lib/utils'

const variants = {
  default:  'bg-surface-4 text-text-secondary border-border',
  accent:   'bg-accent-subtle text-accent border-accent/20',
  success:  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  warning:  'bg-amber-500/10  text-amber-400  border-amber-500/20',
  error:    'bg-red-500/10    text-red-400    border-red-500/20',
  info:     'bg-blue-500/10   text-blue-400   border-blue-500/20',
  purple:   'bg-purple-500/10 text-purple-400 border-purple-500/20',
  orange:   'bg-orange-500/10 text-orange-400 border-orange-500/20',
  pink:     'bg-pink-500/10   text-pink-400   border-pink-500/20',
  cyan:     'bg-cyan-500/10   text-cyan-400   border-cyan-500/20',
}

export function Badge({ children, variant = 'default', className, dot }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium border',
        variants[variant],
        className
      )}
    >
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          variant === 'accent'   && 'bg-accent',
          variant === 'success'  && 'bg-emerald-400',
          variant === 'warning'  && 'bg-amber-400',
          variant === 'error'    && 'bg-red-400',
          variant === 'info'     && 'bg-blue-400',
          variant === 'purple'   && 'bg-purple-400',
          variant === 'default'  && 'bg-text-muted',
        )} />
      )}
      {children}
    </span>
  )
}

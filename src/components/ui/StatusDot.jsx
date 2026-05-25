import { cn } from '../../lib/utils'

export function StatusDot({ active = true, label, size = 'sm', className }) {
  const sizes = { sm: 'w-2 h-2', md: 'w-2.5 h-2.5', lg: 'w-3 h-3' }

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative inline-flex">
        <span className={cn(
          sizes[size],
          'rounded-full',
          active ? 'bg-accent' : 'bg-text-muted'
        )} />
        {active && (
          <span className={cn(
            sizes[size],
            'absolute inline-flex rounded-full bg-accent opacity-75 animate-ping'
          )} />
        )}
      </span>
      {label && (
        <span className="font-mono text-xs text-text-secondary">{label}</span>
      )}
    </span>
  )
}

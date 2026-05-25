import { cn } from '../../lib/utils'

export function SectionLabel({ children, className }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-2 font-mono text-[11px] text-accent tracking-[0.2em] uppercase',
      className
    )}>
      <span className="w-4 h-px bg-accent/50" />
      {children}
    </span>
  )
}

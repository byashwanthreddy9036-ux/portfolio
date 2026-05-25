import { cn } from '../../lib/utils'

export function Divider({ className, label }) {
  if (label) {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        <div className="flex-1 h-px bg-border" />
        <span className="font-mono text-xs text-text-muted tracking-wider">{label}</span>
        <div className="flex-1 h-px bg-border" />
      </div>
    )
  }
  return <div className={cn('h-px bg-border', className)} />
}

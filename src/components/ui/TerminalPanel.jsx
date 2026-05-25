import { cn } from '../../lib/utils'

export function TerminalPanel({ children, title = 'terminal', className }) {
  return (
    <div className={cn(
      'bg-surface-1 border border-border rounded-2xl overflow-hidden shadow-elevation-3',
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2/60">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28ca41]" />
        </div>
        <span className="font-mono text-[11px] text-text-muted tracking-wider">
          {title}
        </span>
        <div className="w-16" />
      </div>

      {/* Content */}
      <div className="p-5 font-mono text-sm">
        {children}
      </div>
    </div>
  )
}

export function TerminalLine({ prompt = '>', children, className, muted, accent }) {
  return (
    <div className={cn('flex gap-2 leading-relaxed', className)}>
      <span className={cn(
        'shrink-0 select-none',
        accent ? 'text-accent' : 'text-text-muted'
      )}>
        {prompt}
      </span>
      <span className={cn(
        muted ? 'text-text-muted' : accent ? 'text-accent' : 'text-text-secondary'
      )}>
        {children}
      </span>
    </div>
  )
}

export function TerminalCursor() {
  return (
    <span className="inline-block w-2 h-4 bg-accent align-middle animate-blink ml-0.5" />
  )
}

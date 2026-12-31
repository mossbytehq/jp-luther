import { useEffect, useRef, useState, type ReactNode } from 'react'

export const btn = {
  base: 'inline-flex items-center justify-center gap-2 rounded px-5 py-3 text-[0.95rem] font-semibold leading-tight text-center transition duration-200 active:translate-y-px',
  gold: 'bg-gold-400 text-brand-950 hover:bg-gold-300',
  primary: 'bg-brand-900 text-ivory-50 hover:bg-brand-800',
  outline: 'border border-brand-900/40 text-brand-900 hover:border-brand-900 hover:bg-brand-900/5',
  outlineLight: 'border border-ivory-100/50 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50/10',
}

export const link = 'underline decoration-gold-500 underline-offset-4 hover:decoration-2'

const PATHS = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  close: 'M5 5l14 14M19 5 5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  list: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',
  download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  check: 'M4 12l5 6L20 6',
}
export const Icon = ({ name, className = 'h-5 w-5' }: { name: keyof typeof PATHS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`shrink-0 ${className}`} aria-hidden="true"><path d={PATHS[name]} /></svg>
)

/** Holds the last value briefly after it is cleared, so its closing transition can play. */
export function useExit<T>(value: T | null, ms = 280): T | null {
  const [kept, setKept] = useState(value)
  useEffect(() => {
    if (value !== null) { setKept(value); return }
    const t = setTimeout(() => setKept(null), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return value ?? kept
}

/** Native modal dialog: focus trapping, Escape and inert background come from the browser. */
export function Modal({ open, label, onClose, className, children }: { open: boolean; label: string; onClose: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`p-0 text-ink ${className}`}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {children}
    </dialog>
  )
}

export function QtyInput({ value, min = 1, onChange, label }: { value: number; min?: number; onChange: (n: number) => void; label: string }) {
  const set = (n: number) => onChange(Math.min(9999, Math.max(min, n)))
  const b = 'h-11 w-10 text-lg text-brand-900 hover:bg-ivory-200 disabled:opacity-35 disabled:hover:bg-transparent'
  return (
    <div className="inline-flex items-stretch rounded border border-brand-900/35 bg-white">
      <button type="button" className={b} aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => set(value - 1)}>−</button>
      <input
        key={value}
        className="w-14 border-x border-brand-900/20 bg-transparent text-center font-semibold tabular-nums"
        inputMode="numeric" aria-label={label} defaultValue={value}
        onBlur={(e) => { const n = parseInt(e.target.value, 10); const next = Number.isNaN(n) ? value : Math.min(9999, Math.max(min, n)); e.target.value = String(next); if (next !== value) set(next) }}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur() } }}
      />
      <button type="button" className={b} aria-label={`Increase ${label}`} onClick={() => set(value + 1)}>+</button>
    </div>
  )
}

export const field = 'w-full rounded border border-brand-900/35 bg-white px-3 py-2.5 text-base text-ink placeholder:text-muted/80'

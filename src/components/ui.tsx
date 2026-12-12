import { useId, useState, type ReactNode } from 'react'
import { EyeIcon, MinusIcon, PlusIcon } from './Icons'
import { formatNumber } from '../lib/progress'

export function Bar({
  value,
  max,
  tone = 'sunset',
}: {
  value: number
  max: number
  tone?: 'sunset' | 'teal' | 'gold' | 'violet'
}) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0
  return (
    <div
      className={`bar${tone === 'sunset' ? '' : ` is-${tone}`}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
    >
      <span style={{ width: `${pct}%` }} />
    </div>
  )
}

export function ProgressRing({
  value,
  max,
  size = 128,
  stroke = 9,
  display,
  caption,
  tone = 'sunset',
}: {
  value: number
  max: number
  size?: number
  stroke?: number
  display?: string
  caption?: string
  tone?: 'sunset' | 'teal'
}) {
  const gradientId = useId().replace(/:/g, '')
  const pct = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            {tone === 'teal' ? (
              <>
                <stop offset="0" stopColor="#2bd8c0" />
                <stop offset="1" stopColor="#77b7ff" />
              </>
            ) : (
              <>
                <stop offset="0" stopColor="#ff3d6e" />
                <stop offset="0.55" stopColor="#ff7a4d" />
                <stop offset="1" stopColor="#ffb347" />
              </>
            )}
          </linearGradient>
        </defs>
        <circle
          className="ring-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className="ring-value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - pct)}
        />
      </svg>
      <div className="ring-label">
        <strong>{display ?? `${Math.round(pct * 100)}%`}</strong>
        {caption && <span>{caption}</span>}
      </div>
    </div>
  )
}

export function SpoilerText({
  children,
  enabled,
  label = 'Show spoiler',
}: {
  children: ReactNode
  enabled: boolean
  label?: string
}) {
  const [open, setOpen] = useState(false)
  if (!enabled) return <>{children}</>
  return (
    <span className={`spoiler${open ? ' is-open' : ''}`}>
      <span className="spoiler-text" aria-hidden={!open}>
        {children}
      </span>
      <button type="button" className="spoiler-btn" onClick={() => setOpen(true)}>
        <EyeIcon /> {label}
      </button>
    </span>
  )
}

export function Counter({
  value,
  total,
  onChange,
  step = 1,
  unit,
  size = 'md',
  label,
}: {
  value: number
  total: number
  onChange: (value: number) => void
  step?: number
  unit?: string
  size?: 'sm' | 'md'
  label: string
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const shown = formatNumber(value)
  return (
    <div className="counter-controls">
      <button
        type="button"
        className="counter-btn"
        onClick={() => onChange(Math.max(0, value - step))}
        disabled={value <= 0}
        aria-label={`Remove ${step} from ${label}`}
      >
        <MinusIcon />
      </button>
      <input
        className="counter-input"
        style={size === 'sm' ? { height: 25, width: 58 } : undefined}
        inputMode="numeric"
        value={draft ?? shown}
        aria-label={`${label} count`}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => {
          const raw = event.target.value.replace(/[^\d]/g, '')
          setDraft(raw)
          onChange(Number(raw || 0))
        }}
        onBlur={() => setDraft(null)}
      />
      {unit && <span className="faint tiny">{unit}</span>}
      <button
        type="button"
        className="counter-btn"
        onClick={() => onChange(Math.min(total, value + step))}
        disabled={value >= total}
        aria-label={`Add ${step} to ${label}`}
      >
        <PlusIcon />
      </button>
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

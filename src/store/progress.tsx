import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { cardSets, requirements } from '../data/game'

const STORAGE_KEY = 'vicebook.progress.v1'

export interface ProgressState {
  missions: Record<string, boolean>
  notes: Record<string, string>
  counts: Record<string, number>
  cardSets: Record<string, boolean>
  prep: Record<string, boolean>
  spoilerSafe: boolean
}

const defaultCounts = () =>
  Object.fromEntries(requirements.filter((r) => r.kind !== 'story').map((r) => [r.id, 0]))

const defaultState = (): ProgressState => ({
  missions: {},
  notes: {},
  counts: defaultCounts(),
  cardSets: {},
  prep: {},
  spoilerSafe: true,
})

function sanitizeMap(input: unknown, allowed?: Set<string>) {
  if (!input || typeof input !== 'object') return {}
  return Object.fromEntries(
    Object.entries(input as Record<string, unknown>)
      .filter(([key, value]) => value === true && (!allowed || allowed.has(key)))
      .map(([key]) => [key, true]),
  )
}

function sanitizeIncoming(raw: unknown): ProgressState | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as Partial<ProgressState>

  const counts: Record<string, number> = {}
  for (const req of requirements) {
    if (req.kind === 'story' || req.kind === 'sets') continue
    const value = (data.counts as Record<string, unknown> | undefined)?.[req.id]
    if (typeof value === 'number' && Number.isFinite(value)) {
      counts[req.id] = Math.max(0, Math.min(Math.round(value), req.total))
    }
  }

  const notes = Object.fromEntries(
    Object.entries((data.notes ?? {}) as Record<string, unknown>)
      .filter(([, value]) => typeof value === 'string' && value.length <= 4000)
      .map(([key, value]) => [key, value as string]),
  )

  return {
    missions: sanitizeMap(data.missions),
    notes,
    counts,
    cardSets: sanitizeMap(data.cardSets, new Set(cardSets.map((set) => set.id))),
    prep: sanitizeMap(data.prep),
    spoilerSafe: typeof data.spoilerSafe === 'boolean' ? data.spoilerSafe : true,
  }
}

function loadState(): ProgressState {
  const base = defaultState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return base
    const saved = JSON.parse(raw) as Partial<ProgressState>
    return {
      missions: { ...base.missions, ...(saved.missions ?? {}) },
      notes: { ...base.notes, ...(saved.notes ?? {}) },
      counts: { ...base.counts, ...(saved.counts ?? {}) },
      cardSets: { ...base.cardSets, ...(saved.cardSets ?? {}) },
      prep: { ...base.prep, ...(saved.prep ?? {}) },
      spoilerSafe: saved.spoilerSafe ?? base.spoilerSafe,
    }
  } catch {
    return base
  }
}

interface ProgressContextValue {
  state: ProgressState
  toggleMission: (id: string) => void
  setNote: (id: string, note: string) => void
  setCount: (id: string, value: number) => void
  toggleCardSet: (id: string) => void
  togglePrep: (id: string) => void
  setSpoilerSafe: (value: boolean) => void
  reset: () => void
  restore: (data: unknown) => boolean
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage can be full or blocked; keep the app usable */
    }
  }, [state])

  const toggleMission = useCallback((id: string) => {
    setState((prev) => ({ ...prev, missions: { ...prev.missions, [id]: !prev.missions[id] } }))
  }, [])

  const setNote = useCallback((id: string, note: string) => {
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [id]: note } }))
  }, [])

  const setCount = useCallback((id: string, value: number) => {
    const req = requirements.find((r) => r.id === id)
    const max = req?.total ?? 0
    const next = Math.max(0, Math.min(Math.round(value) || 0, max))
    setState((prev) => ({ ...prev, counts: { ...prev.counts, [id]: next } }))
  }, [])

  const toggleCardSet = useCallback((id: string) => {
    if (!cardSets.some((set) => set.id === id)) return
    setState((prev) => ({
      ...prev,
      cardSets: { ...prev.cardSets, [id]: !prev.cardSets[id] },
    }))
  }, [])

  const togglePrep = useCallback((id: string) => {
    setState((prev) => ({ ...prev, prep: { ...prev.prep, [id]: !prev.prep[id] } }))
  }, [])

  const setSpoilerSafe = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, spoilerSafe: value }))
  }, [])

  const reset = useCallback(() => {
    setState((prev) => ({ ...defaultState(), spoilerSafe: prev.spoilerSafe }))
  }, [])

  const restore = useCallback((data: unknown) => {
    const next = sanitizeIncoming(data)
    if (!next) return false
    setState(next)
    return true
  }, [])

  const value = useMemo(
    () => ({
      state,
      toggleMission,
      setNote,
      setCount,
      toggleCardSet,
      togglePrep,
      setSpoilerSafe,
      reset,
      restore,
    }),
    [state, toggleMission, setNote, setCount, toggleCardSet, togglePrep, setSpoilerSafe, reset, restore],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}


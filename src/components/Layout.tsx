import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { collectibleWhere, missions, requirements } from '../data/game'
import { useProgress } from '../store/progress'
import { storyProgress } from '../lib/progress'
import { downloadProgress } from '../lib/backup'
import { notify, TOAST_EVENT } from '../lib/toast'
import {
  CheckIcon,
  ChevronRightIcon,
  CompassIcon,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  GemIcon,
  HeartIcon,
  ListIcon,
  MapIcon,
  ResetIcon,
  SearchIcon,
  SettingsIcon,
  TrophyIcon,
} from './Icons'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="9.5" r="4.3" fill="currentColor" />
        <path d="M3 15.5c3 0 3 2 6 2s3-2 6-2 3 2 6 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M5 19.5c2.4 0 2.4 1.5 4.8 1.5s2.4-1.5 4.8-1.5 2.4 1.5 4.8 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".65" />
      </svg>
    </span>
  )
}

const navGroups = [
  {
    label: 'Play',
    items: [
      { to: '/', label: 'Overview', short: 'Home', icon: CompassIcon, end: true },
      { to: '/walkthrough', label: 'Walkthrough', short: 'Missions', icon: ListIcon },
      { to: '/leonida', label: 'Leonida', short: 'Leonida', icon: MapIcon },
    ],
  },
  {
    label: 'Track',
    items: [
      { to: '/collectibles', label: 'Collectibles', short: 'Finds', icon: GemIcon },
      { to: '/completion', label: '100% completion', short: '100%', icon: TrophyIcon },
    ],
  },
]

const mobileNav = navGroups.flatMap((group) => group.items)

function navActive(
  item: { to: string; end?: boolean },
  pathname: string,
) {
  if (item.end) return pathname === item.to
  if (item.to === '/walkthrough') {
    return pathname === '/walkthrough' || pathname.startsWith('/missions')
  }
  return pathname.startsWith(item.to)
}

const pages = [
  { to: '/', label: 'Overview' },
  { to: '/walkthrough', label: 'Walkthrough' },
  { to: '/leonida', label: 'Leonida' },
  { to: '/collectibles', label: 'Collectibles' },
  { to: '/completion', label: '100% completion' },
  { to: '/support', label: 'Support' },
]

export function Layout() {
  const { state, setSpoilerSafe, reset, restore } = useProgress()
  const location = useLocation()
  const navigate = useNavigate()

  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const searchBtnRef = useRef<HTMLButtonElement>(null)
  const settingsRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const closeSearch = useCallback(() => {
    setSearchOpen(false)
    window.setTimeout(() => searchBtnRef.current?.focus(), 30)
  }, [])

  const story = storyProgress(state)
  const completion = Math.round((story.done / story.total) * 100)

  const currentTitle = useMemo(() => {
    if (location.pathname.startsWith('/missions/')) {
      const id = location.pathname.replace('/missions/', '')
      return missions.find((mission) => mission.id === id)?.name ?? 'Mission'
    }
    return pages.find((page) => page.to === location.pathname)?.label ?? 'Overview'
  }, [location.pathname])

  useEffect(() => {
    if (location.hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.title =
      location.pathname === '/'
        ? 'Vicebook — GTA VI Walkthrough & 100% Tracker'
        : `${currentTitle} — Vicebook`
  }, [currentTitle, location.pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setQuery('')
        setSelected(0)
        setSearchOpen(true)
        return
      }
      if (event.key === '/' && !typing) {
        event.preventDefault()
        setQuery('')
        setSelected(0)
        setSearchOpen(true)
      }
      if (event.key === 'Escape') {
        closeSearch()
        setSettingsOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeSearch])

  useEffect(() => {
    if (!searchOpen) return
    const timer = window.setTimeout(() => searchRef.current?.focus(), 30)
    return () => window.clearTimeout(timer)
  }, [searchOpen])

  useEffect(() => {
    if (!settingsOpen) return
    const onPointer = (event: PointerEvent) => {
      if (!settingsRef.current?.contains(event.target as Node)) setSettingsOpen(false)
    }
    window.addEventListener('pointerdown', onPointer)
    return () => window.removeEventListener('pointerdown', onPointer)
  }, [settingsOpen])

  useEffect(() => {
    const onToast = (event: Event) => {
      setToast((event as CustomEvent<string>).detail)
    }
    window.addEventListener(TOAST_EVENT, onToast)
    return () => window.removeEventListener(TOAST_EVENT, onToast)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const nextMission = missions.find((mission) => !state.missions[mission.id])

  const hits = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const missionHits = (
      needle
        ? missions.filter((mission) =>
            `${mission.name} ${mission.location} ${mission.region} ${mission.playAs} ${mission.brief}`
              .toLowerCase()
              .includes(needle),
          )
        : nextMission
          ? [nextMission]
          : []
    )
      .slice(0, 8)
      .map((mission) => ({
        key: `mission-${mission.id}`,
        title: mission.name,
        sub: `Chapter ${mission.chapter} · ${mission.location}`,
        to: `/missions/${mission.id}`,
        number: mission.number,
        kind: 'mission' as const,
        group: needle ? 'Missions' : 'Next up',
      }))
    const collectibleHits = needle
      ? requirements
          .filter((req) =>
            `${req.label} ${req.note} ${collectibleWhere[req.id] ?? ''} ${req.group}`
              .toLowerCase()
              .includes(needle),
          )
          .slice(0, 5)
          .map((req) => ({
            key: `req-${req.id}`,
            title: req.label,
            sub: `Collectible · ${req.target} needed · ${collectibleWhere[req.id] ?? req.group}`,
            to: '/collectibles',
            kind: 'collectible' as const,
            group: 'Collectibles',
          }))
      : []
    const pageHits = (needle ? pages.filter((page) => page.label.toLowerCase().includes(needle)) : pages)
      .slice(0, 5)
      .map((page) => ({
        key: `page-${page.to}`,
        title: page.label,
        sub: page.to === '/' ? 'Your progress, next mission and chapter tracker' : 'Open page',
        to: page.to,
        kind: 'page' as const,
        group: 'Pages',
      }))
    return [...missionHits, ...collectibleHits, ...pageHits]
  }, [query, nextMission])

  const openHit = (index: number) => {
    const hit = hits[index]
    if (!hit) return
    setSearchOpen(false)
    setQuery('')
    navigate(hit.to)
  }

  const exportProgress = () => {
    downloadProgress(state)
    setSettingsOpen(false)
    notify('Progress backup downloaded')
  }

  const importProgress = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const parsed: unknown = JSON.parse(await file.text())
      const ok = restore(parsed)
      notify(ok ? 'Backup restored' : 'That file is not a Vicebook backup')
      if (ok) setSettingsOpen(false)
    } catch {
      notify('Could not read that file')
    }
  }

  const confirmReset = () => {
    const ok = window.confirm(
      'Reset all progress on this device? This clears mission ticks, notes and counters. It cannot be undone.',
    )
    if (!ok) return
    reset()
    setSettingsOpen(false)
    notify('Progress reset')
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link to="/" className="brand" aria-label="Vicebook home">
          <BrandMark />
          <div>
            <div className="brand-name">Vicebook</div>
            <div className="brand-sub">GTA VI companion</div>
          </div>
        </Link>

        <nav className="nav" aria-label="Main">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.items.map((item) => (
                <Link key={item.to} to={item.to} className={`nav-link${navActive(item, location.pathname) ? ' active' : ''}`}>
                  <item.icon />
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="mini-progress">
            <div className="mini-progress-top">
              <span>Story</span>
              <strong>
                {story.done}/{story.total}
              </strong>
            </div>
            <div className="bar">
              <span style={{ width: `${completion}%` }} />
            </div>
            {nextMission ? (
              <Link to={`/missions/${nextMission.id}`} className="section-link" style={{ marginTop: 11, fontSize: 11 }}>
                Next: {nextMission.name} <ChevronRightIcon width={12} height={12} />
              </Link>
            ) : (
              <span className="tiny faint" style={{ display: 'block', marginTop: 11 }}>
                Story complete — free roam unlocked.
              </span>
            )}
          </div>
          <p className="sidebar-note">
            Unofficial fan guide. Not affiliated with Rockstar Games. Progress stays in this browser.
          </p>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <Link to="/" className="topbar-brand" aria-label="Vicebook home">
            <BrandMark />
            <span className="brand-name">Vicebook</span>
          </Link>

          <div className="crumbs">
            <span>Vicebook</span>
            <ChevronRightIcon width={12} height={12} />
            <strong>{currentTitle}</strong>
          </div>

          <div className="topbar-actions">
            <button
              ref={searchBtnRef}
              type="button"
              className="search-trigger"
              aria-label="Search missions"
              onClick={() => {
                setQuery('')
                setSelected(0)
                setSearchOpen(true)
              }}
            >
              <SearchIcon width={16} height={16} />
              <span>Search missions</span>
              <kbd>/</kbd>
            </button>

            <button
              type="button"
              className={`icon-btn${state.spoilerSafe ? ' is-on' : ''}`}
              aria-pressed={state.spoilerSafe}
              title={state.spoilerSafe ? 'Mission briefs are hidden. Click to show them.' : 'Mission briefs are visible. Click to hide them.'}
              onClick={() => {
                setSpoilerSafe(!state.spoilerSafe)
                notify(state.spoilerSafe ? 'Mission briefs shown' : 'Mission briefs hidden')
              }}
            >
              {state.spoilerSafe ? <EyeOffIcon width={17} height={17} /> : <EyeIcon width={17} height={17} />}
            </button>

            <div className="popover-wrap" ref={settingsRef}>
              <button
                type="button"
                className="icon-btn"
                aria-expanded={settingsOpen}
                aria-label="Settings and data"
                onClick={() => setSettingsOpen((open) => !open)}
              >
                <SettingsIcon width={17} height={17} />
              </button>
              {settingsOpen && (
                <div className="popover">
                  <div className="popover-title">Preferences</div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={state.spoilerSafe}
                    className="switch-row"
                    onClick={() => setSpoilerSafe(!state.spoilerSafe)}
                  >
                    <span>
                      Spoiler-safe briefs
                      <small>Hide story details until you ask</small>
                    </span>
                    <span className="switch" aria-checked={state.spoilerSafe} />
                  </button>
                  <div className="popover-sep" />
                  <div className="popover-title">Data</div>
                  <button type="button" className="popover-item" onClick={exportProgress}>
                    <DownloadIcon /> Export progress
                  </button>
                  <button
                    type="button"
                    className="popover-item"
                    onClick={() => fileRef.current?.click()}
                  >
                    <DownloadIcon style={{ transform: 'rotate(180deg)' }} /> Restore backup
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="application/json,.json"
                    hidden
                    onChange={importProgress}
                  />
                  <button type="button" className="popover-item" onClick={confirmReset}>
                    <ResetIcon /> Reset all progress
                  </button>
                  <div className="popover-sep" />
                  <p className="popover-item tiny faint" style={{ cursor: 'default' }}>
                    <CheckIcon width={14} height={14} /> Saved on this device only
                  </p>
                </div>
              )}
            </div>

            <Link
              to="/support"
              className={`support-pill${location.pathname === '/support' ? ' is-active' : ''}`}
              title="Support Vicebook"
              aria-current={location.pathname === '/support' ? 'page' : undefined}
            >
              <HeartIcon width={15} height={15} />
              <span>Support</span>
            </Link>
          </div>
        </header>

        <Outlet />

        <nav className="mobile-nav" aria-label="Mobile">
          {mobileNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={navActive(item, location.pathname) ? 'active' : undefined}
            >
              <item.icon />
              <span>{item.short}</span>
            </Link>
          ))}
        </nav>
      </div>

      {searchOpen && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSearch()
          }}
        >
          <div
            className="search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            onKeyDown={(event) => {
              if (event.key !== 'Tab') return
              const nodes = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>('input, button'),
              ).filter((node) => !node.hasAttribute('disabled'))
              if (nodes.length === 0) return
              const first = nodes[0]
              const last = nodes[nodes.length - 1]
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault()
                last.focus()
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first.focus()
              }
            }}
          >
            <div className="search-input-wrap">
              <SearchIcon />
              <input
                ref={searchRef}
                className="search-input"
                placeholder="Search a mission, place or collectible…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setSelected(0)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    setSelected((index) => Math.min(index + 1, hits.length - 1))
                  }
                  if (event.key === 'ArrowUp') {
                    event.preventDefault()
                    setSelected((index) => Math.max(index - 1, 0))
                  }
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    openHit(selected)
                  }
                }}
              />
              <kbd className="mono faint tiny">ESC</kbd>
            </div>

            <div className="search-results">
              {hits.length === 0 && (
                <div className="search-empty">
                  {query
                    ? `No match for “${query}”. Try a mission, place or collectible.`
                    : 'Start typing to search.'}
                </div>
              )}
              {hits.map((hit, index) => (
                <div key={hit.key}>
                  {(index === 0 || hits[index - 1].group !== hit.group) && (
                    <div className="search-group">{hit.group}</div>
                  )}
                  <button
                    type="button"
                    className={`search-hit${index === selected ? ' is-selected' : ''}`}
                    onMouseEnter={() => setSelected(index)}
                    onClick={() => openHit(index)}
                  >
                    {hit.kind === 'mission' ? (
                      <span className="hit-num">{String(hit.number).padStart(2, '0')}</span>
                    ) : (
                      <span className="hit-num">
                        {hit.kind === 'collectible' ? (
                          <GemIcon width={13} height={13} />
                        ) : (
                          <CompassIcon width={13} height={13} />
                        )}
                      </span>
                    )}
                    <span className="hit-body">
                      <strong>{hit.title}</strong>
                      <span>{hit.sub}</span>
                    </span>
                    <ChevronRightIcon width={14} height={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="search-foot">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> move
              </span>
              <span>
                <kbd>↵</kbd> open
              </span>
              <span>
                <kbd>/</kbd> anywhere
              </span>
              <span style={{ marginLeft: 'auto' }}>
                {story.done}/{story.total} missions played
              </span>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <CheckIcon /> {toast}
        </div>
      )}

    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { chapters, missions } from '../data/game'
import { useProgress } from '../store/progress'
import { storyProgress } from '../lib/progress'
import { Bar, EmptyState } from '../components/ui'
import { MissionRow } from '../components/MissionRow'
import {
  AlertIcon,
  EyeOffIcon,
  FlagIcon,
  ListIcon,
  MapPinIcon,
  UsersIcon,
} from '../components/Icons'

type Status = 'all' | 'left' | 'done'

export function Walkthrough() {
  const { state } = useProgress()
  const location = useLocation()
  const [status, setStatus] = useState<Status>('all')
  const [chapterFilter, setChapterFilter] = useState('all')
  const story = storyProgress(state)

  const visible = useMemo(() => {
    return missions.filter((mission) => {
      if (chapterFilter !== 'all' && mission.chapter !== Number(chapterFilter)) return false
      const done = Boolean(state.missions[mission.id])
      if (status === 'done' && !done) return false
      if (status === 'left' && done) return false
      return true
    })
  }, [chapterFilter, status, state.missions])

  const blocks = chapters
    .map((chapter) => {
      const all = missions.filter((mission) => mission.chapter === chapter.number)
      const items = visible.filter((mission) => mission.chapter === chapter.number)
      const done = all.filter((mission) => state.missions[mission.id]).length
      return { chapter, items, done, total: all.length }
    })
    .filter((block) => block.items.length > 0)

  useEffect(() => {
    if (!location.hash) return
    const node = document.getElementById(location.hash.slice(1))
    if (node) node.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [location.hash])

  return (
    <main className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Story · {missions.length} missions</span>
          <h1 className="page-title">Walkthrough</h1>
          <p className="page-sub">
            Every mission in order, with the playable character, the place and the locks that
            matter. Tick a mission when you finish it.
          </p>
        </div>
        <div style={{ minWidth: 200, flex: '0 1 220px' }}>
          <div className="chapter-info-top">
            <span className="eyebrow is-plain" style={{ fontSize: 10 }}>
              Story progress
            </span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>
              {story.done}/{story.total}
            </span>
          </div>
          <Bar value={story.done} max={story.total} />
          <div className="tiny faint" style={{ marginTop: 6 }}>
            {story.percent}% of the main story
          </div>
        </div>
      </header>

      <div className="filter-bar">
        <div className="seg" role="group" aria-label="Filter by status">
          {(
            [
              ['all', 'All'],
              ['left', 'To play'],
              ['done', 'Played'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={status === value ? 'is-on' : undefined}
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <select
          className="select"
          value={chapterFilter}
          aria-label="Filter by chapter"
          onChange={(event) => setChapterFilter(event.target.value)}
        >
          <option value="all">All chapters</option>
          {chapters.map((chapter) => (
            <option key={chapter.number} value={chapter.number}>
              Ch {chapter.number} · {chapter.name}
            </option>
          ))}
        </select>

        {state.spoilerSafe && (
          <span className="chip chip-amber" title="Use the eye button in the top bar to show briefs">
            <EyeOffIcon /> Briefs hidden
          </span>
        )}

        <span className="filter-count spacer">
          {visible.length} {visible.length === 1 ? 'mission' : 'missions'}
        </span>
      </div>

      {blocks.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={<ListIcon />}
            title="No missions here"
            text="Change the chapter or status filter to see the story again."
          />
        </div>
      ) : (
        blocks.map(({ chapter, items, done, total }) => {
          const complete = done === total
          return (
            <section className="chapter-block" key={chapter.number} id={`chapter-${chapter.number}`}>
              <div className="chapter-head">
                <span className="chapter-badge">Ch {String(chapter.number).padStart(2, '0')}</span>
                <h2>{chapter.name}</h2>
                <div className="chapter-head-meta">
                  <span className="chip">
                    <MapPinIcon /> {chapter.region}
                  </span>
                  <span className="chip">
                    <UsersIcon /> {chapter.playAs}
                  </span>
                  {chapter.pointOfNoReturn && (
                    <span className="chip chip-amber">
                      <FlagIcon /> {chapter.pointOfNoReturn}
                    </span>
                  )}
                </div>
                <Bar value={done} max={total} tone={complete ? 'teal' : 'sunset'} />
                <span className="count">
                  {done}/{total}
                </span>
              </div>
              <div className="chapter-body">
                {items.map((mission) => (
                  <MissionRow key={mission.id} mission={mission} />
                ))}
              </div>
              <div className="chapter-foot">
                <span>{chapter.summary}</span>
                {chapter.pointOfNoReturn && (
                  <span style={{ color: 'var(--amber)', whiteSpace: 'nowrap' }}>
                    <FlagIcon width={11} height={11} style={{ verticalAlign: -1, marginRight: 4 }} />
                    Point of no return: {chapter.pointOfNoReturn}
                  </span>
                )}
              </div>
            </section>
          )
        })
      )}

      <div className="panel" style={{ marginTop: 26 }}>
        <div className="panel-body" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <AlertIcon style={{ width: 18, height: 18, color: 'var(--amber)', flex: 'none', marginTop: 2 }} />
          <div>
            <strong style={{ fontSize: 12.5 }}>No mission replay and no chapter select.</strong>
            <p className="tiny faint" style={{ marginTop: 3, lineHeight: 1.55 }}>
              A finished mission only comes back from an older save. Keep one manual save at the
              start and one at the end of each chapter. The autosave is overwritten after every
              mission.{' '}
              <Link to="/completion" style={{ color: 'var(--muted)', textDecoration: 'underline' }}>
                See the 100% checklist
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

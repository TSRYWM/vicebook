import { Link } from 'react-router-dom'
import { requirements, type Requirement } from '../data/game'
import { useProgress } from '../store/progress'
import {
  completionPercent,
  completedLines,
  formatValue,
  isRequirementComplete,
  requirementValue,
  storyProgress,
} from '../lib/progress'
import { downloadProgress } from '../lib/backup'
import { notify } from '../lib/toast'
import { Bar, Counter, ProgressRing } from '../components/ui'
import {
  CheckIcon,
  ChevronRightIcon,
  DownloadIcon,
  GemIcon,
  ResetIcon,
  TrophyIcon,
} from '../components/Icons'

function RequirementRow({ req }: { req: Requirement }) {
  const { state, setCount } = useProgress()
  const value = requirementValue(req, state)
  const complete = isRequirementComplete(req, state)
  const editable = req.kind === 'count' || req.kind === 'money'
  const step = req.kind === 'money' ? 5000 : 1
  const capped = Math.min(value, req.target)
  const percent = Math.min(100, Math.round((value / req.target) * 100))

  return (
    <div className={`req-row${complete ? ' is-complete' : ''}${editable ? ' is-editable' : ''}`}>
      <div className="req-main">
        <div className="req-name">
          {req.label}
          <span className="req-worth">{req.weight}%</span>
          {complete && <CheckIcon width={13} height={13} style={{ color: 'var(--teal)' }} />}
        </div>
        <div className="req-note">{req.note}</div>
      </div>
      <div className="req-progress">
        <div className="req-progress-top">
          <span>
            {formatValue(req, capped)} / {formatValue(req, req.target)}
          </span>
          <span>{percent}%</span>
        </div>
        <Bar value={capped} max={req.target} tone={complete ? 'teal' : 'sunset'} />
      </div>
      {editable && (
        <div className="req-count">
          <Counter
            label={req.label}
            value={value}
            total={req.total}
            step={step}
            onChange={(next) => setCount(req.id, next)}
            size="sm"
          />
        </div>
      )}
    </div>
  )
}

const groupOrder = ['Story & Tasks', 'Exploration & Activities', 'Discovery'] as const

export function Completion() {
  const { state, reset } = useProgress()
  const percent = completionPercent(state)
  const lines = completedLines(state)
  const story = storyProgress(state)
  const remaining = Math.round((100 - percent) * 10) / 10

  const confirmReset = () => {
    const ok = window.confirm(
      'Reset all progress on this device? This clears mission ticks, notes and counters. It cannot be undone.',
    )
    if (!ok) return
    reset()
    notify('Progress reset')
  }

  return (
    <main className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">A Long Road · gold trophy</span>
          <h1 className="page-title">100% completion</h1>
          <p className="page-sub">
            The full list: {requirements.length} lines in three groups. Story completion alone is
            half of the total, so the story is the fastest way to move the bar.
          </p>
        </div>
        <Link to="/collectibles" className="btn">
          <GemIcon /> Collectible tracker
        </Link>
      </header>

      <section className="completion-top">
        <ProgressRing
          value={percent}
          max={100}
          size={150}
          stroke={11}
          display={`${percent}%`}
          caption="complete"
        />
        <div>
          <span className="eyebrow">Your save · weighted progress</span>
          <h2 style={{ marginTop: 8 }}>The long road to 100%</h2>
          <p>
            {requirements.length} requirements, each worth a set slice of the total. Story and tasks
            carry 77%, the exploration and activity lines 20%, and discovery 3%.
          </p>
          <div className="completion-stats">
            <div>
              <strong>
                {lines} / {requirements.length}
              </strong>
              <span>Lines complete</span>
            </div>
            <div>
              <strong>
                {story.done} / {story.total}
              </strong>
              <span>Story missions</span>
            </div>
            <div>
              <strong>{remaining}%</strong>
              <span>Weight left</span>
            </div>
            <div>
              <strong>{percent}%</strong>
              <span>Total</span>
            </div>
          </div>
        </div>
      </section>

      {groupOrder.map((group) => {
        const rows = requirements.filter((req) => req.group === group)
        const done = rows.filter((req) => isRequirementComplete(req, state)).length
        const weight = rows.reduce((sum, req) => sum + req.weight, 0)
        return (
          <section key={group} aria-labelledby={`group-${group}`}>
            <div className="group-head">
              <h2 id={`group-${group}`}>{group}</h2>
              <span>
                {done}/{rows.length} lines · {weight}% of 100%
              </span>
            </div>
            <div className="req-table">
              {rows.map((req) => (
                <RequirementRow key={req.id} req={req} />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
              {group === 'Story & Tasks' ? (
                <Link to="/walkthrough" className="section-link">
                  Open the walkthrough <ChevronRightIcon width={12} height={12} />
                </Link>
              ) : group === 'Exploration & Activities' ? (
                <Link to="/collectibles" className="section-link">
                  Manage finds and card sets <ChevronRightIcon width={12} height={12} />
                </Link>
              ) : (
                <Link to="/leonida" className="section-link">
                  Scan Leonida <ChevronRightIcon width={12} height={12} />
                </Link>
              )}
            </div>
          </section>
        )
      })}

      <div className="panel" style={{ marginTop: 32 }}>
        <div className="panel-body" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <TrophyIcon style={{ width: 20, height: 20, color: 'var(--gold)', flex: 'none', marginTop: 2 }} />
          <div>
            <strong style={{ fontSize: 12.5 }}>A Long Road, and a few rules.</strong>
            <p className="tiny faint" style={{ marginTop: 4, lineHeight: 1.6 }}>
              The 100% list opens after you finish the main story: Progress, then Stats, then 100%
              Completion. Work done during the story already counts. Many collectible types are not
              on the list at all, and most lines need part of a set, not all of it. Reaching 100%
              awards the gold trophy A Long Road.
            </p>
          </div>
        </div>
      </div>

      <div className="reset-note">
        <span>
          Progress is saved in this browser only. Export a backup before you clear site data or move
          to another device.
        </span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              downloadProgress(state)
              notify('Progress backup downloaded')
            }}
          >
            <DownloadIcon /> Export backup
          </button>
          <button type="button" className="btn btn-sm" onClick={confirmReset}>
            <ResetIcon /> Reset progress
          </button>
        </div>
      </div>

      <footer className="foot-note">
        <p>
          Requirements and weights follow the in-game 100% list as reported in launch-window
          walkthroughs. Your save is the final word.
        </p>
        <p>Unofficial fan project. Not affiliated with Rockstar Games.</p>
      </footer>
    </main>
  )
}

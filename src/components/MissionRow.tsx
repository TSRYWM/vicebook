import { Link } from 'react-router-dom'
import type { Mission, MissionFlag } from '../data/game'
import { flagLabels } from '../data/flags'
import { useProgress } from '../store/progress'
import { CheckIcon, ChevronRightIcon, FlagIcon } from './Icons'

const flagConfig: Record<MissionFlag, { short: string; className: string }> = {
  'point-of-no-return': { short: 'No return', className: 'chip chip-amber' },
  missable: { short: 'Missable', className: 'chip chip-pink' },
  choice: { short: 'Choice', className: 'chip chip-violet' },
  unlocks: { short: 'Unlocks', className: 'chip chip-teal' },
}

export function FlagChips({ flags, compact = false }: { flags?: MissionFlag[]; compact?: boolean }) {
  if (!flags?.length) return null
  return (
    <>
      {flags.map((flag) => (
        <span key={flag} className={flagConfig[flag].className}>
          {flag === 'point-of-no-return' ? <FlagIcon /> : null}
          {compact ? flagConfig[flag].short : flagLabels[flag]}
        </span>
      ))}
    </>
  )
}

export function MissionRow({ mission }: { mission: Mission }) {
  const { state, toggleMission } = useProgress()
  const done = Boolean(state.missions[mission.id])

  return (
    <article className={`mission-row${done ? ' is-done' : ''}`}>
      <button
        type="button"
        className={`m-check${done ? ' is-on' : ''}`}
        aria-pressed={done}
        aria-label={done ? `Mark ${mission.name} as not played` : `Mark ${mission.name} as played`}
        onClick={() => toggleMission(mission.id)}
      >
        <CheckIcon />
      </button>
      <div className="m-body">
        <div className="m-top">
          <span className="m-num mono">{String(mission.number).padStart(2, '0')}</span>
          <span className="m-name">{mission.name}</span>
        </div>
        <div className="m-detail">
          <span>{mission.playAs}</span>
          <span className="dot" />
          <span>{mission.location}</span>
          {done && (
            <>
              <span className="dot" />
              <span style={{ color: 'var(--teal)' }}>Played</span>
            </>
          )}
        </div>
        {!state.spoilerSafe && mission.brief && <p className="m-brief">{mission.brief}</p>}
      </div>
      <div className="m-flags">
        <FlagChips flags={mission.flags} compact />
        <ChevronRightIcon className="m-arrow" />
      </div>
      <Link
        to={`/missions/${mission.id}`}
        className="m-link"
        aria-label={`Open the guide for mission ${mission.number}, ${mission.name}`}
      />
    </article>
  )
}

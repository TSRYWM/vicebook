import { prepChecklist } from '../data/game'
import { useProgress } from '../store/progress'
import { CheckIcon } from './Icons'

/**
 * The checklist is per chapter, not per mission: the same save and timed-job
 * checks apply to every mission in a chapter.
 */
export function PrepChecklist({ chapter }: { chapter: number }) {
  const { state, togglePrep } = useProgress()

  return (
    <div className="panel-body tight">
      {prepChecklist.map((item) => {
        const key = `${chapter}:${item.id}`
        const on = Boolean(state.prep[key])
        return (
          <button
            key={item.id}
            type="button"
            className={`check-row${on ? ' is-on' : ''}`}
            aria-pressed={on}
            onClick={() => togglePrep(key)}
          >
            <span className="check-box">
              <CheckIcon />
            </span>
            <span>
              <strong style={{ fontSize: 12.5, fontWeight: 500, display: 'block' }}>
                {item.label}
              </strong>
              <span className="tiny faint" style={{ display: 'block', marginTop: 2 }}>
                {item.hint}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

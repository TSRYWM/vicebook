import { useState } from 'react'
import type { Mission } from '../data/game'
import { missionFlows } from '../data/flows'
import { useProgress } from '../store/progress'
import { EyeIcon, ListIcon } from './Icons'

export function MissionFlow({ mission }: { mission: Mission }) {
  const { state } = useProgress()
  const [open, setOpen] = useState(false)
  const beats = missionFlows[mission.number] ?? []
  const hidden = state.spoilerSafe && !open

  return (
    <section className="panel" aria-labelledby="flow-title">
      <div className="panel-head">
        <h2 id="flow-title">
          <ListIcon /> Mission flow
        </h2>
        <span className="chip">{beats.length + 2} beats</span>
      </div>
      <div className="panel-body">
        {hidden ? (
          <div className="flow-gate">
            <p className="small muted">
              Spoiler-safe mode hides the mission beats. Show them when you are ready.
            </p>
            <button type="button" className="btn btn-sm" onClick={() => setOpen(true)}>
              <EyeIcon /> Show mission flow
            </button>
          </div>
        ) : (
          <>
            <ol className="flow-list">
              <li>Start point: {mission.location}.</li>
              {beats.map((beat, index) => (
                <li key={index}>{beat}</li>
              ))}
              <li>Finish the mission, then keep a manual save.</li>
            </ol>
            <p className="tiny faint flow-note">
              Summary of public walkthroughs. Check the on-screen objective before you rely on a
              route.
            </p>
          </>
        )}
      </div>
    </section>
  )
}

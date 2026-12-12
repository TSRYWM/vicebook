import { Link, useParams } from 'react-router-dom'
import { chapters, getMission, missions } from '../data/game'
import { flagLabels } from '../data/flags'
import { useProgress } from '../store/progress'
import { notify } from '../lib/toast'
import { EmptyState, SpoilerText } from '../components/ui'
import { MissionFlow } from '../components/MissionFlow'
import { PrepChecklist } from '../components/PrepChecklist'
import {
  AlertIcon,
  BookIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CompassIcon,
  FlagIcon,
  ListIcon,
  MapPinIcon,
  SaveIcon,
  UsersIcon,
} from '../components/Icons'

export function MissionDetail() {
  const { id } = useParams()
  const { state, toggleMission, setNote } = useProgress()
  const mission = getMission(id)

  if (!mission) {
    return (
      <main className="page">
        <div className="panel">
          <EmptyState
            icon={<CompassIcon />}
            title="Mission not found"
            text="That link does not match a mission. Open the walkthrough to pick one."
          />
          <div style={{ textAlign: 'center', paddingBottom: 30 }}>
            <Link to="/walkthrough" className="btn btn-primary">
              Open walkthrough
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const chapter = chapters.find((item) => item.number === mission.chapter)
  const index = missions.findIndex((item) => item.id === mission.id)
  const prev = index > 0 ? missions[index - 1] : undefined
  const next = index < missions.length - 1 ? missions[index + 1] : undefined
  const done = Boolean(state.missions[mission.id])
  const note = state.notes[mission.id] ?? ''
  const primaryFlag = mission.flags?.includes('point-of-no-return')
    ? 'point-of-no-return'
    : mission.flags?.[0]

  const toggle = () => {
    toggleMission(mission.id)
    notify(done ? `${mission.name} marked as not played` : `${mission.name} marked as played`)
  }

  return (
    <main className="page">
      <div className="detail-top">
        <section className="mission-hero">
          <span className="mission-index">{String(mission.number).padStart(2, '0')}</span>
          <div className="chapter-label">
            <span className="chip chip-pink">
              Chapter {mission.chapter} · {chapter?.name}
            </span>
            <span className="chip">{mission.playAs}</span>
          </div>
          <h1>{mission.name}</h1>
          <p className="mission-brief">
            <SpoilerText enabled={state.spoilerSafe}>{mission.brief}</SpoilerText>
          </p>

          <div className="mission-chips">
            <span className="chip">
              <MapPinIcon /> {mission.location}
            </span>
            <span className="chip">
              <CompassIcon /> {mission.region}
            </span>
          </div>

          {mission.note && (
            <div
              className={primaryFlag === 'point-of-no-return' ? 'callout is-danger' : 'callout'}
              style={{ marginTop: 18 }}
            >
              <AlertIcon />
              <div>
                <strong>{primaryFlag ? flagLabels[primaryFlag] : 'Field note'}</strong>
                {mission.note}
              </div>
            </div>
          )}

          <div className="mission-hero-actions">
            <button type="button" className={`btn ${done ? '' : 'btn-primary'}`} onClick={toggle}>
              <CheckIcon /> {done ? 'Played — mark not played' : 'Mark as played'}
            </button>
            <Link to="/walkthrough" className="btn">
              <ListIcon /> Walkthrough
            </Link>
          </div>
        </section>

        <aside className="panel" aria-labelledby="glance-title">
          <div className="panel-head">
            <h2 id="glance-title">
              <BookIcon /> At a glance
            </h2>
            <span className={`chip ${done ? 'chip-teal' : ''}`}>{done ? 'Played' : 'To play'}</span>
          </div>
          <div className="panel-body">
            <div className="detail-list">
              <div className="detail-list-row">
                <span>
                  <ListIcon /> Mission number
                </span>
                <strong>#{mission.number}</strong>
              </div>
              <div className="detail-list-row">
                <span>
                  <BookIcon /> Chapter
                </span>
                <strong>
                  {mission.chapter} · {chapter?.name}
                </strong>
              </div>
              <div className="detail-list-row">
                <span>
                  <UsersIcon /> You play
                </span>
                <strong>{mission.playAs}</strong>
              </div>
              <div className="detail-list-row">
                <span>
                  <MapPinIcon /> Where
                </span>
                <strong>{mission.location}</strong>
              </div>
              <div className="detail-list-row">
                <span>
                  <CompassIcon /> Region
                </span>
                <strong>{mission.region}</strong>
              </div>
              {chapter?.pointOfNoReturn && (
                <div className="detail-list-row">
                  <span>
                    <FlagIcon /> Chapter lock
                  </span>
                  <strong style={{ color: 'var(--amber)' }}>{chapter.pointOfNoReturn}</strong>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      <div className="mission-layout">
        <div className="stack">
          <MissionFlow mission={mission} />

          <section className="panel" aria-labelledby="prep-title">
            <div className="panel-head">
              <h2 id="prep-title">
                <FlagIcon /> Before you play
              </h2>
              <span className="chip chip-amber">Chapter {mission.chapter} check</span>
            </div>
            <PrepChecklist chapter={mission.chapter} />
          </section>

          <section className="panel" aria-labelledby="notes-title">
            <div className="panel-head">
              <h2 id="notes-title">
                <SaveIcon /> Your notes
              </h2>
              <span className="chip">{note.length} chars</span>
            </div>
            <div className="panel-body">
              <textarea
                className="notes-area"
                value={note}
                placeholder="Loot, codes, a route that worked, a mission you must not skip…"
                aria-labelledby="notes-title"
                onChange={(event) => setNote(mission.id, event.target.value)}
              />
              <div className="notes-foot">
                <span>Saved on this device as you type</span>
                <span>Not shared</span>
              </div>
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="panel" aria-labelledby="context-title">
            <div className="panel-head">
              <h2 id="context-title">
                <CompassIcon /> Chapter context
              </h2>
            </div>
            <div className="panel-body">
              <div className="display" style={{ fontSize: 27, lineHeight: 1 }}>
                {chapter?.name}
              </div>
              <p className="small muted" style={{ marginTop: 7, lineHeight: 1.55 }}>
                {chapter?.summary}
              </p>
              <div className="detail-list" style={{ marginTop: 12 }}>
                <div className="detail-list-row">
                  <span>Region</span>
                  <strong>{chapter?.region}</strong>
                </div>
                <div className="detail-list-row">
                  <span>County</span>
                  <strong>{chapter?.county}</strong>
                </div>
                <div className="detail-list-row">
                  <span>You play</span>
                  <strong>{chapter?.playAs}</strong>
                </div>
              </div>
              <Link
                to={`/walkthrough#chapter-${mission.chapter}`}
                className="btn btn-sm"
                style={{ marginTop: 16, width: '100%' }}
              >
                See all Chapter {mission.chapter} missions <ChevronRightIcon />
              </Link>
            </div>
          </section>

          <section className="panel" aria-labelledby="nearby-title">
            <div className="panel-head">
              <h2 id="nearby-title">
                <ListIcon /> Around this mission
              </h2>
            </div>
            <div className="panel-body tight" style={{ paddingTop: 8, paddingBottom: 8 }}>
              {missions
                .filter(
                  (item) =>
                    item.chapter === mission.chapter &&
                    Math.abs(item.number - mission.number) <= 2 &&
                    item.id !== mission.id,
                )
                .map((item) => (
                  <Link key={item.id} to={`/missions/${item.id}`} className="detail-list-row">
                    <span style={{ color: 'var(--muted)' }}>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--faint)' }}>
                        {String(item.number).padStart(2, '0')}
                      </span>
                      {item.name}
                    </span>
                    {state.missions[item.id] ? (
                      <CheckIcon style={{ width: 14, height: 14, color: 'var(--teal)' }} />
                    ) : (
                      <ChevronRightIcon style={{ width: 14, height: 14, color: 'var(--faint)' }} />
                    )}
                  </Link>
                ))}
            </div>
          </section>
        </div>
      </div>

      <nav className="prev-next" aria-label="Nearby missions">
        {prev ? (
          <Link to={`/missions/${prev.id}`} className="pn-link">
            <span>
              <ChevronLeftIcon /> Previous mission
            </span>
            <strong>
              {String(prev.number).padStart(2, '0')} · {prev.name}
            </strong>
          </Link>
        ) : (
          <span className="pn-link is-empty">
            <span>
              <ChevronLeftIcon /> Start
            </span>
            <strong>The first mission</strong>
          </span>
        )}
        {next ? (
          <Link to={`/missions/${next.id}`} className="pn-link next">
            <span>
              Next mission <ChevronRightIcon />
            </span>
            <strong>
              {String(next.number).padStart(2, '0')} · {next.name}
            </strong>
          </Link>
        ) : (
          <span className="pn-link next is-empty">
            <span>
              End <ChevronRightIcon />
            </span>
            <strong>The credits</strong>
          </span>
        )}
      </nav>

      <footer className="foot-note">
        <p>
          Mission briefs summarize public walkthroughs and the in-game flow. Check the objective on
          screen before you rely on a route. Notes stay in this browser.
        </p>
        <p>GTA VI is a trademark of Rockstar Games. Unofficial fan project.</p>
      </footer>
    </main>
  )
}

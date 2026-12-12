import { Link } from 'react-router-dom'
import {
  chapters,
  keyFacts,
  missionCountByChapter,
  missions,
  pointsOfNoReturn,
  regions,
  requirements,
} from '../data/game'
import { useProgress } from '../store/progress'
import { PrepChecklist } from '../components/PrepChecklist'
import {
  completionPercent,
  completedLines,
  groupProgress,
  storyProgress,
} from '../lib/progress'
import { Bar, ProgressRing, SpoilerText } from '../components/ui'
import { FlagChips } from '../components/MissionRow'
import {
  AlertIcon,
  ArrowRightIcon,
  BookIcon,
  ChevronRightIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
  SaveIcon,
  SparkIcon,
  TrophyIcon,
} from '../components/Icons'

export function Overview() {
  const { state } = useProgress()
  const story = storyProgress(state)
  const nextMission = missions.find((mission) => !state.missions[mission.id])
  const percent = completionPercent(state)
  const lines = completedLines(state)
  const storyGroup = groupProgress(state, 'Story & Tasks')
  const explorationGroup = groupProgress(state, 'Exploration & Activities')
  const discoveryGroup = groupProgress(state, 'Discovery')
  const chapterStats = missionCountByChapter.map((chapter) => {
    const done = missions.filter(
      (mission) => mission.chapter === chapter.number && state.missions[mission.id],
    ).length
    return { ...chapter, done }
  })
  const chaptersDone = chapterStats.filter((chapter) => chapter.done === chapter.total).length
  const nextChapter = chapters.find((chapter) => chapter.number === nextMission?.chapter)

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-inner">
          <span className="eyebrow">GTA VI · Walkthrough companion</span>
          <h1>
            Your road <br />
            through Leonida.
          </h1>
          <p>
            All {missions.length} story missions, the {pointsOfNoReturn.length} chapter locks and
            every line to 100%. Tick missions as you play and the guide keeps your place.
          </p>
          <div className="hero-actions">
            {nextMission ? (
              <Link to={`/missions/${nextMission.id}`} className="btn btn-primary">
                Continue: {nextMission.name} <ArrowRightIcon />
              </Link>
            ) : (
              <Link to="/completion" className="btn btn-primary">
                Story complete — track 100% <ArrowRightIcon />
              </Link>
            )}
            <Link to="/walkthrough" className="btn">
              Open walkthrough
            </Link>
          </div>
          <div className="hero-meta">
            <div>
              <strong>{missions.length}</strong>
              <span>Story missions</span>
            </div>
            <div>
              <strong>{chapters.length}</strong>
              <span>Chapters</span>
            </div>
            <div>
              <strong>{regions.length}</strong>
              <span>Regions</span>
            </div>
            <div>
              <strong>{lines}/{requirements.length}</strong>
              <span>100% lines</span>
            </div>
          </div>
        </div>
      </section>

      <div className="stat-row" style={{ marginTop: 20 }}>
        <div className="stat">
          <div className="stat-label">
            <BookIcon width={12} height={12} /> Story
          </div>
          <div className="stat-value">
            {story.done}
            <small>/ {story.total}</small>
          </div>
          <div className="bar" style={{ marginTop: 10 }}>
            <span style={{ width: `${story.percent}%` }} />
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">
            <ClockIcon width={12} height={12} /> Left to play
          </div>
          <div className="stat-value">
            {story.total - story.done}
            <small>missions</small>
          </div>
          <div className="stat-delta" style={{ color: 'var(--muted)' }}>
            {chaptersDone}/{chapters.length} chapters complete
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">
            <TrophyIcon width={12} height={12} /> Completion
          </div>
          <div className="stat-value">
            {Math.round(percent)}
            <small>%</small>
          </div>
          <div className="stat-delta">
            <SparkIcon width={11} height={11} style={{ verticalAlign: -1, marginRight: 3 }} />
            {lines}/{requirements.length} lines complete
          </div>
        </div>
      </div>

      <div className="dash-grid">
        <div className="stack">
          <section className="next-card" aria-labelledby="next-title">
            <div className="next-card-top">
              <span className="eyebrow" id="next-title">
                {nextMission ? 'Next up' : 'Story complete'}
              </span>
              {nextChapter && (
                <span className="chip chip-pink">
                  Chapter {nextChapter.number} · {nextChapter.name}
                </span>
              )}
            </div>

            {nextMission ? (
              <>
                <div className="next-mission">
                  <div className="next-num">{String(nextMission.number).padStart(2, '0')}</div>
                  <div>
                    <h3>{nextMission.name}</h3>
                    <p>
                      <SpoilerText enabled={state.spoilerSafe}>{nextMission.brief}</SpoilerText>
                    </p>
                  </div>
                </div>
                <div className="next-foot">
                  <span className="chip">{nextMission.playAs}</span>
                  <span className="chip">
                    <MapPinIcon /> {nextMission.location}
                  </span>
                  <FlagChips flags={nextMission.flags} compact />
                  <Link to={`/missions/${nextMission.id}`} className="btn btn-primary btn-sm">
                    Open guide <ArrowRightIcon />
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="next-mission">
                  <div className="next-num">91</div>
                  <div>
                    <h3>The credits are behind you.</h3>
                    <p>
                      Free roam returns just before the Meet Abe prompt. Finish the 100% list
                      or replay the finale for the other ending.
                    </p>
                  </div>
                </div>
                <div className="next-foot">
                  <Link to="/completion" className="btn btn-primary btn-sm">
                    Track 100% <ArrowRightIcon />
                  </Link>
                  <Link to="/collectibles" className="btn btn-sm">
                    Collectibles
                  </Link>
                </div>
              </>
            )}
          </section>

          <section className="panel" aria-labelledby="chapters-title">
            <div className="panel-head">
              <h2 id="chapters-title">
                <BookIcon /> Chapter progress
              </h2>
              <Link to="/walkthrough" className="section-link">
                All missions <ChevronRightIcon width={12} height={12} />
              </Link>
            </div>
            <div className="panel-body tight">
              <div className="chapter-list">
                {chapterStats.map((chapter) => {
                  const done = chapter.done === chapter.total
                  const active = nextMission?.chapter === chapter.number
                  return (
                    <Link
                      key={chapter.number}
                      to={`/walkthrough#chapter-${chapter.number}`}
                      className={`chapter-line${done ? ' is-done' : ''}${active ? ' is-active' : ''}`}
                    >
                      <span className="chapter-num">{String(chapter.number).padStart(2, '0')}</span>
                      <div className="chapter-info">
                        <div className="chapter-info-top">
                          <strong>{chapter.name}</strong>
                          <span>{chapter.region}</span>
                        </div>
                        <Bar value={chapter.done} max={chapter.total} tone={done ? 'teal' : 'sunset'} />
                      </div>
                      <em>
                        {chapter.done}/{chapter.total}
                      </em>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="panel" aria-labelledby="prep-title">
            <div className="panel-head">
              <h2 id="prep-title">
                <FlagIcon /> Before you play
              </h2>
              <span className="chip chip-amber">
                Chapter {nextMission?.chapter ?? chapters.length} check
              </span>
            </div>
            <PrepChecklist chapter={nextMission?.chapter ?? chapters.length} />
          </section>
        </div>

        <div className="stack">
          <section className="panel" aria-labelledby="completion-title">
            <div className="panel-head">
              <h2 id="completion-title">
                <TrophyIcon /> 100% tracker
              </h2>
              <Link to="/completion" className="section-link">
                Open <ChevronRightIcon width={12} height={12} />
              </Link>
            </div>
            <div className="panel-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                <ProgressRing value={percent} max={100} size={112} stroke={8} caption="complete" />
                <div style={{ flex: 1, minWidth: 150 }}>
                  <div className="tiny muted">Weighted across 35 lines</div>
                  <div className="display" style={{ fontSize: 26, marginTop: 2 }}>
                    {lines} of {requirements.length} done
                  </div>
                  <div className="tiny faint" style={{ marginTop: 4, lineHeight: 1.5 }}>
                    Story is 50% of the total. The rest is side work, finds and discovery.
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 18, display: 'grid', gap: 11 }}>
                {[
                  { label: 'Story & tasks', data: storyGroup, tone: 'sunset' as const, weight: '77%' },
                  { label: 'Exploration', data: explorationGroup, tone: 'teal' as const, weight: '20%' },
                  { label: 'Discovery', data: discoveryGroup, tone: 'violet' as const, weight: '3%' },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="chapter-info-top">
                      <strong style={{ fontSize: 11.5 }}>{row.label}</strong>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--faint)' }}>
                        {row.data.percent}% · worth {row.weight}
                      </span>
                    </div>
                    <Bar value={row.data.percent} max={100} tone={row.tone} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="panel" aria-labelledby="pnr-title">
            <div className="panel-head">
              <h2 id="pnr-title">
                <AlertIcon /> Points of no return
              </h2>
              <span className="chip chip-amber">5 locks</span>
            </div>
            <div className="panel-body" style={{ paddingTop: 14 }}>
              <div className="pnr-list">
                {pointsOfNoReturn.map((pnr) => (
                  <Link key={pnr.missionId} to={`/missions/${pnr.missionId}`} className="pnr-row">
                    <FlagIcon />
                    <span style={{ minWidth: 0 }}>
                      <strong>
                        Ch {pnr.chapter} · {pnr.mission}
                      </strong>
                      <span>{pnr.locks}</span>
                    </span>
                    <ChevronRightIcon width={14} height={14} style={{ color: 'var(--faint)' }} />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="panel" aria-labelledby="facts-title">
            <div className="panel-head">
              <h2 id="facts-title">
                <SaveIcon /> Field facts
              </h2>
              <Link to="/leonida" className="section-link">
                Leonida <ChevronRightIcon width={12} height={12} />
              </Link>
            </div>
            <div className="panel-body">
              <div className="fact-grid">
                {keyFacts.slice(0, 4).map((fact) => (
                  <div className="fact" key={fact.label}>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <footer className="foot-note">
        <p>
          Unofficial fan guide for Grand Theft Auto VI. Not affiliated with Rockstar Games.
          Mission counts and 100% targets are the launch-window figures. Progress is stored in this
          browser only.
        </p>
        <p>
          Data checked December 2026 ·{' '}
          <Link to="/leonida" style={{ color: 'var(--muted)' }}>
            Leonida field guide
          </Link>
        </p>
      </footer>
    </main>
  )
}

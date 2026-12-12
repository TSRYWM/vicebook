import { Link } from 'react-router-dom'
import {
  chapters,
  counties,
  keyFacts,
  missionCountByChapter,
  pointsOfNoReturn,
  regions,
} from '../data/game'
import {
  ArrowUpRightIcon,
  BookIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
  ResetIcon,
  SaveIcon,
  TrophyIcon,
  UsersIcon,
} from '../components/Icons'

const factIcons = [BookIcon, ClockIcon, SaveIcon, ResetIcon, UsersIcon, TrophyIcon]

export function Leonida() {
  return (
    <main className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Field guide · State of Leonida</span>
          <h1 className="page-title">Leonida</h1>
          <p className="page-sub">
            Rockstar’s version of Florida: five counties, six headline regions and a story that
            moves from the Keys to Vice City. Here is where everything sits.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="chip">~175 km²</span>
          <span className="chip">5 counties</span>
          <span className="chip">6 regions</span>
          <span className="chip">60–80 h story</span>
        </div>
      </header>

      <section aria-labelledby="regions-title">
        <div className="section-head">
          <h2 className="section-title" id="regions-title">
            The six regions
          </h2>
          <Link to="/walkthrough" className="section-link">
            Mission list <ArrowUpRightIcon width={12} height={12} />
          </Link>
        </div>
        <div className="region-grid">
          {regions.map((region) => (
            <article className="region-card" key={region.id}>
              <div className="region-top">
                <span className="chip">{region.county}</span>
                <span className="chip chip-amber">{region.chapters}</span>
              </div>
              <h3>{region.name}</h3>
              <p>{region.blurb}</p>
              <div className="region-foot">
                {region.highlights.slice(0, 3).map((highlight) => (
                  <span key={highlight}>
                    <MapPinIcon /> {highlight}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="route-title">
        <div className="section-head">
          <h2 className="section-title" id="route-title">
            The story route
          </h2>
          <span className="chip chip-amber">
            <FlagIcon /> 5 points of no return
          </span>
        </div>

        <div className="card pad">
          <div className="timeline">
            {missionCountByChapter.map((chapter) => {
              const lock = pointsOfNoReturn.find((pnr) => pnr.chapter === chapter.number)
              return (
                <div className={`timeline-item${lock ? ' is-point' : ''}`} key={chapter.number}>
                  <div className="timeline-chapter">CH {String(chapter.number).padStart(2, '0')}</div>
                  <div className="timeline-node">
                    <i />
                  </div>
                  <div className="timeline-body">
                    <strong>
                      <Link to={`/walkthrough#chapter-${chapter.number}`}>{chapter.name}</Link>
                    </strong>
                    <p>
                      {chapter.region} · {chapter.total} missions · {chapter.playAs}
                    </p>
                    {lock && (
                      <p>
                        Lock: <Link to={`/missions/${lock.missionId}`} className="link">{lock.mission}</Link>.{' '}
                        {lock.locks}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
            <div className="timeline-item">
              <div className="timeline-chapter">END</div>
              <div className="timeline-node">
                <i />
              </div>
              <div className="timeline-body">
                <strong>Credits and free roam</strong>
                <p>
                  After the credits you return just before the Meet Abe prompt. Free roam, both
                  characters and the 100% checklist stay open.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="dash-grid" style={{ marginTop: 34 }}>
        <section className="panel" aria-labelledby="counties-title">
          <div className="panel-head">
            <h2 id="counties-title">
              <MapPinIcon /> The five counties
            </h2>
            <span className="chip">Official map</span>
          </div>
          <div className="panel-body">
            <div className="county-grid">
              {counties.map((county) => (
                <div className="county" key={county.name}>
                  <strong>{county.name}</strong>
                  <span>{county.side}</span>
                  <span style={{ marginTop: 4 }}>{county.places}</span>
                </div>
              ))}
            </div>
            <p className="tiny faint" style={{ marginTop: 14, lineHeight: 1.55 }}>
              Lake Leonida sits in the middle of the state, on the border of Kelly and Leonard
              counties. The Leonida Keys run south from Key Lento to Mile Zero Air Station.
            </p>
          </div>
        </section>

        <section className="panel" aria-labelledby="facts-title">
          <div className="panel-head">
            <h2 id="facts-title">
              <BookIcon /> Rules of the road
            </h2>
          </div>
          <div className="panel-body" style={{ paddingTop: 6, paddingBottom: 6 }}>
            <div className="fact-list">
              {keyFacts.map((fact, index) => {
                const Icon = factIcons[index] ?? BookIcon
                return (
                  <div className="fact-row" key={fact.label}>
                    <Icon />
                    <div>
                      <h3>
                        {fact.label}: {fact.value}
                      </h3>
                      <p>{fact.detail}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>

      <section className="section" aria-labelledby="chapters-title">
        <div className="section-head">
          <h2 className="section-title" id="chapters-title">
            Chapters at a glance
          </h2>
          <Link to="/walkthrough" className="section-link">
            Open walkthrough <ArrowUpRightIcon width={12} height={12} />
          </Link>
        </div>
        <div className="panel">
          {chapters.map((chapter) => {
            const total = missionCountByChapter.find((item) => item.number === chapter.number)?.total ?? 0
            return (
              <Link
                key={chapter.number}
                to={`/walkthrough#chapter-${chapter.number}`}
                className="mission-row"
                style={{ gridTemplateColumns: '44px minmax(0,1fr) auto' }}
              >
                <span className="m-num" style={{ textAlign: 'center', fontSize: 12 }}>
                  {String(chapter.number).padStart(2, '0')}
                </span>
                <span className="m-body">
                  <span className="m-top">
                    <span className="m-name">{chapter.name}</span>
                  </span>
                  <span className="m-detail">
                    <span>
                      {chapter.region} · {chapter.county}
                    </span>
                    <span className="dot" />
                    <span>{chapter.playAs}</span>
                  </span>
                </span>
                <span className="chip">{total} missions</span>
              </Link>
            )
          })}
        </div>
      </section>

      <footer className="foot-note">
        <p>
          Region names, counties and story order follow Rockstar’s official map and public
          walkthroughs. The map is a condensed version of Florida, not a real place.
        </p>
        <p>GTA VI is a trademark of Rockstar Games. Unofficial fan project.</p>
      </footer>
    </main>
  )
}

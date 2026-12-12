import { cardSets, collectibleWhere, requirements, type Requirement } from '../data/game'
import { useProgress } from '../store/progress'
import {
  cardSetValue,
  formatValue,
  groupProgress,
  requirementValue,
} from '../lib/progress'
import { Bar, Counter, ProgressRing } from '../components/ui'
import { CheckIcon, ChevronRightIcon, GemIcon, MapPinIcon, SparkIcon } from '../components/Icons'
import { Link } from 'react-router-dom'

function CollectibleCard({ req }: { req: Requirement }) {
  const { state, setCount } = useProgress()
  const value = requirementValue(req, state)
  const complete = value >= req.target

  return (
    <div className={`counter-card${complete ? ' is-complete' : ''}`}>
      <div className="counter-head">
        <div>
          <h3>{req.label}</h3>
          <p>{req.note}</p>
        </div>
        {complete && <CheckIcon width={16} height={16} style={{ color: 'var(--teal)', flex: 'none' }} />}
      </div>
      <div className="counter-value">
        <strong>{formatValue(req, value)}</strong> / {formatValue(req, req.total)}
      </div>
      <Bar value={value} max={req.total} tone={complete ? 'teal' : 'violet'} />
      {collectibleWhere[req.id] && (
        <span className="chip" style={{ alignSelf: 'flex-start' }}>
          <MapPinIcon /> {collectibleWhere[req.id]}
        </span>
      )}
      <div className="counter-foot">
        <span>Target {formatValue(req, req.target)}</span>
        <Counter
          label={req.label}
          value={value}
          total={req.total}
          onChange={(next) => setCount(req.id, next)}
          size="sm"
        />
      </div>
    </div>
  )
}

export function Collectibles() {
  const { state, toggleCardSet } = useProgress()
  const exploration = groupProgress(state, 'Exploration & Activities')
  const discovery = groupProgress(state, 'Discovery')
  const cardsDone = cardSetValue(state)
  const cardsCollected = cardSets
    .filter((set) => state.cardSets[set.id])
    .reduce((sum, set) => sum + set.size, 0)
  const cardTotal = cardSets.reduce((sum, set) => sum + set.size, 0)
  const waink = requirements.find((req) => req.id === 'waink')
  const underwater = requirements.find((req) => req.id === 'underwater')
  const cardTarget = requirements.find((req) => req.id === 'cards')?.target ?? 15
  const explorationReqs = requirements.filter(
    (req) => req.group === 'Exploration & Activities' && req.kind !== 'sets',
  )
  const discoveryReqs = requirements.filter((req) => req.group === 'Discovery')
  const groups = Array.from(new Set(cardSets.map((set) => set.group)))

  return (
    <main className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Field finds · Leonida</span>
          <h1 className="page-title">Collectibles</h1>
          <p className="page-sub">
            Cards, scans, flamingos, dives and the side activities that count toward 100%. Set a
            count as you collect; the tracker keeps the total.
          </p>
        </div>
        <Link to="/completion" className="btn">
          <SparkIcon /> 100% checklist
        </Link>
      </header>

      <section className="collectible-summary">
        <div>
          <span className="eyebrow">Collection overview</span>
          <h2 style={{ marginTop: 8 }}>Every find that counts</h2>
          <p>
                        {cardTotal} collectible cards in {cardSets.length} sets, {waink?.total ?? 108} WAiNK
            scans and {underwater?.total ?? 33} seabed discoveries — plus the odd cocaine-stuffed
            flamingo. Only some totals count toward 100%, and most need part of a set, not all of it.
          </p>
          <div className="completion-stats">
            <div>
              <strong>
                {cardsCollected} / {cardTotal}
              </strong>
              <span>Cards collected</span>
            </div>
            <div>
              <strong>
                {cardsDone} / 18
              </strong>
              <span>Card sets</span>
            </div>
            <div>
              <strong>{exploration.percent}%</strong>
              <span>Exploration complete</span>
            </div>
            <div>
              <strong>{discovery.percent}%</strong>
              <span>Discovery complete</span>
            </div>
          </div>
        </div>
        <ProgressRing
          value={exploration.percent}
          max={100}
          size={116}
          stroke={9}
          tone="teal"
          caption="exploration"
        />
      </section>

      <section className="section" aria-labelledby="cards-title">
        <div className="section-head">
          <h2 className="section-title" id="cards-title">
            Collectible card sets
          </h2>
                      <span className="chip chip-teal">
            {cardsDone}/{cardSets.length} sets · {cardTarget} needed
          </span>
        </div>
        <div className="panel">
          <div className="panel-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="tiny muted">Tick a full set. The card total follows.</span>
              <span className="mono tiny faint">
                {cardsCollected} cards ·                 {cardsDone >= cardTarget
                  ? '100% line complete'
                  : `${cardTarget - cardsDone} sets to the line`}
              </span>
            </div>
            <Bar value={cardsDone} max={18} tone="teal" />

            {groups.map((group) => (
              <div key={group} style={{ marginTop: 18 }}>
                <div className="eyebrow" style={{ fontSize: 9.5, marginBottom: 8 }}>
                  {group}
                </div>
                <div className="card-sets">
                  {cardSets
                    .filter((set) => set.group === group)
                    .map((set) => {
                      const on = Boolean(state.cardSets[set.id])
                      return (
                        <button
                          key={set.id}
                          type="button"
                          className={`set-toggle${on ? ' is-on' : ''}`}
                          aria-pressed={on}
                          onClick={() => toggleCardSet(set.id)}
                        >
                          <span className="check-box">
                            <CheckIcon />
                          </span>
                          <span className="set-name">
                            {set.name}
                            <small>{set.size} cards</small>
                          </span>
                          {on && <CheckIcon width={13} height={13} style={{ color: 'var(--teal)' }} />}
                        </button>
                      )
                    })}
                </div>
              </div>
            ))}

            <p className="tiny faint" style={{ marginTop: 16, lineHeight: 1.55 }}>
              Three complete sets earn the Don’t Touch My Deck trophy. 15 of the 18 sets count for
              100%, so the three largest or most awkward sets can wait.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="finds-title">
        <div className="section-head">
          <h2 className="section-title" id="finds-title">
            Field finds
          </h2>
          <span className="chip">
            <GemIcon /> {explorationReqs.length} types
          </span>
        </div>
        <div className="collectible-grid">
          {explorationReqs.map((req) => (
            <CollectibleCard key={req.id} req={req} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="discovery-title">
        <div className="section-head">
          <h2 className="section-title" id="discovery-title">
            Discovery
          </h2>
          <span className="chip">3 lines · 3% of 100%</span>
        </div>
        <div className="collectible-grid">
          {discoveryReqs.map((req) => (
            <CollectibleCard key={req.id} req={req} />
          ))}
        </div>
      </section>

      <div className="panel" style={{ marginTop: 30 }}>
        <div className="panel-body" style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <TrophyLine />
          <Link to="/completion" className="section-link" style={{ marginLeft: 'auto' }}>
            Story, robberies and fencing lines <ChevronRightIcon width={12} height={12} />
          </Link>
        </div>
      </div>

      <footer className="foot-note">
        <p>
          Totals are launch-window figures from public walkthroughs. Untick a set or lower a count if
          your save disagrees; the tracker is yours.
        </p>
        <p>Unlock the full 100% list after you finish the main story.</p>
      </footer>
    </main>
  )
}

function TrophyLine() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <div className="empty-icon" style={{ margin: 0, width: 36, height: 36 }}>
        <GemIcon width={17} height={17} />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>The 100% list opens after the story</div>
        <div className="tiny faint">
          Progress, then Stats, then 100% Completion. Anything done during the story already counts.
        </div>
      </div>
    </div>
  )
}

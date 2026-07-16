import { RefreshCw, Sparkles, AlertTriangle, TrendingUp } from 'lucide-react'

const VERDICT_CONFIG = {
  BUY:      { label: 'Buy It',    className: 'verdict--buy',      emoji: '✅' },
  CONSIDER: { label: 'Consider',  className: 'verdict--consider', emoji: '🤔' },
  SKIP:     { label: 'Skip It',   className: 'verdict--skip',     emoji: '❌' },
}

const SCORE_COLORS = [
  { min: 8, className: 'score-bar--high' },
  { min: 5, className: 'score-bar--mid'  },
  { min: 0, className: 'score-bar--low'  },
]

function getScoreClass(score) {
  return SCORE_COLORS.find((c) => score >= c.min)?.className ?? 'score-bar--low'
}

function ScoreRow({ category, score }) {
  return (
    <li className="scorecard__row">
      <div className="scorecard__row-header">
        <span className="scorecard__category">{category}</span>
        <span className="scorecard__score">{score}<span className="scorecard__score-max">/10</span></span>
      </div>
      <div className="scorecard__bar-wrap" aria-label={`${category} score ${score} out of 10`}>
        <div
          className={`scorecard__bar ${getScoreClass(score)}`}
          style={{ width: `${score * 10}%` }}
        />
      </div>
    </li>
  )
}

export default function AiScorecardCard({ scorecard, loading, onRegenerate, vehicleData }) {
  if (!vehicleData) return null

  const { make, model, year } = vehicleData
  const verdict = scorecard ? VERDICT_CONFIG[scorecard.verdict] ?? VERDICT_CONFIG.CONSIDER : null

  return (
    <article className="card scorecard-card">
      <header className="card__header">
        <div className="card__icon card__icon--violet">
          <TrendingUp size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="card__eyebrow">AI Expert Scorecard — Google Gemini</p>
          <h2 className="card__title">
            <Sparkles size={15} className="inline-icon" aria-hidden="true" />
            {year} {make} {model}
          </h2>
          <p className="card__subtitle">
            Scored using NHTSA + Wikipedia data as context
          </p>
        </div>
      </header>

      {/* Loading state */}
      {loading && (
        <div className="scorecard__loading" aria-label="Generating scorecard">
          <div className="scorecard__loading-orb" />
          <span>Gemini is analyzing the {make} {model}…</span>
        </div>
      )}

      {/* Error / null state */}
      {!loading && !scorecard && (
        <div className="scorecard__error" role="alert">
          <AlertTriangle size={20} aria-hidden="true" />
          <span>Could not generate scorecard. Try regenerating.</span>
        </div>
      )}

      {/* Scorecard content */}
      {!loading && scorecard && (
        <>
          <ul className="scorecard__list" aria-label="AI car scores">
            {scorecard.scores.map((item) => (
              <ScoreRow key={item.category} {...item} />
            ))}
          </ul>

          {/* Verdict */}
          <div className={`scorecard__verdict ${verdict?.className ?? ''}`}>
            <span className="scorecard__verdict-emoji" aria-hidden="true">
              {verdict?.emoji}
            </span>
            <div>
              <p className="scorecard__verdict-label">
                AI Verdict: <strong>{verdict?.label}</strong>
              </p>
              <p className="scorecard__verdict-reason">{scorecard.verdictReason}</p>
            </div>
          </div>
        </>
      )}

      {/* Regenerate */}
      <div className="scorecard__footer">
        <button
          type="button"
          className="ai-vision__regenerate"
          onClick={onRegenerate}
          disabled={loading}
          aria-label="Regenerate AI scorecard"
        >
          <RefreshCw
            size={15}
            className={loading ? 'spin' : ''}
            aria-hidden="true"
          />
          Regenerate
        </button>
        <p className="scorecard__disclaimer">
          AI-generated scores based on general knowledge and provided vehicle data.
        </p>
      </div>
    </article>
  )
}

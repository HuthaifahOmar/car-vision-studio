import { useState } from 'react'
import { Car, Sparkles, AlertTriangle } from 'lucide-react'

import CarSelector from './components/CarSelector'
import CarIdentityCard from './components/CarIdentityCard'
import BrandStoryCard from './components/BrandStoryCard'
import AiScorecardCard from './components/AiScorecardCard'
import ApiExplorer from './components/ApiExplorer'
import LoadingSkeleton from './components/LoadingSkeleton'

import { getVehicleTypes } from './services/nhtsaApi'
import { getBrandSummary, getModelPhoto } from './services/wikiApi'
import { getCarScorecard } from './services/geminiApi'

/**
 * Main application component.
 *
 * Data flow on Generate:
 *   1. NHTSA vPIC API → vehicle types for the selected make
 *   2. Wikipedia REST API → brand summary for the make
 *   3. Google Gemini API → AI scorecard (uses NHTSA + Wikipedia data as context)
 *
 * Steps 1 and 2 run in parallel. Step 3 runs after so it can pass
 * the Wikipedia extract as context to Gemini.
 */
export default function App() {
  const [loading, setLoading] = useState(false)
  const [scorecardLoading, setScorecardLoading] = useState(false)
  const [error, setError] = useState(null)
  const [vehicleData, setVehicleData] = useState(null)
  const [brandStory, setBrandStory] = useState(null)
  const [scorecard, setScorecard] = useState(null)
  const [hasGenerated, setHasGenerated] = useState(false)

  async function fetchScorecard(make, model, year, vehicleType, brandExtract) {
    setScorecardLoading(true)
    setScorecard(null)
    const result = await getCarScorecard({ make, model, year, vehicleType, brandExtract })
    setScorecard(result)
    setScorecardLoading(false)
  }

  async function handleGenerate(make, model, year) {
    setLoading(true)
    setError(null)
    setVehicleData(null)
    setBrandStory(null)
    setScorecard(null)
    setHasGenerated(true)

    try {
      const [types, story, modelPhoto] = await Promise.all([
        getVehicleTypes(make).catch(() => []),
        getBrandSummary(make),
        getModelPhoto(make, model, year),
      ])

      const vehicleType = types[0] ?? 'Vehicle'
      const data = { make, model, year, vehicleType }
      setVehicleData(data)
      setBrandStory({ ...story, modelPhoto })

      // Fetch Gemini scorecard after Wikipedia data is available
      // so we can pass the brand extract as context
      fetchScorecard(make, model, year, vehicleType, story?.extract ?? '')
    } catch (err) {
      setError(err?.message ?? 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const showDashboard = !loading && vehicleData

  return (
    <div className="app">
      <div className="app__bg" aria-hidden="true">
        <div className="orb orb--one" />
        <div className="orb orb--two" />
        <div className="orb orb--three" />
      </div>

      <main className="app__main">
        <section className="hero">
          <div className="hero__badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>Powered by 4 REST APIs · Google Gemini AI Scorecard</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-icon" aria-hidden="true">
              <Car size={38} />
            </span>
            Car Vision Studio
          </h1>

          <p className="hero__subtitle">
            Select a vehicle · Get real data · See your AI expert scorecard
          </p>

          <p className="hero__description">
            Real vehicle data from <strong>NHTSA</strong> and{' '}
            <strong>Wikipedia</strong>, analyzed by{' '}
            <strong>Google Gemini</strong> to produce an expert AI scorecard
            with scores, reasons, and a buy verdict.
          </p>

          <CarSelector onGenerate={handleGenerate} loading={loading} />
        </section>

        {loading && <LoadingSkeleton />}

        {!loading && error && (
          <div className="alert" role="alert">
            <AlertTriangle size={18} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !hasGenerated && (
          <section className="empty-state">
            <div className="empty-state__inner">
              <div className="empty-state__icon">
                <Car size={40} />
              </div>
              <h2>Your AI car scorecard starts here.</h2>
              <p>
                Pick a make, model, year, and scene above — then hit{' '}
                <strong>Generate Vision</strong>. Google Gemini will score
                the car using real data from NHTSA and Wikipedia.
              </p>
            </div>
          </section>
        )}

        {showDashboard && (
          <section className="dashboard" aria-live="polite">
            <CarIdentityCard vehicleData={vehicleData} />
            <BrandStoryCard story={brandStory} make={vehicleData.make} />
            <AiScorecardCard
              scorecard={scorecard}
              loading={scorecardLoading}
              vehicleData={vehicleData}
              onRegenerate={() =>
                fetchScorecard(
                  vehicleData.make,
                  vehicleData.model,
                  vehicleData.year,
                  vehicleData.vehicleType,
                  brandStory?.extract ?? ''
                )
              }
            />
          </section>
        )}

        <ApiExplorer />
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <Car size={18} aria-hidden="true" />
            <span className="footer__logo">Car Vision Studio</span>
          </div>
          <p className="footer__credits">
            Data from{' '}
            <a href="https://vpic.nhtsa.dot.gov/api/" target="_blank" rel="noopener noreferrer">
              NHTSA vPIC
            </a>{' '}
            ·{' '}
            <a href="https://en.wikipedia.org" target="_blank" rel="noopener noreferrer">
              Wikipedia
            </a>{' '}
            · AI by{' '}
            <a href="https://ai.google.dev" target="_blank" rel="noopener noreferrer">
              Google Gemini
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

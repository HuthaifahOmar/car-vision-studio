import { useState, useEffect } from 'react'
import { Car, ChevronDown, Zap } from 'lucide-react'
import { getMakes, getModels } from '../services/nhtsaApi'

const YEARS = Array.from({ length: 15 }, (_, i) => 2024 - i)

export default function CarSelector({ onGenerate, loading }) {
  const [makes, setMakes] = useState([])
  const [makesLoading, setMakesLoading] = useState(true)
  const [models, setModels] = useState([])
  const [modelsLoading, setModelsLoading] = useState(false)

  const [selectedMake, setSelectedMake] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [selectedYear, setSelectedYear] = useState('')

  useEffect(() => {
    getMakes()
      .then(setMakes)
      .catch(() => {})
      .finally(() => setMakesLoading(false))
  }, [])

  async function handleMakeChange(make) {
    setSelectedMake(make)
    setSelectedModel('')
    setModels([])
    if (!make) return
    setModelsLoading(true)
    try {
      const m = await getModels(make)
      setModels(m)
    } catch {
      setModels([])
    } finally {
      setModelsLoading(false)
    }
  }

  const canGenerate = selectedMake && selectedModel && selectedYear && !loading

  function handleSubmit(e) {
    e.preventDefault()
    if (!canGenerate) return
    onGenerate(selectedMake, selectedModel, parseInt(selectedYear))
  }

  return (
    <form className="selector" onSubmit={handleSubmit} aria-label="Car selection form">
      <div className="selector__row">
        {/* Make */}
        <div className="selector__field">
          <label className="selector__label" htmlFor="make-select">
            <Car size={14} aria-hidden="true" />
            Make
          </label>
          <div className="selector__select-wrap">
            <select
              id="make-select"
              className="selector__select"
              value={selectedMake}
              onChange={(e) => handleMakeChange(e.target.value)}
              disabled={makesLoading || loading}
            >
              <option value="">
                {makesLoading ? 'Loading makes…' : 'Select make'}
              </option>
              {makes.map((m) => (
                <option key={m.makeId} value={m.makeName}>
                  {m.makeName}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="selector__chevron" aria-hidden="true" />
          </div>
        </div>

        {/* Model */}
        <div className="selector__field">
          <label className="selector__label" htmlFor="model-select">
            <Car size={14} aria-hidden="true" />
            Model
          </label>
          <div className="selector__select-wrap">
            <select
              id="model-select"
              className="selector__select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              disabled={!selectedMake || modelsLoading || loading}
            >
              <option value="">
                {modelsLoading ? 'Loading models…' : 'Select model'}
              </option>
              {models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="selector__chevron" aria-hidden="true" />
          </div>
        </div>

        {/* Year */}
        <div className="selector__field selector__field--year">
          <label className="selector__label" htmlFor="year-select">
            <Car size={14} aria-hidden="true" />
            Year
          </label>
          <div className="selector__select-wrap">
            <select
              id="year-select"
              className="selector__select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              disabled={loading}
            >
              <option value="">Year</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="selector__chevron" aria-hidden="true" />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="generate-btn"
        disabled={!canGenerate}
        aria-busy={loading}
      >
        {loading ? (
          <>
            <span className="generate-btn__spinner" aria-hidden="true" />
            Analyzing…
          </>
        ) : (
          <>
            <Zap size={18} aria-hidden="true" />
            Generate Scorecard
          </>
        )}
      </button>
    </form>
  )
}

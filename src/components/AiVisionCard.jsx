import { useState, useEffect, useMemo, useRef } from 'react'
import { ImageIcon, RefreshCw, AlertTriangle, Sparkles } from 'lucide-react'
import { buildCarImagePrompt } from '../utils/carImagePrompt'

const SCENE_LABELS = {
  citynight: 'City Night',
  desert: 'Desert Highway',
  mountain: 'Mountain Pass',
  racetrack: 'Racetrack',
  showroom: 'Showroom',
}

const LOADING_HINTS = [
  'Generating your vision…',
  'AI is rendering the scene…',
  'Adding cinematic details…',
  'Almost ready…',
]

function buildUrl(prompt, seed) {
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=900&height=500&seed=${seed}&nologo=true`
}

export default function AiVisionCard({ make, model, year, vehicleType, scene }) {
  const [seed, setSeed] = useState(1)
  const [imageStatus, setImageStatus] = useState('loading') // 'loading' | 'loaded' | 'error'
  const [loadedSrc, setLoadedSrc] = useState(null)
  const [hintIndex, setHintIndex] = useState(0)
  const loaderRef = useRef(null)

  const prompt = useMemo(() => {
    if (!make || !model) return null
    return buildCarImagePrompt({ make, model, year, vehicleType, scene })
  }, [make, model, year, vehicleType, scene])

  // Preload image using a JS Image object — much more reliable than <img onError>
  useEffect(() => {
    if (!prompt) return

    // Cancel any in-flight loader
    if (loaderRef.current) {
      loaderRef.current.onload = null
      loaderRef.current.onerror = null
      loaderRef.current = null
    }

    setImageStatus('loading')
    setLoadedSrc(null)
    setHintIndex(0)

    const url = buildUrl(prompt, seed)
    const img = new Image()
    loaderRef.current = img

    img.onload = () => {
      if (loaderRef.current !== img) return // stale — ignore
      setLoadedSrc(url)
      setImageStatus('loaded')
    }

    img.onerror = () => {
      if (loaderRef.current !== img) return
      setImageStatus('error')
    }

    img.src = url

    return () => {
      // Cleanup: detach handlers so stale loads don't update state
      img.onload = null
      img.onerror = null
    }
  }, [prompt, seed])

  // Rotate loading hint every 7 seconds
  useEffect(() => {
    if (imageStatus !== 'loading') return
    const id = setInterval(() => {
      setHintIndex((i) => (i + 1) % LOADING_HINTS.length)
    }, 7000)
    return () => clearInterval(id)
  }, [imageStatus])

  if (!make || !model) return null

  return (
    <article className="card ai-vision-card">
      <header className="card__header">
        <div className="card__icon card__icon--violet">
          <ImageIcon size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="card__eyebrow">AI Vision — Pollinations.ai</p>
          <h2 className="card__title">
            <Sparkles size={15} className="inline-icon" aria-hidden="true" />
            {year} {make} {model} · {SCENE_LABELS[scene] ?? scene}
          </h2>
          <p className="card__subtitle">
            Prompt built from real vehicle data · Seed #{seed}
          </p>
        </div>
      </header>

      <div className="ai-vision__image-wrap">
        {imageStatus === 'loading' && (
          <div className="ai-vision__skeleton" aria-label="Generating AI image">
            <div className="ai-vision__skeleton-orb" />
            <span className="ai-vision__skeleton-label">
              {LOADING_HINTS[hintIndex]}
            </span>
            <span className="ai-vision__skeleton-hint">
              This may take up to 30 seconds
            </span>
          </div>
        )}

        {imageStatus === 'error' && (
          <div className="ai-vision__error" role="alert">
            <AlertTriangle size={24} aria-hidden="true" />
            <span>Could not generate image. Click Regenerate to try again.</span>
          </div>
        )}

        {loadedSrc && (
          <img
            src={loadedSrc}
            alt={`AI-generated image of ${year} ${make} ${model} in ${SCENE_LABELS[scene]} scene`}
            className="ai-vision__image"
            style={{ opacity: imageStatus === 'loaded' ? 1 : 0 }}
          />
        )}
      </div>

      <div className="ai-vision__footer">
        <button
          type="button"
          className="ai-vision__regenerate"
          onClick={() => setSeed((s) => s + 1)}
          disabled={imageStatus === 'loading'}
          aria-label="Regenerate AI image with a new variation"
        >
          <RefreshCw
            size={15}
            className={imageStatus === 'loading' ? 'spin' : ''}
            aria-hidden="true"
          />
          Regenerate
        </button>

        <details className="ai-vision__prompt-details">
          <summary className="ai-vision__prompt-toggle">View AI Prompt</summary>
          <p className="ai-vision__prompt">{prompt}</p>
        </details>
      </div>
    </article>
  )
}

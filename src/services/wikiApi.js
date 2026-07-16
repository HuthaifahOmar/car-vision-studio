import axios from 'axios'

// Wikipedia REST API
// Resource: Page Summary (car brand article)
// Root URL: https://en.wikipedia.org
// Path: /api/rest_v1/page/summary/{title}
// Method: GET — No API key required
// Response: JSON
const ROOT = 'https://en.wikipedia.org'
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php'

/**
 * Fetch a short Wikipedia summary for a car brand/make.
 * Returns null on failure so the dashboard still renders without it.
 */
export async function getBrandSummary(make) {
  const trimmed = make?.trim()
  if (!trimmed) return null

  try {
    const url = `${ROOT}/api/rest_v1/page/summary/${encodeURIComponent(trimmed)}`
    const { data } = await axios.get(url, { timeout: 10000 })
    return {
      title: data?.title ?? trimmed,
      description: data?.description ?? '',
      extract: data?.extract ?? '',
      thumbnail: data?.thumbnail?.source ?? null,
      articleUrl:
        data?.content_urls?.desktop?.page ??
        `${ROOT}/wiki/${encodeURIComponent(trimmed)}`,
    }
  } catch {
    return null
  }
}

/**
 * Search Wikimedia Commons for a car photo.
 * Returns the best matching landscape JPEG/PNG URL, or null.
 */
async function searchCommons(query, make, model, year) {
  const { data } = await axios.get(COMMONS_API, {
    timeout: 8000,
    params: {
      action: 'query',
      generator: 'search',
      gsrnamespace: 6,
      gsrsearch: query,
      gsrlimit: 20,
      prop: 'imageinfo',
      iiprop: 'url|mime|size|canonicaltitle',
      iiurlwidth: 900,
      format: 'json',
      origin: '*',
    },
  })

  const pages = Object.values(data?.query?.pages ?? {})
  const makeLower = make.toLowerCase()
  const modelLower = model.toLowerCase()
  const yearStr = String(year)

  // Score each candidate: higher = better match
  const scored = pages
    .map((page) => {
      const info = page?.imageinfo?.[0]
      if (!info) return null
      const mime = info.mime ?? ''
      if (!mime.startsWith('image/jpeg') && !mime.startsWith('image/png')) return null
      if (info.width <= info.height) return null // must be landscape

      const title = (info.canonicaltitle ?? page.title ?? '').toLowerCase()
      let score = 0
      if (title.includes(makeLower)) score += 2
      if (title.includes(modelLower)) score += 2
      if (title.includes(yearStr)) score += 3  // year match is most important
      if (title.includes('jpg') || title.includes('jpeg')) score += 1

      return { url: info.thumburl ?? info.url, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)

  return scored[0]?.url ?? null
}

/**
 * Fetch a photo of the exact car model+year.
 * Strategy (in order):
 *   1. Wikimedia Commons search: "{make} {model} {year}" (year-exact)
 *   2. Wikimedia Commons search: "{make} {model}" (model-level fallback)
 *   3. Wikipedia article thumbnail for "{make} {model}" (last resort)
 */
export async function getModelPhoto(make, model, year) {
  if (!make || !model) return null

  // Step 1: year-specific Commons search
  try {
    const result = await searchCommons(
      `${make} ${model} ${year}`,
      make, model, year
    )
    if (result) return result
  } catch { /* fall through */ }

  // Step 2: model-level Commons search (no year)
  try {
    const result = await searchCommons(
      `${make} ${model} automobile`,
      make, model, year
    )
    if (result) return result
  } catch { /* fall through */ }

  // Step 3: Wikipedia article thumbnail as last resort
  try {
    const url = `${ROOT}/api/rest_v1/page/summary/${encodeURIComponent(`${make} ${model}`)}`
    const { data } = await axios.get(url, { timeout: 8000 })
    const thumb = data?.originalimage?.source ?? data?.thumbnail?.source ?? null
    if (thumb && (data?.thumbnail?.height ?? 0) > 100) return thumb
  } catch { /* give up */ }

  return null
}

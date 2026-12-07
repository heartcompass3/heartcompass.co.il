import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const DATA_PATH = fileURLToPath(new URL('../src/data/google-reviews.json', import.meta.url))
const SEARCH_QUERY = 'יוסי מדלסי מצפן הלב אימון רגשי נתניה'

export function mergeGoogleReviews(existing, incoming) {
  const prevReviews = Array.isArray(existing?.reviews) ? existing.reviews : []
  const byKey = new Map(
    prevReviews.map((r) => [r.id || `${r.authorName}:${(r.textHe || '').slice(0, 24)}`, r])
  )

  const nextReviews = (Array.isArray(incoming?.reviews) ? incoming.reviews : []).map((r) => {
    const authorName = r?.authorAttribution?.displayName || r?.authorName || 'Google User'
    const textHe = r?.originalText?.text || r?.text?.text || r?.textHe || ''
    const id = r?.name || `google-${authorName}`
    const prev = byKey.get(id) || prevReviews.find((p) => p.authorName === authorName)

    return {
      id,
      authorName,
      authorNameEn: prev?.authorNameEn || authorName,
      authorMeta: prev?.authorMeta || 'מאומת מ-Google',
      authorMetaEn: prev?.authorMetaEn || 'Verified on Google',
      rating: typeof r?.rating === 'number' ? r.rating : 5,
      relativeTimeHe: r?.relativePublishTimeDescription || prev?.relativeTimeHe || 'מאומת מ-Google',
      relativeTimeEn: prev?.relativeTimeEn || 'Verified on Google',
      textHe,
      textEn: prev?.textEn || '',
    }
  })

  return {
    ...existing,
    placeId: incoming?.id || existing?.placeId || '',
    rating: typeof incoming?.rating === 'number' ? incoming.rating : existing?.rating,
    userRatingCount:
      typeof incoming?.userRatingCount === 'number'
        ? incoming.userRatingCount
        : existing?.userRatingCount,
    syncedAt: new Date().toISOString(),
    reviews: nextReviews.length > 0 ? nextReviews : prevReviews,
  }
}

async function resolvePlaceId(apiKey, currentPlaceId) {
  if (currentPlaceId) return currentPlaceId
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName',
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY, languageCode: 'he' }),
  })
  if (!res.ok) {
    throw new Error(`Places searchText failed: ${res.status} ${await res.text()}`)
  }
  const json = await res.json()
  const found = json?.places?.[0]?.id
  if (!found) throw new Error('Could not resolve Google Place ID for Heart Compass')
  return found
}

async function main() {
  const apiKey = (process.env.GOOGLE_PLACES_API_KEY || '').trim()
  if (!apiKey) {
    console.log('GOOGLE_PLACES_API_KEY not set; keeping saved google-reviews.json.')
    return
  }

  const raw = await readFile(DATA_PATH, 'utf8')
  const existing = JSON.parse(raw)
  const placeId = await resolvePlaceId(apiKey, (process.env.GOOGLE_PLACE_ID || existing.placeId || '').trim())

  const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=he`, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'id,rating,userRatingCount,reviews',
    },
  })
  if (!res.ok) {
    throw new Error(`Places details failed: ${res.status} ${await res.text()}`)
  }
  const payload = await res.json()
  const merged = mergeGoogleReviews(existing, payload)
  await writeFile(DATA_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8')
  console.log(`Synced ${merged.reviews.length} Google reviews (rating=${merged.rating}, count=${merged.userRatingCount}).`)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}

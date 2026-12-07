import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { mergeGoogleReviews } from '../scripts/sync-reviews.mjs'

test('saved google-reviews.json contains verified profile metadata and bilingual text', async () => {
  const raw = await readFile(new URL('../src/data/google-reviews.json', import.meta.url), 'utf8')
  const data = JSON.parse(raw)
  assert.equal(data.kgmid, '/g/11n457hlws')
  assert.equal(data.rating, 5)
  assert.ok(Array.isArray(data.reviews) && data.reviews.length >= 2)
  for (const review of data.reviews) {
    assert.ok(review.authorName)
    assert.ok(review.textHe)
    assert.ok(review.textEn)
    assert.equal(review.rating, 5)
  }
})

test('mergeGoogleReviews updates rating/count while preserving existing English translations', () => {
  const existing = {
    kgmid: '/g/11n457hlws',
    placeId: 'place-123',
    rating: 5,
    userRatingCount: 2,
    reviews: [
      {
        id: 'r1',
        authorName: 'קרן פלור',
        authorNameEn: 'Keren Flor',
        textHe: 'ביקורת ישנה',
        textEn: 'Translated review',
      },
    ],
  }
  const incoming = {
    id: 'place-123',
    rating: 5,
    userRatingCount: 3,
    reviews: [
      {
        name: 'r1',
        rating: 5,
        authorAttribution: { displayName: 'קרן פלור' },
        originalText: { text: 'ביקורת ישנה' },
        relativePublishTimeDescription: 'לפני חודש',
      },
      {
        name: 'r2',
        rating: 5,
        authorAttribution: { displayName: 'לקוח חדש' },
        originalText: { text: 'תהליך מדהים!' },
        relativePublishTimeDescription: 'לפני שבוע',
      },
    ],
  }

  const merged = mergeGoogleReviews(existing, incoming)
  assert.equal(merged.userRatingCount, 3)
  assert.equal(merged.reviews.length, 2)
  assert.equal(merged.reviews[0].authorNameEn, 'Keren Flor')
  assert.equal(merged.reviews[0].textEn, 'Translated review')
  assert.equal(merged.reviews[1].authorName, 'לקוח חדש')
  assert.equal(merged.reviews[1].textHe, 'תהליך מדהים!')
})

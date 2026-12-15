import { sanity } from './sanity'
import { ARTICLES_QUERY, SITE_SETTINGS_QUERY } from './sanityQueries'

// Share only public, parameter-free queries within a warm server instance.
// Concurrent cold renders reuse one request. Clear failures immediately.
function sharedQuery(query: string) {
  let pending: Promise<any> | undefined
  let expires = 0
  return () => {
    if (!pending || Date.now() >= expires) {
      expires = Date.now() + 60_000
      pending = sanity.fetch(query).catch((error) => {
        pending = undefined
        throw error
      })
    }
    return pending
  }
}
export const articleIndex = sharedQuery(ARTICLES_QUERY)
export const publicSettings = sharedQuery(SITE_SETTINGS_QUERY)

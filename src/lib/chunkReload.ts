/**
 * After a deploy, a tab that loaded the previous build asks for page files that no longer exist.
 * These helpers spot that failure and reload the page once to pick up the new build.
 */
const KEY = 'sch1z0:chunk-reload'

export function isChunkError(err: unknown) {
  const msg = err instanceof Error ? err.message : String(err ?? '')
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported|Loading chunk|ChunkLoadError|Unable to preload CSS/i.test(msg)
}

/** Reloads unless we already did in the last 10 seconds (so a real outage cannot loop). Returns whether it reloaded. */
export function reloadOnce() {
  const last = Number(sessionStorage.getItem(KEY) || 0)
  if (Date.now() - last < 10_000) return false
  sessionStorage.setItem(KEY, String(Date.now()))
  window.location.reload()
  return true
}

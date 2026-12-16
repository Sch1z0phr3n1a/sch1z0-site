import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { isChunkError, reloadOnce } from '../../lib/chunkReload'

/** Shown instead of a page when something breaks. A stale build after a deploy just reloads. */
export default function RouteError() {
  const error = useRouteError()
  const stale = isChunkError(error)
  const reloading = stale && reloadOnce()

  const title = reloading ? 'Loading the new version' : stale ? 'The site was just updated' : isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'Something broke'
  const body = reloading
    ? 'One second.'
    : stale
      ? 'This tab still has the old version open. Reload to get the new one.'
      : 'Not one of our puzzles, just a bug. Reloading usually fixes it. If it keeps happening, tell us in the Discord.'

  return (
    <main className="flex min-h-dvh items-center bg-ink px-6 text-bone">
      <div className="mx-auto w-full max-w-xl">
        <img src="/brand/sch1z0-mark.svg" alt="" width={72} height={72} className="h-[72px] w-[72px]" />
        <h1 className="t-h1 mt-10">{title}</h1>
        <p className="t-body mt-4">{body}</p>
        {!reloading && (
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => window.location.reload()} className="h-12 bg-accent px-6 font-medium text-accent-ink transition-colors hover:bg-accent-soft">
              Reload
            </button>
            <a href="/" className="flex h-12 items-center border border-line-strong px-6 font-medium text-bone transition-colors hover:border-bone">
              Back to home
            </a>
          </div>
        )}
      </div>
    </main>
  )
}

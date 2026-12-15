import Button from '../../components/ui/Button'
import DecryptedText from '../../components/animations/DecryptedText'

export default function NotFound() {
  return (
    <>
      <title>404 — Sch1z0</title>
      <meta name="robots" content="noindex" />
      <section className="container-x flex min-h-[90svh] flex-col items-start justify-center pt-[var(--nav-h)]">
        <div className="t-label text-accent">Error 404 · route not found</div>
        <h1 className="t-mega mt-6 uppercase">
          <DecryptedText text="Lost the" />
          <br />
          <span className="text-accent"><DecryptedText text="trail?" /></span>
        </h1>
        <p className="t-lead mt-8 max-w-lg">This path doesn’t exist, or it’s hidden better than our cryptic levels. Either way, head back to HQ.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" size="lg">Back to home</Button>
          <Button href="/hq" size="lg" variant="ghost">Open HQ</Button>
        </div>
      </section>
    </>
  )
}

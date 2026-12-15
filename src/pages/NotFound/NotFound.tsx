import Button from '../../components/ui/Button'
import GlitchText from '../../components/reactbits/GlitchText'

export default function NotFound() {
  return (
    <>
      <title>404 — Sch1z0</title>
      <meta name="robots" content="noindex" />
      <section className="container-x flex min-h-[90svh] flex-col items-start justify-center pt-[var(--nav-h)]">
        <div className="t-label text-accent">Error 404 · route not found</div>
        <h1 className="mt-6">
          <span className="sr-only">Lost the trail?</span>
          <span aria-hidden>
            <GlitchText speed={0.6} enableShadows shadowColors={['#ff4328', '#f2f0ea']} className="!mx-0 font-display !font-semibold uppercase tracking-[-0.05em] !text-[clamp(3.1rem,10.5vw,11.5rem)] leading-[0.86]">
              Lost the
            </GlitchText>
            <GlitchText speed={0.6} enableShadows shadowColors={['#f2f0ea', '#ff4328']} color="#ff4328" className="!mx-0 font-display !font-semibold uppercase tracking-[-0.05em] !text-[clamp(3.1rem,10.5vw,11.5rem)] leading-[0.86]">
              trail?
            </GlitchText>
          </span>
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

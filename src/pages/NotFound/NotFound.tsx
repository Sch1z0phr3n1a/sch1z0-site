import { Plug } from '@lucasmarkes/hairline/react'
import Button from '../../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <title>404 | Sch1z0</title>
      <meta name="robots" content="noindex" />
      <section className="container-x grid min-h-[90svh] items-center gap-12 pt-[var(--nav-h)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="t-mono text-accent-soft">404</p>
          <h1 className="t-display mt-6">
            Lost the
            <br />
            <span className="text-accent-soft">trail?</span>
          </h1>
          <p className="t-lead mt-8 max-w-md">This page doesn’t exist, or it’s hidden better than our cryptic levels.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/" size="lg">Back to home</Button>
            <Button href="/hq" size="lg" variant="ghost">Open HQ</Button>
          </div>
        </div>
        <Plug className="w-full lg:col-span-5" label="A plug on the floor that never quite reaches its socket" />
      </section>
    </>
  )
}

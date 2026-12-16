import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { highlight } from 'sugar-high'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { FEATURED_SNIPPET, SAMPLE_LEVELS } from '../../data/lively'
import { cn } from '../../lib/utils'

function Pips({ n }: { n: number }) {
  return (
    <span className="flex gap-1" aria-label={`Difficulty ${n} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={cn('h-1.5 w-3', i < n ? 'bg-accent' : 'bg-bone/15')} />
      ))}
    </span>
  )
}

/** The featured level with its source, then a draggable row of recent sample levels. */
export default function LevelArchive() {
  const [ref, api] = useEmblaCarousel({ align: 'start', dragFree: true })
  const [edge, setEdge] = useState({ prev: false, next: true })
  const update = useCallback(() => api && setEdge({ prev: api.canScrollPrev(), next: api.canScrollNext() }), [api])
  useEffect(() => {
    if (!api) return
    update()
    api.on('select', update).on('reInit', update).on('scroll', update)
  }, [api, update])

  return (
    <div>
      <div className="grid border border-line-strong lg:grid-cols-12">
        <div className="flex flex-col p-6 md:p-8 lg:col-span-5">
          <div className="flex items-center gap-4 font-mono text-[0.75rem] text-mute">
            <span className="text-accent-soft">0x2A</span> CTF <Pips n={2} />
          </div>
          <h3 className="t-h2 mt-8">Off by one</h3>
          <p className="t-body mt-4 max-w-md">
            The login compares your password to the secret one character at a time. Read the loop carefully, then work out how many characters you actually have to guess.
          </p>
          <p className="mt-auto pt-8 font-mono text-[0.78rem] text-mute">answer format: sch1z0&#123;...&#125;</p>
        </div>
        <pre
          className="sh overflow-x-auto border-t border-line bg-[#0b0b0b] p-6 font-mono text-[0.82rem] leading-relaxed md:p-8 lg:col-span-7 lg:border-l lg:border-t-0"
          dangerouslySetInnerHTML={{ __html: highlight(FEATURED_SNIPPET) }}
        />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <Link to="/archive" className="t-label text-mute underline decoration-line-strong underline-offset-4 transition-colors hover:text-bone">More from the archive</Link>
        <div className="flex">
          <button aria-label="Previous levels" disabled={!edge.prev} onClick={() => api?.scrollPrev()} className="flex h-10 w-10 items-center justify-center border border-line-strong text-bone transition-colors hover:bg-slate disabled:opacity-30">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button aria-label="Next levels" disabled={!edge.next} onClick={() => api?.scrollNext()} className="flex h-10 w-10 items-center justify-center border border-l-0 border-line-strong text-bone transition-colors hover:bg-slate disabled:opacity-30">
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div ref={ref} className="mt-4 cursor-grab overflow-hidden active:cursor-grabbing">
        <ul className="flex">
          {SAMPLE_LEVELS.filter((l) => l.n !== '0x2A').map((l) => (
            <li key={l.n} className="mr-4 min-w-0 flex-[0_0_82%] sm:flex-[0_0_46%] lg:flex-[0_0_30%]">
              <article className="flex h-full min-h-[15rem] flex-col border border-line bg-graphite/80 p-6">
                <div className="flex items-center justify-between font-mono text-[0.75rem] text-mute">
                  <span>
                    <span className={l.track === 'CTF' ? 'text-accent-soft' : 'text-bone'}>{l.n}</span> · {l.track}
                  </span>
                  <Pips n={l.difficulty} />
                </div>
                <h4 className="t-h3 mt-8">{l.title}</h4>
                <p className="t-body mt-3 text-[0.94rem]">{l.blurb}</p>
                <p className="mt-auto pt-6 font-mono text-[0.75rem] text-mute">{l.tags.join(' / ')}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

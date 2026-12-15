import { ArrowUpRight } from 'lucide-react'
import { FAQS } from '../../data/faq'
import { CONTACT, MAILTO } from '../../data/site'
import PageHero from '../../components/ui/PageHero'
import Accordion from '../../components/ui/Accordion'
import Reveal from '../../components/animations/Reveal'
import SectionLabel from '../../components/ui/SectionLabel'

export default function FAQ() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <>
      <title>FAQ — Sch1z0</title>
      <meta name="description" content="Frequently asked questions about Sch1z0, CTFs, cryptic hunts, daily levels and how to join." />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <PageHero index="06" label="Frequently asked" title={['Questions,', 'answered.']} accentLine={1} lead="Everything you need to know before you dive in. Still curious? Get in touch." className="!min-h-[70svh]" />
      <div className="relative bg-gradient-to-b from-transparent via-ink/85 to-ink">
        <section className="container-x grid gap-14 pb-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
              <Reveal>
                <SectionLabel>{`${FAQS.length} questions`}</SectionLabel>
              </Reveal>
              <Reveal className="mt-10 border-t border-line pt-8">
                <p className="t-h3">Didn’t find your answer?</p>
                <p className="t-body mt-2">For business or partnership enquiries, email the team.</p>
                <a href={MAILTO} className="mt-5 inline-block break-all font-display text-lg text-bone underline decoration-accent decoration-1 underline-offset-[6px] transition-colors hover:text-accent">
                  {CONTACT.email}
                </a>
              </Reveal>
            </div>
          </div>
          <Reveal className="lg:col-span-8">
            <Accordion
              defaultOpen="0"
              items={FAQS.map((f, i) => ({
                id: String(i),
                index: String(i + 1).padStart(2, '0'),
                title: f.q,
                content: (
                  <div>
                    <p className="t-lead">{f.a}</p>
                    {f.links && (
                      <div className="mt-5 flex flex-wrap gap-3">
                        {f.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[0.92rem] text-bone transition-colors hover:border-accent">
                            {l.label} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ),
              }))}
            />
          </Reveal>
        </section>
      </div>
    </>
  )
}

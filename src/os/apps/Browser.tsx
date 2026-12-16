import { useEffect, useRef, useState, type ReactNode } from 'react'
import { find } from '../eggs'
import { launch } from '../apps'
import { settings } from '../settings'
import { StatusBar } from '../ui'
import type { Win } from '../wm'
import { LEVELS } from '../../data/archive'
import { LEGENDS } from '../../data/hallOfFame'
import { CLUE } from '../../data/lively'
import { DISCORD_URL } from '../../data/site'
import PixelLogo from '../PixelLogo'

/**
 * Orbit Navigator: a browser for the sch1z0:// web. Every page is made up, several are hidden,
 * and a few of them count as secrets.
 */
type Go = (url: string) => void
type Page = { title: string; body: ReactNode; source?: string; plain?: boolean; live?: boolean }

const HOME = 'sch1z0://home'
const BOOKMARKS = [
  { label: 'Home', url: HOME },
  { label: 'Levels', url: 'sch1z0://levels' },
  { label: 'Hall of fame', url: 'sch1z0://hof' },
  { label: 'Webring', url: 'sch1z0://webring' },
  { label: 'Guestbook', url: 'sch1z0://guestbook' },
]

const RING = [
  { slug: 'cipher-garden', name: 'The Cipher Garden', body: 'A garden where every flower is a substitution cipher. The roses are ROT13. The tulips are just tulips.' },
  { slug: 'packet-pickle', name: "Packet Pickle's Homepage", body: 'Hi! I am Packet Pickle. I collect pcaps the way other people collect stamps. My favourite protocol is the one that works.' },
  { slug: 'midnight-hex', name: 'midnight.hex', body: '4d 69 64 6e 69 67 68 74 2e 20 41 6c 77 61 79 73 20 6d 69 64 6e 69 67 68 74 2e' },
  { slug: 'null-island', name: 'Welcome to Null Island', body: 'Population: every geotag that went wrong. Coordinates: 0, 0. Weather: undefined.' },
  { slug: 'grandmas-recipes', name: "Grandma's Recipes (encrypted)", body: 'Ingredients: 2 cups of flour, 1 cup of sugar, and the key, which grandma took with her. We have been eating mystery cake since 2019.' },
]

const A = ({ to, go, children }: { to: string; go: Go; children: ReactNode }) => (
  <a
    href={to}
    onClick={(e) => {
      e.preventDefault()
      go(to)
    }}
  >
    {children}
  </a>
)

function Counter() {
  const [n] = useState(() => {
    const v = Number(localStorage.getItem('sch1z0os:hits') || 1336) + 1
    localStorage.setItem('sch1z0os:hits', String(v))
    return v
  })
  return (
    <span className="os-counter" aria-label={`${n} visitors`}>
      {String(n).padStart(7, '0')}
    </span>
  )
}

function Guestbook() {
  const seed = [
    { name: 'quietmoth', msg: 'nice site. the hotel is a trap. do not book the hotel.' },
    { name: 'packet_pickle', msg: 'came here from the webring!! hi!!' },
    { name: 'anonymous', msg: 'how do i get to the admin page' },
  ]
  const [list, setList] = useState<{ name: string; msg: string }[]>(() => {
    try {
      return [...JSON.parse(localStorage.getItem('sch1z0os:guestbook') || '[]'), ...seed]
    } catch {
      return seed
    }
  })
  const [f, setF] = useState({ name: '', msg: '' })
  return (
    <>
      <h1>Sign the guestbook!</h1>
      <p>Entries stay in your own browser. Nobody else can see them, which is the most secure guestbook ever made.</p>
      <form
        className="os-webform"
        onSubmit={(e) => {
          e.preventDefault()
          if (!f.msg.trim()) return
          const mine = [{ name: f.name.trim() || 'anonymous', msg: f.msg.trim().slice(0, 240) }, ...list.slice(0, list.length - seed.length)]
          localStorage.setItem('sch1z0os:guestbook', JSON.stringify(mine))
          setList([...mine, ...seed])
          setF({ name: '', msg: '' })
        }}
      >
        <label>
          Name: <input type="text" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} maxLength={24} />
        </label>
        <label>
          Message: <input type="text" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} maxLength={240} />
        </label>
        <button type="submit">Sign</button>
      </form>
      <hr />
      {list.map((g, i) => (
        <p key={i}>
          <b>{g.name}</b> wrote: {g.msg}
        </p>
      ))}
    </>
  )
}

function Admin({ go }: { go: Go }) {
  const [pw, setPw] = useState('')
  const [state, setState] = useState<'login' | 'bad' | 'in'>('login')
  if (state === 'in')
    return (
      <>
        <h1>sch1z0 admin panel</h1>
        <table className="os-webtable">
          <tbody>
            <tr><td>Levels queued</td><td>2 (tonight, 21:00 IST)</td></tr>
            <tr><td>Hints prepared</td><td>3, all technically hints</td></tr>
            <tr><td>Coffee</td><td>low</td></tr>
            <tr><td>Open tickets</td><td>1: "the hotel website is broken". it is not broken.</td></tr>
          </tbody>
        </table>
        <p>
          <button
            onClick={() => {
              settings.set((s) => ({ ...s, classified: true }))
              launch('classified')
            }}
          >
            Unlock the CLASSIFIED folder
          </button>
        </p>
        <p>
          <A to={HOME} go={go}>Log out</A>
        </p>
      </>
    )
  return (
    <>
      <h1>Admin login</h1>
      <p>Authorised personnel only. The password is not "password". We checked.</p>
      <form
        className="os-webform"
        onSubmit={(e) => {
          e.preventDefault()
          if (pw.trim().toLowerCase() === CLUE.answer) {
            find('admin')
            setState('in')
          } else setState('bad')
        }}
      >
        <label>
          User: <input type="text" defaultValue="admin" readOnly />
        </label>
        <label>
          Password: <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        </label>
        <button type="submit">Log in</button>
      </form>
      {state === 'bad' && <p className="os-webred">Wrong password. Hint: the answer is on the home page, thirteen steps away.</p>}
    </>
  )
}

function Hotel() {
  const [booked, setBooked] = useState(false)
  return (
    <div className="os-hotel">
      <h1>Hotel Halting Problem</h1>
      <p><i>Every room is available, eventually.</i></p>
      <table className="os-webtable">
        <tbody>
          <tr><th>Room</th><th>Status</th><th></th></tr>
          <tr><td>401</td><td>Booked</td><td></td></tr>
          <tr><td>402</td><td>Booked</td><td></td></tr>
          <tr><td>403</td><td>Booked</td><td></td></tr>
          <tr>
            <td>404</td>
            <td>Not found</td>
            <td>
              {!booked && (
                <button
                  onClick={() => {
                    find('room404')
                    setBooked(true)
                  }}
                >
                  Book anyway
                </button>
              )}
            </td>
          </tr>
        </tbody>
      </table>
      {booked && <p className="os-webred">Booking confirmed. Check-in: never. Check-out: you cannot leave. Enjoy your stay.</p>}
    </div>
  )
}


/**
 * Real websites load in a sandboxed frame. Many big sites refuse to be framed (they send
 * X-Frame-Options or a frame-ancestors policy), and the browser shows nothing; those get a
 * page with a button to open them in a real tab instead. YouTube links become its embed player.
 */
const REFUSES_FRAMING = [
  'google.', 'gmail.com', 'discord.com', 'discord.gg', 'instagram.com', 'facebook.com', 'whatsapp.com', 'x.com',
  'twitter.com', 'github.com', 'linkedin.com', 'reddit.com', 'chatgpt.com', 'openai.com', 'claude.ai', 'amazon.',
  'netflix.com', 'spotify.com', 'twitch.tv', 'microsoft.com', 'apple.com', 'stackoverflow.com', 'paypal.com',
]

function youtubeEmbed(url: URL) {
  const host = url.hostname.replace(/^www\.|^m\./, '')
  let id: string | null = null
  if (host === 'youtu.be') id = url.pathname.slice(1)
  else if (host === 'youtube.com') id = url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)?.[1] ?? null
  return id && /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null
}

function WebFrame({ src, original }: { src: string; original: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="os-live">
      <div className="os-livebar">
        <span>{loaded ? 'Live page.' : 'Connecting...'} Some sites refuse to load inside other sites; if this stays blank, open it in a real tab.</span>
        <a href={original} target="_blank" rel="noopener noreferrer">Open in a new tab</a>
      </div>
      <iframe
        key={src}
        src={src}
        title={original}
        onLoad={() => setLoaded(true)}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer"
        allow="fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

function webPage(raw: string): Page {
  let url: URL
  try {
    url = new URL(raw.replace(/^http:\/\//i, 'https://'))
  } catch {
    return { title: 'Bad address', body: (<><h1>That address does not parse</h1><p>Check it and try again.</p></>) }
  }
  const href = url.toString()
  const yt = youtubeEmbed(url)
  if (yt) return { title: 'YouTube', body: <WebFrame src={yt} original={href} />, live: true }
  const host = url.hostname.toLowerCase()
  if (REFUSES_FRAMING.some((d) => (d.endsWith('.') ? host.includes(d) : host === d || host.endsWith('.' + d)))) {
    return {
      title: host,
      body: (
        <>
          <h1>{host} will not open in here</h1>
          <p>That site refuses to load inside other websites, which is a sensible security setting. Open it in your real browser instead.</p>
          <p>
            <a href={href} target="_blank" rel="noopener noreferrer">Open {host} in a new tab</a>
          </p>
        </>
      ),
    }
  }
  return { title: host, body: <WebFrame src={href} original={href} />, live: true }
}

function page(url: string, go: Go): Page {
  const u = url.trim()
  if (/^https?:\/\//i.test(u)) return webPage(u)
  if (u === 'about:blank') return { title: 'about:blank', body: null }
  if (u === 'about:sch1z0' || u === 'about:')
    return { title: 'About Orbit Navigator', body: (<><h1>Orbit Navigator 0.21</h1><p>Built by the sch1z0 admins at an unreasonable hour. Renders tables beautifully. Renders everything else as tables.</p></>) }

  const path = u.replace(/^sch1z0:\/\//i, '').replace(/\/+$/, '').toLowerCase()
  switch (path) {
    case 'home':
    case '':
      return {
        title: 'Welcome to the sch1z0 web',
        source: `<!-- dev: admin login moved to sch1z0://admin. password = answer to today's clue. remove before launch!! -->`,
        body: (
          <div className="os-home">
            <div className="os-marquee"><span>*** two new levels every night at 21:00 IST *** sign the guestbook *** join the webring *** this site is under construction (forever) ***</span></div>
            <PixelLogo className="mx-auto my-4 block h-auto w-3/4 max-w-md" />
            <p className="text-center"><b>Welcome to the sch1z0 web!</b> You are visitor number <Counter /></p>
            <table className="os-webtable mx-auto mt-4">
              <tbody>
                <tr>
                  <td>
                    <h3>Explore</h3>
                    <ul>
                      <li><A to="sch1z0://levels" go={go}>The level archive</A></li>
                      <li><A to="sch1z0://hof" go={go}>Hall of fame</A></li>
                      <li><A to="sch1z0://webring" go={go}>The webring</A></li>
                      <li><A to="sch1z0://guestbook" go={go}>Sign the guestbook!</A></li>
                    </ul>
                  </td>
                  <td>
                    <h3>Today's clue</h3>
                    <p className="text-center text-xl tracking-[0.3em]"><b>{CLUE.text}</b></p>
                    <p>{CLUE.prompt}.</p>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="os-construction mt-4">UNDER CONSTRUCTION</div>
            <p className="mt-3 text-center text-sm">Best viewed in Orbit Navigator at 800x600. No robots were harmed in the making of this site.</p>
          </div>
        ),
      }
    case 'levels':
      return {
        title: 'Level archive',
        body: (
          <>
            <h1>The level archive</h1>
            <p>Every level, newest first. For hints and the full archive, open Challenges.</p>
            <ul>
              {LEVELS.map((l) => (
                <li key={l.id}>
                  <A to={`sch1z0://levels/${l.id.toLowerCase()}`} go={go}>{l.id}: {l.title}</A> <small>({l.track})</small>
                </li>
              ))}
            </ul>
          </>
        ),
      }
    case 'hof':
      return {
        title: 'Hall of fame',
        body: (
          <>
            <h1>Hall of fame</h1>
            <p>The legends of the server (sample entries):</p>
            <ol>
              {LEGENDS.map((l) => (
                <li key={l.handle}><b>@{l.handle}</b>: {l.title}</li>
              ))}
            </ol>
            <p><button onClick={() => launch('challenges', 'hof')}>Open the full hall of fame</button></p>
          </>
        ),
      }
    case 'webring':
      return {
        title: 'The webring',
        body: (
          <>
            <h1>The puzzle webring</h1>
            <p>Small sites made by small people with big opinions about ciphers. None of them are real. All of them are true.</p>
            <ul>
              {RING.map((r) => (
                <li key={r.slug}><A to={`sch1z0://ring/${r.slug}`} go={go}>{r.name}</A></li>
              ))}
            </ul>
          </>
        ),
      }
    case 'guestbook':
      return { title: 'Guestbook', body: <Guestbook /> }
    case 'robots.txt':
      find('robots')
      return { title: 'robots.txt', plain: true, body: 'User-agent: *\nDisallow: /admin\nDisallow: /room/404\n\n# humans are welcome everywhere. robots, please be cool.' }
    case 'admin':
      return { title: 'Admin login', body: <Admin go={go} /> }
    case 'dev/notes':
      find('devnotes')
      return {
        title: 'dev notes',
        plain: true,
        body: `dev notes (do not ship)

- move the admin page somewhere nobody looks. done: sch1z0://admin
- robots.txt lists it. that is fine. nobody reads robots.txt
- the hotel level is live at sch1z0://room/404
- konami code toggles schizo mode. leave it in, it is funny
- remember to clear the browser history before launch`,
      }
    case 'room/404':
      return { title: 'Hotel Halting Problem', body: <Hotel /> }
  }
  const lvl = path.match(/^levels\/(.+)$/)
  if (lvl) {
    const l = LEVELS.find((x) => x.id.toLowerCase() === lvl[1])
    if (l)
      return {
        title: `${l.id}: ${l.title}`,
        body: (
          <>
            <p><A to="sch1z0://levels" go={go}>&lt; back to the archive</A></p>
            <h1>{l.title}</h1>
            <p><b>{l.id}</b> · {l.track} · difficulty {l.difficulty}/5 · {l.solves} solves</p>
            <p>{l.blurb}</p>
            <p><button onClick={() => launch('challenges', 'archive')}>Open with hints</button> <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Discuss on the Discord</a></p>
          </>
        ),
      }
  }
  const ring = path.match(/^ring\/(.+)$/)
  if (ring) {
    const i = RING.findIndex((r) => r.slug === ring[1])
    if (i >= 0) {
      const r = RING[i]
      const prev = RING[(i + RING.length - 1) % RING.length]
      const next = RING[(i + 1) % RING.length]
      return {
        title: r.name,
        body: (
          <>
            <h1>{r.name}</h1>
            <p>{r.body}</p>
            <hr />
            <p className="text-center">
              <A to={`sch1z0://ring/${prev.slug}`} go={go}>&lt;&lt; prev</A> | <A to="sch1z0://webring" go={go}>puzzle webring</A> | <A to={`sch1z0://ring/${next.slug}`} go={go}>next &gt;&gt;</A>
            </p>
          </>
        ),
      }
    }
  }
  return {
    title: '404 Not Found',
    body: (
      <>
        <h1>404 Not Found</h1>
        <p>The page <code>{u}</code> does not exist. Unlike the flag, which definitely does.</p>
        <p>Looking for a room? Try the hotel.</p>
        <p><A to={HOME} go={go}>Go home</A></p>
      </>
    ),
  }
}

function sourceOf(url: string, p: Page) {
  const body = p.plain ? String(p.body) : '  <table width="100%" border="0">\n    <!-- content rendered by Orbit Navigator -->\n  </table>'
  return `<!DOCTYPE html>
<html>
<head>
  <title>${p.title}</title>
  <meta name="generator" content="hand-typed, sorry">
</head>
<body bgcolor="#ffffff">
${p.source ? `  ${p.source}\n` : ''}${body}
</body>
</html>
<!-- ${url} -->`
}

const normalize = (raw: string) => {
  const s = raw.trim()
  if (!s) return HOME
  if (/^(sch1z0|https?|about|view-source):/i.test(s)) return s
  // anything that looks like a domain goes to the real web
  if (/^[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/i.test(s) && !/^(robots\.txt|levels|hof)$/i.test(s)) return `https://${s}`
  return `sch1z0://${s.replace(/^\/+/, '')}`
}

type TabState = { id: number; hist: string[]; i: number }
let tabSeq = 0

export default function Browser({ win }: { win: Win }) {
  const [tabs, setTabs] = useState<TabState[]>([{ id: ++tabSeq, hist: [HOME], i: 0 }])
  const [active, setActive] = useState(tabs[0].id)
  const [visited, setVisited] = useState<string[]>([HOME])
  const [showHist, setShowHist] = useState(false)
  const [loading, setLoading] = useState(false)
  const tab = tabs.find((t) => t.id === active) ?? tabs[0]
  const url = tab.hist[tab.i]
  const [addr, setAddr] = useState(url)
  const view = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setAddr(url)
  }, [url])

  const setTab = (fn: (t: TabState) => TabState) => setTabs((ts) => ts.map((t) => (t.id === tab.id ? fn(t) : t)))
  const go: Go = (raw) => {
    const next = normalize(raw)
    setTab((t) => ({ ...t, hist: [...t.hist.slice(0, t.i + 1), next], i: t.i + 1 }))
    setVisited((v) => [next, ...v.filter((x) => x !== next)].slice(0, 20))
    setShowHist(false)
    setLoading(true)
    setTimeout(() => setLoading(false), 350)
    view.current?.scrollTo({ top: 0 })
  }
  const newTab = (u = HOME) => {
    const t = { id: ++tabSeq, hist: [normalize(u)], i: 0 }
    setTabs((ts) => [...ts, t])
    setActive(t.id)
  }
  const closeTab = (id: number) => {
    if (tabs.length === 1) return setTabs([{ id: ++tabSeq, hist: [HOME], i: 0 }])
    const idx = tabs.findIndex((t) => t.id === id)
    const rest = tabs.filter((t) => t.id !== id)
    setTabs(rest)
    if (id === active) setActive(rest[Math.max(0, idx - 1)].id)
  }

  // opened from Run with an address: show it in a new tab
  const argSeen = useRef<string | undefined>(undefined)
  useEffect(() => {
    if (win.arg && win.arg !== argSeen.current && /^sch1z0:/i.test(win.arg)) {
      argSeen.current = win.arg
      newTab(win.arg)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [win.arg])

  const vs = url.match(/^view-source:(.+)$/i)
  const p = vs ? null : page(url, go)
  let src = ''
  if (vs) {
    const target = normalize(vs[1])
    const tp = page(target, () => {})
    if (/sch1z0:\/\/(home)?$/i.test(target)) find('source')
    src = sourceOf(target, tp)
  }
  const title = vs ? `view-source:${normalize(vs[1])}` : p!.title
  const tabTitle = (t: TabState) => {
    const u = t.hist[t.i]
    if (/^view-source:/i.test(u)) return 'view-source'
    return page(u, () => {}).title
  }

  return (
    <>
      <div className="os-btabs" role="tablist">
        {tabs.map((t) => (
          <div key={t.id} role="tab" aria-selected={t.id === tab.id} className={`os-btab ${t.id === tab.id ? 'on' : ''}`} onClick={() => setActive(t.id)} onAuxClick={(e) => e.button === 1 && closeTab(t.id)}>
            <span>{t.id === tab.id ? title : tabTitle(t)}</span>
            <button
              aria-label="Close tab"
              onClick={(e) => {
                e.stopPropagation()
                closeTab(t.id)
              }}
            >
              ×
            </button>
          </div>
        ))}
        <button className="os-btab-new" aria-label="New tab" onClick={() => newTab()}>
          +
        </button>
      </div>
      <div className="os-toolbar">
        <button disabled={tab.i === 0} onClick={() => setTab((t) => ({ ...t, i: t.i - 1 }))}>Back</button>
        <button disabled={tab.i >= tab.hist.length - 1} onClick={() => setTab((t) => ({ ...t, i: t.i + 1 }))}>Forward</button>
        <button onClick={() => go(url)}>Reload</button>
        <button onClick={() => go(HOME)}>Home</button>
        <div className="relative">
          <button onClick={() => setShowHist((v) => !v)} aria-expanded={showHist}>History</button>
          {showHist && (
            <div className="window os-menu left-0 top-full">
              {visited.map((v) => (
                <button key={v} onClick={() => go(v)}>{v}</button>
              ))}
              <hr />
              <button onClick={() => go('sch1z0://dev/notes')}>sch1z0://dev/notes <i>(yesterday)</i></button>
            </div>
          )}
        </div>
        <button onClick={() => go(vs ? normalize(vs[1]) : `view-source:${url}`)}>{vs ? 'Page' : 'Source'}</button>
      </div>
      <form
        className="os-addr"
        onSubmit={(e) => {
          e.preventDefault()
          go(addr)
        }}
      >
        <label htmlFor={`addr-${win.id}`}>Address</label>
        <input type="text" id={`addr-${win.id}`} value={addr} onChange={(e) => setAddr(e.target.value)} spellCheck={false} autoCapitalize="off" />
        <button type="submit">Go</button>
      </form>
      <div className="os-bookmarks">
        {BOOKMARKS.map((b) => (
          <button key={b.url} onClick={() => go(b.url)}>
            {b.label}
          </button>
        ))}
      </div>
      <div ref={view} className={`os-web sunken-panel ${p?.live ? 'os-web-live' : ''}`}>
        {vs ? <pre className="os-source">{src}</pre> : p!.plain ? <pre className="os-plain">{p!.body}</pre> : p!.body}
      </div>
      <StatusBar cells={[loading ? 'Loading...' : 'Done', url.startsWith('http') ? 'Internet zone' : 'sch1z0 zone', `${tabs.length} tab${tabs.length > 1 ? 's' : ''}`]} />
    </>
  )
}

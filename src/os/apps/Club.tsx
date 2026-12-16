import { useState } from 'react'
import { Path, StatusBar, Tabs } from '../ui'
import { patch, type Win } from '../wm'
import { visibleMembers, type Member } from '../../data/members'
import { DISCORD_URL, INSTAGRAM_URL, PRINCIPLES, SITE } from '../../data/site'
import { FAQS } from '../../data/faq'
import { DAY, OVERHEARD } from '../../data/lively'

type Tab = 'about' | 'members' | 'community' | 'faq'
const TABS: { id: Tab; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'members', label: 'Members' },
  { id: 'community', label: 'Community' },
  { id: 'faq', label: 'FAQ' },
]

function About() {
  return (
    <>
      <Path right="est. by students">C:\SCH1Z0\ABOUT</Path>
      <h2 className="os-title">About</h2>
      <p className="os-lead max-w-[60ch]">{SITE.description}</p>
      <p className="mt-3 max-w-[60ch]">
        It started as a group chat that kept posting puzzles to each other. Now it is {SITE.memberCount} people, two tracks, and a new pair of levels every night. Nobody is paid, nothing is for sale, and the hardest levels are usually made by the people who were stuck on last week's.
      </p>
      <h3 className="os-h mt-5">What we care about</h3>
      <div className="mt-2 grid gap-3 md:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <fieldset key={p.id}>
            <legend>
              {p.title} over {p.over}
            </legend>
            <p>{p.body}</p>
          </fieldset>
        ))}
      </div>
    </>
  )
}

const avatar = (m: Member) => m.photo ?? (m.discordId ? `/api/discord-avatar?id=${m.discordId}` : null)
const initials = (m: Member) => m.name.split(' ').map((p) => p[0]).slice(0, 2).join('')

function Avatar({ m, size }: { m: Member; size: number }) {
  const [broken, setBroken] = useState(false)
  const src = avatar(m)
  return src && !broken ? (
    <img src={src} alt="" width={size} height={size} className="os-avatar" onError={() => setBroken(true)} />
  ) : (
    <span className="os-avatar os-avatar-fallback" style={{ width: size, height: size, fontSize: size / 2.6 }}>
      {initials(m)}
    </span>
  )
}

function Members() {
  const members = visibleMembers()
  const [sel, setSel] = useState(members[0]?.id)
  const m = members.find((x) => x.id === sel) ?? members[0]
  return (
    <>
      <Path right={`${SITE.memberCount} on the server`}>C:\SCH1Z0\MEMBERS</Path>
      <h2 className="os-title">Members</h2>
      <p>The people who run it. Everyone else is on the Discord.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-[14rem_1fr]">
        <ul className="tree-view os-memberlist !m-0" role="listbox" aria-label="Members">
          {members.map((x) => (
            <li key={x.id} role="option" aria-selected={x.id === m.id}>
              <button onClick={() => setSel(x.id)} className={x.id === m.id ? 'sel' : ''}>
                <Avatar m={x} size={20} />
                <span>{x.handle ?? x.name}</span>
              </button>
            </li>
          ))}
        </ul>
        {m && (
          <fieldset>
            <legend>{m.handle ?? m.name}</legend>
            <div className="flex items-start gap-4">
              <Avatar m={m} size={72} />
              <div>
                <h3 className="os-h">{m.name}</h3>
                <p className="os-red">{m.role}</p>
                <p className="mt-2 max-w-[52ch]">{m.bio}</p>
              </div>
            </div>
            <table className="os-kv mt-4">
              <tbody>
                <tr>
                  <th>Plays</th>
                  <td>{m.categories.filter((c) => c === 'ctf' || c === 'cryptic').map((c) => (c === 'ctf' ? 'CTF' : 'Cryptic')).join(', ') || 'Everything'}</td>
                </tr>
                <tr>
                  <th>Good at</th>
                  <td>{m.expertise.join(', ')}</td>
                </tr>
                {!!m.socials?.length && (
                  <tr>
                    <th>Find them</th>
                    <td>
                      {m.socials.map((s, i) => (
                        <span key={s.href}>
                          {i > 0 && ' · '}
                          <a href={s.href} target="_blank" rel="noopener noreferrer">
                            {s.label}
                          </a>
                        </span>
                      ))}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </fieldset>
        )}
      </div>
    </>
  )
}

function Community() {
  return (
    <>
      <Path right="discord + instagram">C:\SCH1Z0\COMMUNITY</Path>
      <h2 className="os-title">Community</h2>
      <p className="max-w-[60ch]">Everything happens on the Discord: the levels, the hints, the arguments, the writeups. Instagram gets the announcements and the occasional meme.</p>
      <div className="os-btnrow mt-3">
        <a className="os-btn" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
          Open the Discord
        </a>
        <a className="os-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          @sch1.z0 on Instagram
        </a>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <fieldset>
          <legend>A night on the server (IST)</legend>
          <table className="os-kv">
            <tbody>
              {DAY.map((d) => (
                <tr key={d.t}>
                  <th className="os-mono">{d.t}</th>
                  <td>
                    <b>{d.title}.</b> {d.body}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </fieldset>
        <fieldset>
          <legend>Overheard in #general</legend>
          <div className="sunken-panel os-chat">
            {OVERHEARD.map((o, i) => (
              <p key={o}>
                <span className="os-mono">[{String(21 + Math.floor(i / 2)).padStart(2, '0')}:{String((i * 17) % 60).padStart(2, '0')}]</span> {o}
              </p>
            ))}
          </div>
          <p className="os-mono mt-2">paraphrased, lovingly</p>
        </fieldset>
      </div>
    </>
  )
}

function Faq() {
  return (
    <>
      <Path>C:\SCH1Z0\FAQ</Path>
      <h2 className="os-title">Questions</h2>
      <ul className="tree-view !m-0 mt-3">
        {FAQS.map((f, i) => (
          <li key={f.q}>
            <details open={i === 0}>
              <summary>{f.q}</summary>
              <p className="my-1.5 max-w-[70ch]">{f.a}</p>
              {f.links && (
                <p className="mb-1.5">
                  {f.links.map((l, j) => (
                    <span key={l.href}>
                      {j > 0 && ' · '}
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </details>
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Club({ win }: { win: Win }) {
  const tab = (win.arg as Tab) || 'about'
  return (
    <>
      <div className="os-pad flex min-h-0 flex-1 flex-col pb-0">
        <Tabs tabs={TABS} value={tab} onChange={(t) => patch(win.id, { arg: t })}>
          {tab === 'about' && <About />}
          {tab === 'members' && <Members />}
          {tab === 'community' && <Community />}
          {tab === 'faq' && <Faq />}
        </Tabs>
      </div>
      <StatusBar cells={[`${SITE.memberCount} members`, 'student run', 'free, always']} />
    </>
  )
}

import { useState } from 'react'
import { Path, StatusBar } from '../ui'
import { alert } from '../apps'
import { CONTACT, DISCORD_URL, INSTAGRAM_URL, MAILTO, PRINCIPLES } from '../../data/site'

export default function Join() {
  const [f, setF] = useState({ handle: '', track: 'both tracks', about: '' })
  const msg = `hey! i'm ${f.handle || '<handle>'}, here for ${f.track}.${f.about ? ` ${f.about}` : ''}`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg)
      alert('Copied. Paste it in #introductions once you are in the server.', { title: 'Compose a request' })
    } catch {
      alert(`Copy this into #introductions:\n\n${msg}`, { title: 'Compose a request' })
    }
  }
  return (
    <>
      <div className="os-scroll os-pad">
        <Path right="members only">C:\SCH1Z0\JOIN</Path>
        <h2 className="os-title">Enter</h2>
        <p className="max-w-[62ch]">sch1z0 lives on Discord. There is no signup on this site and nothing to buy: you join the server, say hello and start on tonight's levels.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <fieldset>
            <legend>How to get in</legend>
            <ol className="os-steps">
              <li><b>01</b> Join the server with the invite below.</li>
              <li><b>02</b> Post your handle and the track you play.</li>
              <li><b>03</b> Try tonight's level and post where you got stuck.</li>
              <li><b>04</b> Keep turning up.</li>
            </ol>
            <div className="os-btnrow mt-3">
              <a className="os-btn default" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Open the invite</a>
            </div>
          </fieldset>
          <fieldset>
            <legend>What we look for</legend>
            <ul className="os-bullets">
              {PRINCIPLES.map((p) => (
                <li key={p.id}>
                  <b>{p.title}</b> over {p.over}. {p.body}
                </li>
              ))}
            </ul>
          </fieldset>
        </div>
        <fieldset className="mt-4">
          <legend>Compose an introduction</legend>
          <p className="os-mono">no backend here: the button writes the message and copies it for you</p>
          <div className="mt-2 grid gap-3 md:grid-cols-2">
            <div className="field-row-stacked">
              <label htmlFor="j-handle">Handle</label>
              <input id="j-handle" type="text" placeholder="discord handle" value={f.handle} onChange={(e) => setF({ ...f, handle: e.target.value })} />
            </div>
            <div className="field-row-stacked">
              <label htmlFor="j-track">Track</label>
              <select id="j-track" value={f.track} onChange={(e) => setF({ ...f, track: e.target.value })}>
                <option>both tracks</option>
                <option>CTF</option>
                <option>the cryptic hunt</option>
                <option>the vibes</option>
              </select>
            </div>
          </div>
          <div className="field-row-stacked mt-2">
            <label htmlFor="j-about">One line about you</label>
            <textarea id="j-about" rows={2} placeholder="what you play, what you want to learn" value={f.about} onChange={(e) => setF({ ...f, about: e.target.value })} />
          </div>
          <div className="field-row-stacked mt-2">
            <label htmlFor="j-msg">Your message</label>
            <textarea id="j-msg" rows={2} readOnly value={msg} />
          </div>
          <div className="os-btnrow mt-3">
            <button className="default" onClick={copy}>Compose and copy</button>
            <a className="os-btn" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Paste it in the server</a>
          </div>
        </fieldset>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <fieldset>
            <legend>Direct</legend>
            <p>Business, partnerships and anything that is not a level:</p>
            <p className="mt-1"><a href={MAILTO}>{CONTACT.email}</a></p>
            <p className="mt-2">Public face: <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@sch1.z0</a></p>
          </fieldset>
          <fieldset>
            <legend>What it costs</legend>
            <p>Nothing. No fee, no paid tier, no shop. Bring curiosity and a bit of patience.</p>
          </fieldset>
        </div>
      </div>
      <StatusBar cells={['members only', 'free', 'discord.gg/aBY83Peeds']} />
    </>
  )
}

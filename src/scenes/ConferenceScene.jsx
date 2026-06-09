import { useEffect, useRef, useState } from 'react'
import { useStore } from '../state/store.js'
import { crewById, CREW } from '../data/crew.js'
import Sprite from '../engine/Sprite.jsx'
import { runStandup, askAgent } from '../net/api.js'

const SEATS = ['s1', 's2', 's3', 's4']

function now() { return new Date().toTimeString().slice(0, 5) }

export default function ConferenceScene() {
  const go = useStore(s => s.go)
  const transcript = useStore(s => s.transcript)
  const addMessage = useStore(s => s.addMessage)
  const speaking = useStore(s => s.speaking)
  const setSpeaking = useStore(s => s.setSpeaking)

  const [busy, setBusy] = useState(false)
  const [input, setInput] = useState('')
  const feedRef = useRef(null)

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight
  }, [transcript])

  // Play a list of {agentId, text} lines one at a time with the speaker lit up.
  async function play(lines) {
    for (const ln of lines) {
      setSpeaking(ln.agentId)
      addMessage({ who: ln.agentId, t: now(), tx: ln.text })
      await new Promise(r => setTimeout(r, 1400))
    }
    setSpeaking(null)
  }

  async function standup() {
    setBusy(true)
    try {
      const { lines } = await runStandup('daily standup — what is everyone working on?')
      await play(lines)
    } catch {
      addMessage({ who: 'clipper', t: now(), tx: 'comms offline — run `npm run dev` to start the backend.' })
    } finally {
      setBusy(false)
    }
  }

  async function sendToCrew() {
    if (!input.trim() || busy) return
    const msg = input.trim()
    setInput('')
    addMessage({ who: 'you', t: now(), tx: msg })
    setBusy(true)
    try {
      // Round-robin: each agent reacts briefly.
      const lines = []
      for (const a of CREW) {
        const { reply } = await askAgent(a.id, msg)
        lines.push({ agentId: a.id, text: reply })
      }
      await play(lines)
    } catch {
      addMessage({ who: 'analyst', t: now(), tx: 'comms offline.' })
    } finally {
      setBusy(false)
    }
  }

  const bubblePos = { clipper: { top: '2%', left: '40%' }, scout: { top: '30%', left: '2%' },
    analyst: { top: '30%', right: '2%' }, writer: { bottom: '24%', left: '38%' } }

  return (
    <div className="conf-scene">
      <button className="back-btn" onClick={() => go('map')}>◂ HQ MAP</button>

      {/* stage */}
      <div className="stage">
        <div className="label">◍ <b>WAR ROOM</b> · holo-table active</div>

        {speaking && (
          <div className="say" style={{ ...bubblePos[speaking], borderColor: crewById[speaking].color }}>
            <b style={{ color: crewById[speaking].color }}>{crewById[speaking].name}</b>
            <span className="blink"> ▌</span>
          </div>
        )}

        <div className="holo-table" />

        {CREW.map((a, i) => (
          <div key={a.id} className={`seat ${SEATS[i]}`}>
            <Sprite src={a.sprite} size={56} mode={speaking === a.id ? 'talk' : 'idle'} glow={a.color} />
            <div className="tag" style={{ color: a.color }}>{a.role.toUpperCase()}</div>
          </div>
        ))}

        <div style={{ position: 'absolute', bottom: 10, left: 12 }}>
          <button className="back-btn" style={{ position: 'static' }} onClick={standup} disabled={busy}>
            {busy ? '◐ MEETING IN PROGRESS…' : '▶ RUN STANDUP'}
          </button>
        </div>
      </div>

      {/* transcript */}
      <div className="log">
        <h3>TRANSCRIPT <span>● LIVE</span></h3>
        <div className="feed" ref={feedRef}>
          {transcript.map((m, i) => {
            const who = m.who === 'you' ? { name: 'YOU', color: '#fff' } : crewById[m.who]
            return (
              <div key={i} className="msg">
                <span className="who" style={{ color: who.color }}>{who.name}</span>
                <span className="t">{m.t}</span>
                <span className="tx">{m.tx}</span>
              </div>
            )
          })}
        </div>
        <div className="composer">
          <input
            value={input}
            placeholder="speak to the crew…"
            disabled={busy}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendToCrew()}
          />
          <button onClick={sendToCrew} disabled={busy || !input.trim()}>SAY</button>
        </div>
      </div>
    </div>
  )
}
